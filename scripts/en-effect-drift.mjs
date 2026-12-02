// 英語効果文の変化を報告する（#146）。
//
// 使い方:
//   node scripts/en-effect-drift.mjs        # ローカル報告（スナップショットと基準を比べて一覧を出す）
//   共通: --baseline <path>（既定 data/en-effect-baseline.json）/ --snapshot <path>（既定 tmp/api-cache/cards-snapshot.json）
//
// ⭐ 比較相手はコミット済みの基準（訳した時点の英文）。旧スナップショットを退避して比べる手作業は要らない。
// ⭐ 変化があっても exit 0（報告だけ）。exit 1 は「読めない」「sanityError が理由を返した」ときだけ。
// ⚠ スナップショットは取り直さない（読むだけ）。
// ⏳ cron で issue を立てる --issue は #146 の単位2（まだ無い）。
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadPageI18n } from "./lib/page-i18n.mjs";
import { effectFaces, driftOf, sanityError, diffSummary } from "./lib/en-effect.mjs";
import { readBaseline, readSnapshot } from "./en-effect-baseline.mjs";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const TAG = "[en-effect-drift]";

function die(msg) {
  console.error(`${TAG} ${msg}`);
  process.exit(1);
}

const o = { baseline: path.join(root, "data", "en-effect-baseline.json"),
  snapshot: path.join(root, "tmp", "api-cache", "cards-snapshot.json") };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--baseline" || a === "--snapshot") {
    const v = argv[++i];
    if (!v) die(`${a} にパスを指定してください`);
    o[a.slice(2)] = path.resolve(v);
  } else die(`不明な引数: ${a}`);
}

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
