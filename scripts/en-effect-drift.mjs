// 英語効果文の変化を報告する（#146）。
//
// 使い方:
//   node scripts/en-effect-drift.mjs                 # ローカル報告（スナップショットと基準を比べて一覧を出す）
//   node scripts/en-effect-drift.mjs --issue         # 日次cron: 新規の変化があれば GitHub の issue を1件立てる
//   node scripts/en-effect-drift.mjs --issue --dry-run [--known <file>]
//                                                    # issue を立てず、タイトル・ラベル・本文を標準出力へ
//                                                    # --known: 既知の issue 本文（文字列の JSON 配列）。gh を呼ばない
//   共通: --baseline <path>（既定 data/en-effect-baseline.json）/ --snapshot <path>（既定 tmp/api-cache/cards-snapshot.json）
//
// ⭐ 比較相手はコミット済みの基準（訳した時点の英文）。旧スナップショットを退避して比べる手作業は要らない。
// ⭐ 変化があっても exit 0（報告だけ）。exit 1 は「読めない」「sanityError が理由を返した」
//   「gh の一覧・作成が失敗した」ときだけ（設計書 §7-2・§7-3）。
// ⚠ スナップショットは取り直さない（読むだけ）。
// ⚠ 基準は読むだけで書かない（cron が基準を進める経路を作らない＝設計書 §0）。
// ⚠ 変化0件の日は gh を1回も呼ばない（設計書 §7-2 の 3）。
// ⚠ gh は execFileSync の引数配列で呼ぶ（シェルを通さない。本文はファイル渡し）。
// ⚠ ラベル「英文変化」はこのスクリプトで作らない（無ければ gh issue create が失敗して赤になる＝気づける）。
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadPageI18n } from "./lib/page-i18n.mjs";
import { effectFaces, driftOf, sanityError, diffSummary, selectNew, renderIssue, extractKeys } from "./lib/en-effect.mjs";
import { readBaseline, readSnapshot } from "./en-effect-baseline.mjs";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const TAG = "[en-effect-drift]";
const LABELS = ["英文変化", "検討中", "設計確認待ち"];

const o = {
  baseline: path.join(root, "data", "en-effect-baseline.json"),
  snapshot: path.join(root, "tmp", "api-cache", "cards-snapshot.json"),
  issue: false,
  dryRun: false,
  known: null,
};

function die(msg) {
  // --issue（cron）では Actions の注釈として出す
  console.error(`${o.issue ? "::error::" : ""}${TAG} ${msg}`);
  process.exit(1);
}

const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--baseline" || a === "--snapshot" || a === "--known") {
    const v = argv[++i];
    if (!v) die(`${a} にパスを指定してください`);
    o[a.slice(2)] = path.resolve(v);
  } else if (a === "--issue") o.issue = true;
  else if (a === "--dry-run") o.dryRun = true;
  else die(`不明な引数: ${a}`);
}
if ((o.dryRun || o.known) && !o.issue) die("--dry-run / --known は --issue と一緒に指定してください");

let baseline, snap;
try {
  baseline = readBaseline(o.baseline);
  snap = readSnapshot(o.snapshot);
} catch (e) {
  die(e.message);
}
const { CI } = loadPageI18n(root);
const faces = effectFaces(snap.cards, CI);
const why = sanityError(baseline, faces);
if (why) die(why);

const changes = driftOf(baseline, faces);
for (const c of changes) {
  if (c.kind === "missing") console.log(`${TAG} missing ${c.slug}  スナップショットに見つからない（slug変更・削除の疑い）`);
  else {
    const [a, b] = diffSummary(c.old, c.now);
    console.log(`${TAG} changed ${c.slug}  旧: ${a} / 新: ${b}`);
  }
}
const nC = changes.filter((c) => c.kind === "changed").length;
const nM = changes.length - nC;
console.log(`${TAG} 変化 ${changes.length}件（changed ${nC} / missing ${nM}）／基準 ${Object.keys(baseline).length}件／スナップショット ${snap.fetched_at || "（不明）"}`);

if (!o.issue || !changes.length) process.exit(0); // ⭐ 変化0件なら gh を呼ばない

// ---- --issue（設計書 §7-2） ----

/** gh を引数配列で呼ぶ。GITHUB_REPOSITORY があれば -R で明示する */
function gh(args) {
  const repo = process.env.GITHUB_REPOSITORY;
  const full = repo ? [...args, "-R", repo] : args;
  return execFileSync("gh", full, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}
const errText = (e) => String((e && (e.stderr || e.message)) || e).trim();

// 4. 既知キー（ラベル「英文変化」の issue、open/closed すべての本文から）
let bodies;
if (o.known) {
  try {
    bodies = JSON.parse(readFileSync(o.known, "utf8"));
  } catch (e) {
    die(`--known を読めません（${e.message}）`);
  }
  if (!Array.isArray(bodies) || bodies.some((b) => typeof b !== "string")) die("--known は文字列の JSON 配列にしてください");
} else {
  let out;
  try {
    out = gh(["issue", "list", "--label", LABELS[0], "--state", "all", "--limit", "1000", "--json", "number,body"]);
  } catch (e) {
    die(`既知の issue の一覧を取得できません（重複を避けるため issue を立てません）: ${errText(e)}`);
  }
  try {
    bodies = JSON.parse(out).map((x) => String(x.body ?? ""));
  } catch (e) {
    die(`gh issue list の出力を読めません（${e.message}）`);
  }
}
const knownKeys = new Set();
for (const b of bodies) for (const k of extractKeys(b)) knownKeys.add(k);

// 5. 新規分
const sel = selectNew(changes, knownKeys);
const knownCount = changes.length - sel.items.length;
if (!sel.items.length) {
  console.log(`${TAG} 新規 0件（既知 ${knownCount}件は報告済み）`);
  process.exit(0);
}

// 本文の材料: 和訳ファイル（"<slug>": { を含む data/tl/*.js すべて）と現在の和訳（data/tl-effects.json）
const tlDir = path.join(root, "data", "tl");
const tlSources = readdirSync(tlDir).filter((f) => f.endsWith(".js")).sort()
  .map((f) => ({ rel: `data/tl/${f}`, text: readFileSync(path.join(tlDir, f), "utf8") }));
let jpEffects = {};
try {
  jpEffects = JSON.parse(readFileSync(path.join(root, "data", "tl-effects.json"), "utf8")).e || {};
} catch {
  jpEffects = {}; // 本文の「現在の和訳」が（見つからない）になるだけ
}
const runUrl = process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
  ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
  : "（ローカル実行）";
const date = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

const { title, body } = renderIssue(sel, {
  date,
  runUrl,
  fetchedAt: snap.fetched_at,
  knownCount,
  tlFilesOf: (slug) => tlSources.filter((s) => s.text.includes(`"${slug}": {`)).map((s) => s.rel),
  jpEffectOf: (slug) => (typeof jpEffects[slug] === "string" ? jpEffects[slug] : null),
});

if (o.dryRun) {
  console.log(`${TAG} --dry-run: issue は立てません`);
  console.log(`タイトル: ${title}`);
  console.log(`ラベル: ${LABELS.join(", ")}`);
  console.log("----- 本文 -----");
  console.log(body);
  console.log("----- 本文ここまで -----");
  process.exit(0);
}

// 6. 作成
const tmpDir = mkdtempSync(path.join(os.tmpdir(), "en-effect-drift-"));
const bodyFile = path.join(tmpDir, "body.md");
writeFileSync(bodyFile, body);
let url, fail = null;
try {
  url = gh(["issue", "create", "--title", title, "--body-file", bodyFile, ...LABELS.flatMap((l) => ["--label", l])]).trim();
} catch (e) {
  fail = errText(e);
}
rmSync(tmpDir, { recursive: true, force: true }); // ⚠ die() は process.exit なので finally に頼らず先に消す
if (fail !== null) die(`issue を作成できません: ${fail}`);
console.log(`${TAG} 新規 ${sel.items.length}件 → ${url}`);
