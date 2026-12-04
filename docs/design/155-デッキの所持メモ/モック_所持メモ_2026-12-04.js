/* モック（デッキの所持メモ・#155）— 実物のデッキ構築ツール（iframe）に所持メモのUIを重ねる。
 *
 * ⚠️ これは設計検討用のモックであり、実装ではない。本番の配信対象でもない。
 *
 * ⭐ 第2版（2026-12-04 ユーザー回答を反映）:
 *    Q1 = 案2「タイルの下に所持行」／Q2 = A「右下に『所持 2/4』」で確定。
 *    所持状況の「必要枚数に達したカード … 種・あと N 枚」の行と「未達カード一覧」は不要 → 撤去。
 *    「未達のみ表示」はオン／オフが分かるスイッチにする。
 *    （第1版の3案×2案の比較は git 履歴 c8851a02 に残っている）
 *
 * ⭐ 実物を取ってきて動かす（左ペイン化のモックと同じ方式）。HTMLのコピーを持たないので本体から陳腐化しない。
 *    ⚠️ 本体は所持を知らないので、renderZones() が描き直すたびに MutationObserver で DOM に重ね直している。
 *       ＝「描き直しのたびに所持表示を付け直す」こと自体は実装でも同じで、実装では renderZones() の中で描く。
 *
 * ⚠️ CSP は style-src 'self' なので <style> の注入は無言で無視される → 既存シートへ CSSOM の insertRule で足す。
 * ⚠️ 所持の −／＋ は、本体の「タイルをクリックしたら詳細モーダル」の委譲（document の click・バブリング）に
 *    食われないよう、document のキャプチャ段階で先に拾って伝播を止めている。
 */
"use strict";

const SRC = "/tools/deck-builder/";
const STUB_URL = new URL("モック_所持メモ_2026-12-04.stub.js", location.href).href;

const state = {
  compare: "one",   /* one | two */
  vw: "1280x900",
  zoom: 1,
  deck: "std",      /* std | pan */
  own: "mix",       /* mix | zero | full */
};

/* 所持を数えるゾーン（ユーザー決定: メイン・マテリアル・サイド／パンテオン。検討中は対象外）
   ⚠️ そのフォーマットで使わないゾーン（パンテオンでのサイド等）も数えない＝統計・適合判定と同じ線引き */
const ACTIVE = { std: ["material", "main", "side"], pan: ["material", "main", "pantheon"] };
const ZONE_JP = { material: "マテリアルデッキ", main: "メインデッキ", side: "サイドボード", pantheon: "パンテオン" };

const noteEl = document.getElementById("note");
const colA = document.getElementById("col-a");
const frames = {
  a: { el: document.getElementById("frame-a"), wrap: document.getElementById("wrap-a"), decorate: false },
  b: { el: document.getElementById("frame-b"), wrap: document.getElementById("wrap-b"), decorate: true },
};

/* ================= iframe の組み立て ================= */

let pageHtml = null;
async function pageSource() {
  if (!pageHtml) pageHtml = await (await fetch(SRC)).text();
  return pageHtml.replace(/<head>/i, `<head><base href="${SRC}"><script src="${STUB_URL}"><\/script>`);
}

async function buildFrame(f) {
  const html = await pageSource();
  f.el.dataset.deck = state.deck;
  f.el.dataset.own = state.own;
  f.ui = { only: false };
  f.el.srcdoc = html;
  /* ⚠️ load を待たずに中を触ると「前のドキュメント」に当たる（左ペイン化のモックで踏んだ） */
  await new Promise((res) => f.el.addEventListener("load", res, { once: true }));
  await waitReady(f);
  if (f.decorate) install(f);
}

function waitReady(f, timeoutMs = 25000) {
  const t0 = Date.now();
  return new Promise((resolve) => {
    const tick = () => {
      const d = f.el.contentDocument;
      const ok = d && d.querySelector('.zone[data-zone="main"] .zone-grid .gtile');
      if (ok || Date.now() - t0 > timeoutMs) { resolve(!!ok); return; }
      setTimeout(tick, 150);
    };
    tick();
  });
}

/* ================= 注入するCSS（iframe 内） ================= */

function css() {
  return [
    /* ---- 所持行（Q1 案2）: 画像の下に常設。高さ30px ---- */
    `.own-row{ display:flex; align-items:stretch; height:30px; border-top:1px solid var(--border); }`,
    /* ⚠️ 本体の .ctrl-strip（absolute; bottom:0）と禁止アイコン（bottom:40px）を所持行の上へ持ち上げる */
    `.gtile.own-on .ctrl-strip{ bottom:30px; }`,
    `.gtile.own-on .fmt-icon{ bottom:70px; }`,
    `.own-row button{ flex:0 0 36px; border:none; font:inherit; font-size:.9rem; font-weight:800;
       background:var(--panel); color:var(--text); cursor:pointer; }`,
    `.own-row button:hover{ background:var(--accent-2); color:#0a1220; }`,
    `.own-row button:disabled{ opacity:.3; cursor:default; }`,
    `.own-row button:disabled:hover{ background:var(--panel); color:var(--text); }`,
    /* ⭐ 中央はラベル「所持」だけ。枚数と達成はすぐ上のバッジが持つ（数字を2か所に出さない）。
          上の操作バー（デッキの枚数）と見分けがつくよう、こちらは文字で「所持」と書く */
    `.own-row .own-v{ flex:1; display:grid; place-items:center; font-size:.72rem; font-weight:700;
       color:var(--muted); background:var(--panel-2); letter-spacing:.08em; }`,

    /* ---- バッジ（Q2 A: 右下に「所持 2/4」）。⚠️ 所持行の上、さらに操作バー（約34px）の上に載せる＝禁止アイコンと同じ高さで左右に分ける ---- */
    `.own-badge{ position:absolute; bottom:70px; right:6px; z-index:2;
       font-size:.7rem; font-weight:800; line-height:1.3; white-space:nowrap;
       border-radius:999px; padding:2px 8px; font-variant-numeric:tabular-nums;
       background:rgba(8,9,12,.9); color:var(--text); border:1px solid rgba(255,255,255,.3);
       box-shadow:0 1px 4px rgba(0,0,0,.6); pointer-events:none; }`,
    `.own-badge.part{ color:var(--accent); border-color:var(--accent); }`,
    `.own-badge.zero{ color:var(--muted); }`,
    `.own-badge.ok{ background:var(--yes); color:#fff; border-color:transparent; }`,

    /* ---- ゾーン見出しの「所持 10/12」 ---- */
    `.own-cnt{ margin-left:10px; font-size:.75rem; font-weight:700; color:var(--accent); font-variant-numeric:tabular-nums; }`,
    `.own-cnt.ok{ color:var(--yes); }`,

    /* ---- 未達のみ表示 ---- */
    `.own-only .gtile.own-done{ display:none; }`,
    /* 所持を数えないゾーン（検討中・そのフォーマットで使わないゾーン）はゾーンごと隠す */
    `.own-only #ed-pane-deck .zone.own-zone-off{ display:none; }`,
    `.own-zone-done{ margin:0; padding:12px 14px; font-size:.8rem; color:var(--yes); border:1px dashed color-mix(in srgb, var(--yes) 60%, transparent); border-radius:10px; }`,
    `.own-zone-done[hidden]{ display:none; }`,

    /* ---- デッキ全体の達成状況（デッキタブの先頭） ---- */
    `.own-summary{ display:flex; flex-wrap:wrap; align-items:center; gap:10px 14px; margin:0 0 16px; padding:12px 14px;
       background:var(--panel); border:1px solid var(--border); border-radius:12px; }`,
    `.own-sum-main{ display:flex; align-items:baseline; gap:12px; flex:1 1 auto; min-width:0; }`,
    `.own-sum-title{ font-weight:800; font-size:.9rem; white-space:nowrap; }`,
    `.own-sum-num{ font-weight:800; font-size:1.05rem; color:var(--accent); font-variant-numeric:tabular-nums; white-space:nowrap; }`,
    `.own-sum-num.ok{ color:var(--yes); }`,
    `.own-meter{ flex:1 1 100%; height:6px; border-radius:999px; background:var(--panel-2); overflow:hidden; order:3; }`,
    `.own-meter > i{ display:block; height:100%; background:var(--accent); }`,
    `.own-meter > i.ok{ background:var(--yes); }`,

    /* ---- 未達のみ表示のスイッチ（オン／オフが一目で分かる形） ---- */
    `.own-switch{ display:inline-flex; align-items:center; gap:10px; padding:6px 12px 6px 10px;
       border:1px solid var(--border); border-radius:999px; background:var(--panel-2); color:var(--text);
       font:inherit; font-size:.82rem; font-weight:700; cursor:pointer; white-space:nowrap; }`,
    `.own-switch:hover{ border-color:var(--muted); }`,
    `.own-switch:focus-visible{ outline:2px solid var(--accent-2); outline-offset:2px; }`,
    `.own-switch .trk{ position:relative; flex:0 0 auto; width:38px; height:22px; border-radius:999px;
       background:color-mix(in srgb, var(--muted) 35%, transparent); transition:background .15s ease; }`,
    `.own-switch .trk::after{ content:""; position:absolute; top:3px; left:3px; width:16px; height:16px; border-radius:50%;
       background:var(--text); box-shadow:0 1px 3px rgba(0,0,0,.5); transition:transform .15s ease; }`,
    `.own-switch .st{ min-width:2.2em; font-size:.72rem; font-weight:800; color:var(--muted); letter-spacing:.04em; }`,
    `.own-switch[aria-checked="true"]{ border-color:var(--accent-2); background:color-mix(in srgb, var(--accent-2) 16%, var(--panel-2)); }`,
    `.own-switch[aria-checked="true"] .trk{ background:var(--accent-2); }`,
    `.own-switch[aria-checked="true"] .trk::after{ transform:translateX(16px); background:#fff; }`,
    `.own-switch[aria-checked="true"] .st{ color:var(--accent-2); }`,
    /* オンの間は、ゾーンの上に「絞っている」ことを1行で出す（スクロールした先でも気づけるように） */
    `.own-only-note{ flex:1 1 100%; order:4; margin:0; font-size:.78rem; color:var(--accent-2); }`,
    `.own-only-note[hidden]{ display:none; }`,
    `@media (prefers-reduced-motion: reduce){ .own-switch .trk, .own-switch .trk::after{ transition:none; } }`,

    /* ---- 統計タブの「所持状況」 ---- */
    `.own-stats{ margin:0 0 18px; padding:12px 14px; background:var(--panel); border:1px solid var(--border); border-radius:12px; }`,
    `.own-stats h3{ margin:0 0 8px; font-size:.9rem; }`,
    `.own-stats table{ width:100%; border-collapse:collapse; font-size:.82rem; font-variant-numeric:tabular-nums; }`,
    `.own-stats th, .own-stats td{ padding:5px 8px; border-top:1px solid var(--border); text-align:right; }`,
    `.own-stats th:first-child, .own-stats td:first-child{ text-align:left; }`,
    `.own-stats td.ok{ color:var(--yes); font-weight:800; }`,
  ];
}

function sheetOf(d) {
  return [...d.styleSheets].find((s) => (s.href || "").includes("/tools/deck-builder/style.css")) || null;
}

/* ================= 所持の状態（iframe の window.__MOCK_OWN） ================= */

const keyOf = (tile) => `${tile.dataset.slug}|${tile.dataset.board}`;
const needOf = (tile) => {
  const inp = tile.querySelector(".qv-input");
  const n = parseInt(inp ? inp.value : ((tile.querySelector(".qty-badge") || {}).textContent || "").replace(/\D/g, ""), 10);
  return Number.isFinite(n) ? n : 0;
};

/* ⭐ 所持枚数は必要枚数を超えない。必要枚数を減らしたら所持も切り詰める（設計の既定案。モック説明 §4-1） */
function ownOf(f, tile) {
  const map = f.el.contentWindow.__MOCK_OWN;
  const v = Math.min(map.get(keyOf(tile)) || 0, needOf(tile));
  map.set(keyOf(tile), v);
  return v;
}

/* ================= 描画（renderZones() のたびに重ね直す） ================= */

function install(f) {
  const d = f.el.contentDocument;
  const s = sheetOf(d);
  if (s) css().forEach((r) => { try { s.insertRule(r, s.cssRules.length); } catch (e) { console.warn("注入失敗:", r, e.message); } });

  /* 達成状況の箱（デッキタブの先頭） */
  const pane = d.getElementById("ed-pane-deck");
  const sum = d.createElement("div");
  sum.className = "own-summary";
  sum.innerHTML = `
    <div class="own-sum-main">
      <span class="own-sum-title">📦 所持状況</span>
      <span class="own-sum-num"></span>
    </div>
    <button class="own-switch own-ctl" data-own-act="only" type="button" role="switch" aria-checked="false">
      <span class="trk" aria-hidden="true"></span><span class="lb">未達のみ表示</span><span class="st">オフ</span>
    </button>
    <div class="own-meter"><i></i></div>
    <p class="own-only-note" hidden>必要枚数に達していないカードだけを表示しています。</p>`;
  pane.insertBefore(sum, pane.firstChild);

  /* ⭐ 本体の click 委譲（タイル→詳細モーダル）より先に拾う */
  d.addEventListener("click", (e) => onClick(f, e), true);

  /* 本体が描き直したら重ね直す */
  const obs = new MutationObserver(() => schedule(f));
  f.obs = obs;
  f.observe = () => {
    obs.observe(pane, { childList: true, subtree: true });
    obs.observe(d.getElementById("ed-pane-stats"), { childList: true });
  };
  f.observe();
  decorate(f);
}

function schedule(f) {
  if (f.pending) return;
  f.pending = true;
  f.el.contentWindow.requestAnimationFrame(() => { f.pending = false; decorate(f); });
}

function decorate(f) {
  const d = f.el.contentDocument;
  if (!d) return;
  f.obs.disconnect();
  try {
    d.documentElement.classList.toggle("own-only", f.ui.only);

    const active = ACTIVE[f.el.dataset.deck];
    let need = 0, have = 0;
    d.querySelectorAll("#ed-pane-deck .zone").forEach((zoneEl) => {
      const zone = zoneEl.dataset.zone;
      const on = active.includes(zone) && !zoneEl.hidden;
      zoneEl.classList.toggle("own-zone-off", !on);
      let zNeed = 0, zHave = 0, zLeft = 0;
      zoneEl.querySelectorAll(".zone-grid .gtile").forEach((tile) => {
        tile.querySelectorAll(".own-badge, .own-row").forEach((x) => x.remove());
        tile.classList.toggle("own-on", on);
        tile.classList.remove("own-done");
        if (!on) return;
        const n = needOf(tile), o = ownOf(f, tile);
        const cls = o >= n ? "ok" : o === 0 ? "zero" : "part";
        zNeed += n; zHave += o;
        if (o >= n) tile.classList.add("own-done"); else zLeft += 1;

        const badge = d.createElement("span");
        badge.className = `own-badge ${cls}`;
        badge.textContent = o >= n ? `✅ ${o}/${n}` : `所持 ${o}/${n}`;
        badge.title = `所持 ${o}枚 ／ 必要 ${n}枚`;
        tile.appendChild(badge);

        const row = d.createElement("div");
        row.className = "own-row";
        row.innerHTML = `<button class="own-ctl" data-own-act="dec" type="button" aria-label="所持を減らす" ${o <= 0 ? "disabled" : ""}>−</button>`
          + `<span class="own-v">所持</span>`
          + `<button class="own-ctl" data-own-act="inc" type="button" aria-label="所持を増やす" ${o >= n ? "disabled" : ""}>＋</button>`;
        tile.appendChild(row);
      });

      /* ゾーン見出し */
      const h3 = zoneEl.querySelector("h3");
      let zc = h3 && h3.querySelector(".own-cnt");
      if (h3 && !zc) { zc = d.createElement("span"); zc.className = "own-cnt"; h3.appendChild(zc); }
      if (zc) {
        zc.hidden = !on;
        zc.textContent = zNeed && zHave >= zNeed ? `✅ 所持 ${zHave}/${zNeed}` : `所持 ${zHave}/${zNeed}`;
        zc.classList.toggle("ok", !!zNeed && zHave >= zNeed);
      }
      /* 未達のみ表示で、そのゾーンが全部そろっているとき */
      let zd = zoneEl.querySelector(".own-zone-done");
      if (!zd) { zd = d.createElement("p"); zd.className = "own-zone-done"; zd.textContent = "✅ このゾーンのカードはすべて必要枚数に達しています"; zoneEl.querySelector(".zone-grid").before(zd); }
      zd.hidden = !(on && f.ui.only && zNeed > 0 && zLeft === 0);

      if (on) { need += zNeed; have += zHave; }
    });

    /* 達成状況（⭐ 第2版: 枚数とメーターだけ。種類数・残り枚数の行は出さない） */
    const all = need > 0 && have >= need;
    const num = d.querySelector(".own-sum-num");
    num.textContent = all ? `✅ ${have} / ${need} 枚 所持` : `${have} / ${need} 枚 所持`;
    num.classList.toggle("ok", all);
    const bar = d.querySelector(".own-meter > i");
    bar.style.width = `${need ? Math.round((have / need) * 100) : 0}%`;
    bar.classList.toggle("ok", all);
    const sw = d.querySelector(".own-switch");
    sw.setAttribute("aria-checked", String(f.ui.only));
    sw.querySelector(".st").textContent = f.ui.only ? "オン" : "オフ";
    d.querySelector(".own-only-note").hidden = !f.ui.only;

    renderOwnStats(f, d);
  } finally {
    f.observe();
  }
}

/* 統計タブの先頭に「所持状況」（ゾーン別） */
function renderOwnStats(f, d) {
  const sp = d.getElementById("ed-pane-stats");
  if (!sp || sp.hidden || !sp.firstChild) return;
  let box = sp.querySelector(".own-stats");
  if (!box) { box = d.createElement("section"); box.className = "own-stats"; sp.insertBefore(box, sp.firstChild); }
  const rows = [];
  let tn = 0, th = 0;
  ACTIVE[f.el.dataset.deck].forEach((zone) => {
    let n = 0, h = 0;
    d.querySelectorAll(`#ed-pane-deck .zone[data-zone="${zone}"] .gtile`).forEach((t) => { n += needOf(t); h += ownOf(f, t); });
    if (!n) return;
    tn += n; th += h;
    rows.push(`<tr><td>${ZONE_JP[zone]}</td><td class="${h >= n ? "ok" : ""}">${h} / ${n}</td></tr>`);
  });
  box.innerHTML = `<h3>📦 所持状況</h3><table><thead><tr><th>ゾーン</th><th>所持 / 必要</th></tr></thead>`
    + `<tbody>${rows.join("")}<tr><td><b>合計</b></td><td class="${th >= tn ? "ok" : ""}"><b>${th} / ${tn}</b></td></tr></tbody></table>`;
}

/* ================= 操作 ================= */

function onClick(f, e) {
  const ctl = e.target.closest(".own-ctl");
  if (!ctl) return;
  e.stopPropagation();
  e.preventDefault();
  const act = ctl.dataset.ownAct;
  const tile = ctl.closest(".gtile");
  if (tile && (act === "inc" || act === "dec")) {
    const n = needOf(tile), o = ownOf(f, tile);
    f.el.contentWindow.__MOCK_OWN.set(keyOf(tile), act === "inc" ? Math.min(n, o + 1) : Math.max(0, o - 1));
    decorate(f);
    return;
  }
  if (act === "only") { f.ui.only = !f.ui.only; decorate(f); }
}

/* ================= 画面幅・並べ方 ================= */

function setViewport() {
  colA.hidden = state.compare !== "two";
  const v = state.vw;
  Object.values(frames).forEach((f) => {
    const col = f.el.closest(".frame-col");
    if (v === "full") {
      col.classList.add("full");
      f.el.style.transform = "none";
      f.el.style.width = "100%"; f.el.style.height = "100%";
      f.wrap.style.width = ""; f.wrap.style.height = "";
      return;
    }
    col.classList.remove("full");
    const [w, h] = v.split("x").map(Number);
    const z = state.zoom;
    f.el.style.width = w + "px"; f.el.style.height = h + "px";
    f.el.style.transform = z === 1 ? "none" : `scale(${z})`;
    f.wrap.style.width = Math.round(w * z) + "px";
    f.wrap.style.height = Math.round(h * z) + "px";
  });
}

/* ================= 注記 ================= */

function renderNote() {
  noteEl.innerHTML =
    "<b>確定: Q1 案2（タイルの下に所持行）＋ Q2 A（右下に「所持 2/4」）</b>。"
    + "所持行の −／＋ で所持枚数を増減（必要枚数まで）。枚数と達成はすぐ上のバッジで見る（0枚＝灰・一部＝金・達成＝緑 ✅）。"
    + "⭐ 所持行の中央は「所持」という文字だけ——上の操作バー（デッキの枚数）と見分けるため、数字を2か所に出さない。"
    + "<br>先頭の「📦 所持状況」は枚数とメーターだけ。<b>「未達のみ表示」はスイッチ</b>（オンで青・「オン」表示・下に1行の注記）。"
    + "ゾーン見出しの「所持 10/12」と統計タブ先頭の所持状況は第1版のまま。"
    + "<br>⚠️ <b>必要枚数を所持より少なくすると、所持もそこまで切り詰める</b>（カードの −、または枚数の直接入力で試せる）。"
    + "検討中のゾーンとパンテオンでのサイドボードには何も出さない。共有リンクで見る人には出さない（このモックは持ち主の編集画面だけ）。";
}

/* ================= つまみ ================= */

document.querySelectorAll(".seg[data-g]").forEach((seg) => {
  seg.addEventListener("click", async (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    seg.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    const g = seg.dataset.g;
    state[g] = g === "zoom" ? Number(b.dataset.v) : b.dataset.v;
    if (g === "vw" || g === "zoom") { setViewport(); return; }
    if (g === "compare") { setViewport(); if (state.compare === "two") await buildFrame(frames.a); return; }
    if (g === "deck" || g === "own") await rebuild();
  });
});

document.getElementById("reload").addEventListener("click", () => rebuild());

const panelToggle = document.getElementById("panel-toggle");
panelToggle.addEventListener("click", () => {
  const min = document.body.classList.toggle("panel-min");
  panelToggle.textContent = min ? "▼ 操作パネルを開く" : "▲ 操作パネルを畳む";
});

async function rebuild() {
  const jobs = [buildFrame(frames.b)];
  if (state.compare === "two") jobs.push(buildFrame(frames.a));
  await Promise.all(jobs);
}

setViewport();
renderNote();
rebuild();
