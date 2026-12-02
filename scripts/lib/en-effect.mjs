// 英語効果文の変化検出（#146）の共通部品。⭐ すべて純関数（ファイル・ネットワーク・gh に触れない）。
//
// 比べるのは「和訳を入れた時点の英文（基準 data/en-effect-baseline.json）」と
// 「今日の公式APIの英文（スナップショット）」。git の前後（区間）では比べない
// （人の手で build:cards を回したコミットに吸収されたドリフトを見逃すため。設計書 §2-1）。
//
// 消費側:
//   - scripts/en-effect-baseline.mjs（基準の --sync / --accept）
//   - scripts/en-effect-drift.mjs（ローカル報告。cron の --issue は単位2）
//   - scripts/validate.mjs（行動フィクスチャ5組がここを直接呼ぶ＝設計書 §6-1）
//
// ⚠ normEffect() に正規化を足さないこと（空白だけ。** / 大文字小文字 / 空行の数は残す）。
//   足すと validate の行動フィクスチャ F1 が落ちる（設計書 §2-3・§10 の B2〜B4）。
// ⚠ driftOf() は「両辺を」正規化して比べる。片側だけにすると、正規化を強めた改変を
//   フィクスチャで検出できなくなる（設計書 §3-3）。
import { createHash } from "node:crypto";

export const BULK_LIMIT = 300; // 新規がこれを超えたらキーを1つにまとめる（設計書 §2-6）
export const TABLE_LIMIT = 20; // 表と <details> に載せる件数
export const BODY_LIMIT = 60000; // 本文の上限（GitHub は 65,536文字）
export const SITE = "https://ga-card-tools-jp.pages.dev";
export const MISSING_TEXT = "スナップショットに見つからない（slug変更・削除の疑い）";

const sha12 = (s) => createHash("sha256").update(String(s), "utf8").digest("hex").slice(0, 12);

/** 空白だけの正規化: CRLF → LF・行末の空白・前後の空白と改行。⚠ これ以外を足さない */
export function normEffect(s) {
  return String(s ?? "").replace(/\r\n?/g, "\n").replace(/[ \t]+$/gm, "").trim();
}

/**
 * スナップショットのカード配列から「効果文を持つ面」を集める。
 * 表面は card.slug → card.effect、裏面は CI.backFace(card) で取る（other_orientations を自前で読まない）。
 * @returns {Map<string, string>}
 */
export function effectFaces(cards, CI) {
  const faces = new Map();
  for (const card of cards || []) {
    if (!card || !card.slug) continue;
    faces.set(card.slug, card.effect ?? "");
    const back = CI && typeof CI.backFace === "function" ? CI.backFace(card) : null;
    if (back && back.slug) faces.set(back.slug, back.effect ?? "");
  }
  return faces;
}

/**
 * 基準と今日の面を比べる。⚠ 基準に無い slug（未訳・新カード）は見ない。
 * @param {Record<string,string>} baseline
 * @param {Map<string,string>} faces
 * @returns {{slug:string, kind:"changed"|"missing", old:string, now:string|null, key:string}[]} slug 昇順
 */
export function driftOf(baseline, faces) {
  const out = [];
  for (const slug of Object.keys(baseline || {}).sort()) {
    const old = normEffect(baseline[slug]);
    if (!faces.has(slug)) {
      out.push({ slug, kind: "missing", old, now: null, key: `${slug}@missing` });
      continue;
    }
    const now = normEffect(faces.get(slug));
    if (now !== old) out.push({ slug, kind: "changed", old, now, key: `${slug}@${sha12(now)}` });
  }
  return out;
}

/** 読み込みの失敗を「全部消えた」と誤報しないための守り。理由の文字列か null */
export function sanityError(baseline, faces) {
  const n = Object.keys(baseline || {}).length;
  if (!faces || faces.size === 0) return "スナップショットに効果文を持つ面が1つもありません（読み込みの失敗？）";
  if (n === 0) return "基準が0件です（data/en-effect-baseline.json を確認してください）";
  let missing = 0;
  for (const slug of Object.keys(baseline)) if (!faces.has(slug)) missing++;
  if (missing * 2 > n) return `基準 ${n}件のうち ${missing}件がスナップショットに見つかりません（半数超。読み込みの失敗を疑ってください）`;
  return null;
}

/** 既知キーを除いた新規分。新規が BULK_LIMIT を超えたらキーを1つ（bulk@…）にまとめる */
export function selectNew(changes, knownKeys) {
  const known = knownKeys || new Set();
  const items = (changes || []).filter((c) => !known.has(c.key));
  if (items.length > BULK_LIMIT) {
    const bulkKey = `bulk@${sha12(items.map((c) => c.key).sort().join("\n"))}`;
    if (known.has(bulkKey)) return { items: [], bulkKey: null };
    return { items, bulkKey };
  }
  return { items, bulkKey: null };
}

/** 共通の先頭・末尾を除いた「異なる部分」の前後20文字を残す。切った側に …・改行は ⏎ */
export function diffSummary(oldText, nowText) {
  const a = String(oldText ?? "");
  const b = String(nowText ?? "");
  let p = 0;
  while (p < a.length && p < b.length && a[p] === b[p]) p++;
  let s = 0;
  while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
  const cut = (t) => {
    const start = Math.max(0, p - 20);
    const end = Math.min(t.length, t.length - s + 20);
    return ((start > 0 ? "…" : "") + t.slice(start, end) + (end < t.length ? "…" : "")).replace(/\n/g, "⏎");
  };
  return [cut(a), cut(b)];
}

// キーはバッククォートで囲んだものだけを拾う（renderIssue が書く形と対）。
const KEY_RE = /`([a-z0-9-]+@(?:[0-9a-f]{12}|missing))`/g;

/** issue 本文などからキーを取り戻す */
export function extractKeys(text) {
  const keys = new Set();
  for (const m of String(text ?? "").matchAll(KEY_RE)) keys.add(m[1]);
  return keys;
}

const tick = (s) => String(s ?? "").replace(/`/g, "'");
const cell = (s) => tick(s).replace(/\|/g, "\\|");
const fence = (s) => `~~~text\n${tick(s)}\n~~~`;

/**
 * issue のタイトルと本文を組み立てる（設計書 §8）。
 * @param {{items:any[], bulkKey:string|null}} sel selectNew の戻り値
 * @param {{date?:string, runUrl?:string, fetchedAt?:string, knownCount?:number,
 *          tlFilesOf?:(slug:string)=>string[], jpEffectOf?:(slug:string)=>string|null}} meta
 */
export function renderIssue(sel, meta = {}) {
  const items = (sel && sel.items) || [];
  const n = items.length;
  const date = meta.date || "（日付不明）";
  const first = n ? items[0].slug : "（なし）";
  const title = `英語効果文の変化（${date}・${n}枚）: ${first}${n >= 2 ? ` ほか${n - 1}枚` : ""}`;
  const nChanged = items.filter((c) => c.kind === "changed").length;
  const nMissing = items.filter((c) => c.kind === "missing").length;
  const tlFiles = (slug) => {
    const fs = (meta.tlFilesOf && meta.tlFilesOf(slug)) || [];
    return fs.length ? fs.join(", ") : "（不明）";
  };
  const shown = items.slice(0, TABLE_LIMIT);

  const head = [
    "**日次cronによる自動検出（#146）**",
    "",
    "和訳の基準にした英語効果文（`data/en-effect-baseline.json`）と、本日の公式APIの英語効果文が食い違っています。",
    "⚠️ この英文はすでにカードページに公開されています。⚠️ 和訳の見直しが要るかは人が判断します（機械は判断しません）。",
    "",
    `- 実行: ${meta.runUrl || "（ローカル実行）"}`,
    `- スナップショット取得: ${meta.fetchedAt || "（不明）"}`,
    `- 新規 ${n}件（changed ${nChanged} / missing ${nMissing}）／報告済みで未解消のもの ${meta.knownCount ?? 0}件（再掲しない）`,
    "",
    "| # | カード | 和訳ファイル | 変化（旧 → 新） |",
    "|---|---|---|---|",
  ];
  shown.forEach((c, i) => {
    let change;
    if (c.kind === "missing") change = MISSING_TEXT;
    else {
      const [o, w] = diffSummary(c.old, c.now);
      change = `\`${cell(o)}\` → \`${cell(w)}\``;
    }
    head.push(`| ${i + 1} | [${c.slug}](${SITE}/cards/${c.slug}/) | \`${cell(tlFiles(c.slug))}\` | ${change} |`);
  });
  if (n > TABLE_LIMIT) head.push("", `ほか ${n - TABLE_LIMIT}件（全件は \`node scripts/en-effect-drift.mjs\` で）`);

  const details = shown.map((c, i) => {
    const jp = meta.jpEffectOf ? meta.jpEffectOf(c.slug) : null;
    const parts = [`<details><summary>${i + 1}. ${c.slug} の全文</summary>`, "", "旧（基準）:", fence(c.old)];
    if (c.kind !== "missing") parts.push("新（公式API）:", fence(c.now));
    parts.push("現在の和訳:", fence(jp ?? "（見つからない）"), "</details>");
    return parts.join("\n");
  });

  const tail = [
    "## 対処（設計担当）",
    "1. 表と全文を読み、和訳の意味がずれたかを判断する",
    "2. ずれた → 修正 issue を起票する（#140・#150 の型）。修正のコミットで `node scripts/en-effect-baseline.mjs --accept <slug>` も行う",
    "3. 無害（同義の言い換え・記法・空白）→ `--accept <slug>` だけを開発担当に指示する",
    "4. 基準を進めたコミットでこの issue をクローズする",
    "",
    // ⚠ キー行は本文の最後の行（HTML コメントにしない）。extractKeys で全部取り戻せること（validate の F2）
    `検出キー（重複防止用・消さないこと）: ${(sel && sel.bulkKey ? [sel.bulkKey] : items.map((c) => c.key)).map((k) => `\`${k}\``).join(" ")}`,
  ];

  const build = (ds) => [head.join("\n"), ...ds, tail.join("\n")].join("\n\n");
  let body = build(details);
  // 本文が上限を超えるなら <details> を後ろから落とす（表とキーは落とさない）
  const kept = details.slice();
  while (body.length > BODY_LIMIT && kept.length) {
    kept.pop();
    body = build(kept);
  }
  return { title, body };
}
