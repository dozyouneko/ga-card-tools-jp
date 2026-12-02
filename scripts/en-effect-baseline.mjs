// 英語効果文の基準 data/en-effect-baseline.json を進める（#146 単位1・#143 の案(b)）。
//
// 使い方:
//   node scripts/en-effect-baseline.mjs --sync                 # 訳を足した・消した
//   node scripts/en-effect-baseline.mjs --accept <slug> [...]  # 変化を受け入れる（指定 slug だけ上書き）
//   共通: --baseline <path>（既定 data/en-effect-baseline.json）/ --snapshot <path>（既定 tmp/api-cache/cards-snapshot.json）
//
// ⭐ 基準は「和訳を入れた時点の英文」。人が明示的に進める（cron は読むだけで書かない）。
// ⚠ --sync は既存エントリを上書きしない（足すのは「訳があって基準に無い slug」、消すのは
//   「基準にあって訳が無い slug」だけ）。上書きする経路を作ると、ドリフトを黙って追認する装置になる。
// ⚠ スナップショットはネットワークで取り直さない（ファイルを読むだけ）。
// ⭐ 最初の基準は空の基準（{}）から --sync を回して作る（専用の初期化モードは無い）。
import { readFileSync, writeFileSync, renameSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { loadPageI18n } from "./lib/page-i18n.mjs";
import { normEffect, effectFaces, driftOf, diffSummary } from "./lib/en-effect.mjs";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const TAG = "[en-effect-baseline]";

function die(msg) {
  console.error(`${TAG} ${msg}`);
  process.exit(1);
}

function parseArgs(argv) {
  const o = { mode: null, slugs: [], baseline: path.join(root, "data", "en-effect-baseline.json"),
    snapshot: path.join(root, "tmp", "api-cache", "cards-snapshot.json") };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--sync" || a === "--accept") {
      if (o.mode) die("--sync と --accept は同時に指定できません");
      o.mode = a.slice(2);
    } else if (a === "--baseline" || a === "--snapshot") {
      const v = argv[++i];
      if (!v) die(`${a} にパスを指定してください`);
      o[a.slice(2)] = path.resolve(v);
    } else if (a.startsWith("--")) die(`不明な引数: ${a}`);
    else if (o.mode === "accept") o.slugs.push(a);
    else die(`不明な引数: ${a}`);
  }
  if (!o.mode) die("使い方: --sync | --accept <slug> [...]（共通 --baseline <path> / --snapshot <path>）");
  if (o.mode === "accept" && !o.slugs.length) die("--accept には slug を1つ以上指定してください");
  return o;
}

export function readBaseline(file) {
  let obj;
  try {
    obj = JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    throw new Error(`基準を読めません: ${file}（${e.message}）`);
  }
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw new Error(`基準がオブジェクトではありません: ${file}`);
  return obj;
}

export function readSnapshot(file) {
  if (!existsSync(file))
    throw new Error(`スナップショットがありません: ${file}（npm run build:cards 等で取得してください。このスクリプトは取り直しません）`);
  let snap;
  try {
    snap = JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    throw new Error(`スナップショットを読めません: ${file}（${e.message}）`);
  }
  if (!snap || !Array.isArray(snap.cards)) throw new Error(`スナップショットに cards 配列がありません: ${file}`);
  return snap;
}

/** キー昇順・1行1エントリ・末尾改行。値は normEffect 済み。原子的に書く */
export function writeBaseline(file, obj) {
  const sorted = {};
  for (const k of Object.keys(obj).sort()) sorted[k] = normEffect(obj[k]);
  const tmp = `${file}.tmp`;
  writeFileSync(tmp, `${JSON.stringify(sorted, null, 1)}\n`);
  renameSync(tmp, file);
}

function main() {
  const o = parseArgs(process.argv.slice(2));
  let baseline, snap;
  try {
    baseline = readBaseline(o.baseline);
    snap = readSnapshot(o.snapshot);
  } catch (e) {
    die(e.message);
  }
  const { CI } = loadPageI18n(root);
  const faces = effectFaces(snap.cards, CI);

  if (o.mode === "sync") {
    let tl;
    try {
      tl = JSON.parse(readFileSync(path.join(root, "data", "tl-effects.json"), "utf8"));
    } catch (e) {
      die(`data/tl-effects.json を読めません（${e.message}）`);
    }
    const tlKeys = new Set(Object.keys((tl && tl.e) || {}));
    if (!tlKeys.size) die("data/tl-effects.json の e が空です（node scripts/gen-tl-json.mjs を確認してください）");
    const add = [...tlKeys].filter((s) => !(s in baseline)).sort();
    const del = Object.keys(baseline).filter((s) => !tlKeys.has(s)).sort();
    const noFace = add.filter((s) => !faces.has(s));
    if (noFace.length) {
      // ⚠ 英文が取れない slug を空文字で足すと、それが「訳した時点の英文」になってしまう。何も書かずに止める
      die(`訳があるのにスナップショットに無い slug: ${noFace.join(", ")}（何も書いていません。slug の綴りかスナップショットの鮮度を確認してください）`);
    }
    const next = { ...baseline };
    for (const s of add) {
      next[s] = normEffect(faces.get(s));
      console.log(`${TAG} + ${s}`);
    }
    for (const s of del) {
      delete next[s];
      console.log(`${TAG} - ${s}`);
    }
    // 既存エントリの食い違いは報告だけ（上書きしない）
    const kept = {};
    for (const s of Object.keys(baseline)) if (tlKeys.has(s)) kept[s] = baseline[s];
    const drift = driftOf(kept, faces);
    const changed = drift.filter((c) => c.kind === "changed").length;
    const missing = drift.filter((c) => c.kind === "missing").length;
    if (changed) console.log(`${TAG} 既存の食い違い ${changed}件は上書きしません（--accept で）`);
    if (missing) console.log(`${TAG} スナップショットに無い既存エントリ ${missing}件は残します（node scripts/en-effect-drift.mjs で確認）`);
    if (add.length || del.length) writeBaseline(o.baseline, next);
    console.log(`${TAG} 追加 ${add.length} / 削除 ${del.length}`);
    return;
  }

  // --accept
  const notIn = o.slugs.filter((s) => !(s in baseline));
  const noFace = o.slugs.filter((s) => !faces.has(s));
  if (notIn.length || noFace.length) {
    const why = [];
    if (notIn.length) why.push(`基準に無い slug: ${notIn.join(", ")}`);
    if (noFace.length) why.push(`スナップショットに無い slug: ${noFace.join(", ")}`);
    die(`${why.join("／")}（何も書いていません）`);
  }
  const next = { ...baseline };
  for (const s of o.slugs) {
    const old = normEffect(baseline[s]);
    const now = normEffect(faces.get(s));
    if (old === now) console.log(`${TAG} accept ${s}  変化なし`);
    else {
      const [a, b] = diffSummary(old, now);
      console.log(`${TAG} accept ${s}  旧: ${a} / 新: ${b}`);
    }
    next[s] = now;
  }
  writeBaseline(o.baseline, next);
  console.log(`${TAG} 上書き ${o.slugs.length}件`);
}

// import されたとき（en-effect-drift.mjs が読み込み関数を使う）は main を走らせない
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
