/* モック（デッキの所持メモ・#155）— 実物のデッキ構築ツール（iframe）に所持メモのUIを重ねる。
 *
 * ⚠️ これは設計検討用のモックであり、実装ではない。本番の配信対象でもない。
 * ⭐ 決めたいのは2つ:
 *    Q1 所持枚数をどう増減するか（案1 所持モード／案2 タイルの下に所持行／案3 バッジをタップで＋1）
 *    Q2 「所持 2/4」バッジをどこに出すか（A 右下に別バッジ／B 右上の「×4」を置き換え）
 *
 * ⭐ 実物を取ってきて動かす（左ペイン化のモックと同じ方式）。HTMLのコピーを持たないので本体から陳腐化しない。
 *    ⚠️ 本体は所持を知らないので、renderZones() が描き直すたびに MutationObserver で DOM に重ね直している。
 *       ＝「描き直しのたびに所持表示を付け直す」こと自体は実装でも同じで、実装では renderZones() の中で描く。
 *
 * ⚠️ CSP は style-src 'self' なので <style> の注入は無言で無視される → 既存シートへ CSSOM の insertRule で足す。
 * ⚠️ 所持の操作ボタンは、本体の「タイルをクリックしたら詳細モーダル」の委譲（document の click・バブリング）に
 *    食われないよう、document のキャプチャ段階で先に拾って伝播を止めている。
 */
"use strict";

const SRC = "/tools/deck-builder/";
const STUB_URL = new URL("モック_所持メモ_2026-12-04.stub.js", location.href).href;

const state = {
  op: "mode",       /* mode | row | tap … ⭐ Q1 */
  pos: "br",        /* br | tr … ⭐ Q2 */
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
  f.ui = { only: false, mode: false };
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
    /* ---- バッジ（Q2-A: 右下）。⚠️ 下端の .ctrl-strip（約34px）の上に載せる＝ .fmt-icon と同じ bottom:40px で左右に分ける ---- */
    `.own-badge{ position:absolute; bottom:40px; right:6px; z-index:2;
       font:inherit; font-size:.7rem; font-weight:800; line-height:1.3; white-space:nowrap;
       border-radius:999px; padding:2px 8px; font-variant-numeric:tabular-nums;
       background:rgba(8,9,12,.9); color:var(--text); border:1px solid rgba(255,255,255,.3);
       box-shadow:0 1px 4px rgba(0,0,0,.6); pointer-events:none; }`,
    `.own-badge.part{ color:var(--accent); border-color:var(--accent); }`,
    `.own-badge.zero{ color:var(--muted); }`,
    `.own-badge.ok{ background:var(--yes); color:#fff; border-color:transparent; }`,
    /* ---- Q2-B: 右上の「×4」を置き換える ---- */
    `.own-pos-tr .gtile.own-on .qty-badge{ display:none; }`,
    `.own-pos-tr .own-badge{ bottom:auto; top:8px; right:8px; }`,
    /* ---- 案3: バッジ自体がボタン ---- */
    `.own-op-tap .own-badge{ pointer-events:auto; cursor:pointer; }`,
    `.own-op-tap .own-badge:hover{ outline:2px solid var(--accent-2); outline-offset:1px; }`,
    /* ---- 案1: 所持モード。⚠️ 枚数の −/＋ を隠し、同じ場所に所持の −/＋ を出す（色を変えてモードを示す） ---- */
    `.own-strip{ display:none; }`,
    `.own-mode .gtile.own-on .ctrl-strip{ display:none; }`,
    `.own-mode .gtile.own-on .own-strip{ display:flex; position:absolute; inset:auto 0 0 0; gap:1px; background:var(--accent-2); }`,
    `.own-strip button{ flex:1; border:none; font:inherit; font-size:.85rem; font-weight:800; padding:6px 0;
       background:color-mix(in srgb, var(--accent-2) 22%, var(--bg)); color:var(--text); cursor:pointer; }`,
    `.own-strip button:hover{ background:var(--accent-2); color:#0a1220; }`,
    `.own-strip button:disabled{ opacity:.35; cursor:default; }`,
    `.own-strip .own-v{ flex:1.4; display:grid; place-items:center; font-size:.75rem; font-weight:800;
       background:color-mix(in srgb, var(--accent-2) 22%, var(--bg)); color:var(--accent-2); font-variant-numeric:tabular-nums; }`,
    `.own-mode .gtile.own-on{ outline:2px dashed var(--accent-2); outline-offset:-2px; }`,
    `.own-mode .gtile:not(.own-on){ opacity:.4; }`,
    /* ---- 案2: タイルの下に常設の所持行。⚠️ .ctrl-strip（absolute; bottom:0）と重ならないよう持ち上げる ---- */
    `.own-row{ display:none; }`,
    `.own-op-row .gtile.own-on .own-row{ display:flex; align-items:stretch; height:30px; border-top:1px solid var(--border); }`,
    `.own-op-row .gtile.own-on .ctrl-strip{ bottom:30px; }`,
    `.own-op-row .gtile.own-on .fmt-icon{ bottom:70px; }`,
    `.own-row button{ flex:0 0 34px; border:none; font:inherit; font-size:.85rem; font-weight:800;
       background:var(--panel); color:var(--text); cursor:pointer; }`,
    `.own-row button:hover{ background:var(--accent-2); color:#0a1220; }`,
    `.own-row button:disabled{ opacity:.35; cursor:default; }`,
    `.own-row .own-v{ flex:1; display:grid; place-items:center; font-size:.72rem; font-weight:800; font-variant-numeric:tabular-nums; color:var(--accent); background:var(--panel-2); }`,
    `.own-row .own-v.ok{ background:var(--yes); color:#fff; }`,
    `.own-row .own-v.zero{ color:var(--muted); }`,
    `.own-op-row .own-badge{ display:none; }`,
    /* ---- ゾーン見出しの「所持 10/12」 ---- */
    `.own-cnt{ margin-left:10px; font-size:.75rem; font-weight:700; color:var(--accent); font-variant-numeric:tabular-nums; }`,
    `.own-cnt.ok{ color:var(--yes); }`,
    /* ---- 未達のみ表示 ---- */
    `.own-only .gtile.own-done{ display:none; }`,
    /* 未達のみ表示中は、所持を数えないゾーン（検討中・そのフォーマットで使わないゾーン）ごと隠す */
    `.own-only #ed-pane-deck .zone.own-zone-off{ display:none; }`,
    `.own-zone-done{ margin:0; padding:12px 14px; font-size:.8rem; color:var(--yes); border:1px dashed color-mix(in srgb, var(--yes) 60%, transparent); border-radius:10px; }`,
    /* ---- デッキ全体の達成状況（デッキタブの先頭） ---- */
    `.own-summary{ display:flex; flex-wrap:wrap; align-items:center; gap:8px 14px; margin:0 0 16px; padding:12px 14px;
       background:var(--panel); border:1px solid var(--border); border-radius:12px; }`,
    `.own-sum-main{ display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 12px; flex:1 1 260px; min-width:0; }`,
    `.own-sum-title{ font-weight:800; font-size:.9rem; }`,
    `.own-sum-num{ font-weight:800; font-size:1.05rem; color:var(--accent); font-variant-numeric:tabular-nums; }`,
    `.own-sum-num.ok{ color:var(--yes); }`,
    `.own-sum-sub{ font-size:.78rem; color:var(--muted); }`,
    `.own-meter{ flex:1 1 100%; height:6px; border-radius:999px; background:var(--panel-2); overflow:hidden; order:3; }`,
    `.own-meter > i{ display:block; height:100%; background:var(--accent); }`,
    `.own-meter > i.ok{ background:var(--yes); }`,
    `.own-sum-actions{ display:flex; flex-wrap:wrap; gap:6px; }`,
    `.own-sum-actions .on{ background:var(--accent-2); color:#0a1220; border-color:var(--accent-2); }`,
    `.own-mode-note{ flex:1 1 100%; order:4; margin:0; font-size:.78rem; color:var(--accent-2); }`,
    `.own-mode-note[hidden]{ display:none; }`,
    /* ---- 未達カード一覧（ダイアログ） ---- */
    `.own-dlg-back{ position:fixed; inset:0; z-index:80; background:rgba(0,0,0,.6); display:grid; place-items:center; padding:16px; }`,
    `.own-dlg-back[hidden]{ display:none; }`,
    `.own-dlg{ width:min(640px, 100%); max-height:calc(100vh - 32px); display:flex; flex-direction:column; gap:10px;
       background:var(--panel); border:1px solid var(--border); border-radius:14px; padding:16px; }`,
    `.own-dlg h2{ margin:0; font-size:1rem; }`,
    `.own-dlg p{ margin:0; font-size:.78rem; color:var(--muted); }`,
    `.own-dlg-list{ flex:1 1 auto; min-height:0; overflow:auto; border:1px solid var(--border); border-radius:10px; }`,
    `.own-dlg-list table{ width:100%; border-collapse:collapse; font-size:.82rem; }`,
    `.own-dlg-list th{ text-align:left; font-size:.72rem; color:var(--muted); padding:8px 10px 4px; background:var(--panel-2); }`,
    `.own-dlg-list td{ padding:6px 10px; border-top:1px solid var(--border); vertical-align:top; }`,
    `.own-dlg-list td.n{ white-space:nowrap; text-align:right; font-weight:800; color:var(--accent); font-variant-numeric:tabular-nums; }`,
    `.own-dlg-list td .en{ display:block; font-size:.72rem; color:var(--muted); }`,
    `.own-dlg-btns{ display:flex; flex-wrap:wrap; gap:8px; justify-content:flex-end; align-items:center; }`,
    `.own-dlg-btns .msg{ margin-right:auto; font-size:.78rem; color:var(--yes); }`,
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
  const n = parseInt(inp ? inp.value : (tile.querySelector(".qty-badge") || {}).textContent.replace(/\D/g, ""), 10);
  return Number.isFinite(n) ? n : 0;
};
const nameOf = (tile) => {
  const img = tile.querySelector("img");
  return img ? img.alt : (tile.querySelector(".noimg") || {}).textContent || tile.dataset.slug;
};

/* ⭐ 所持枚数は必要枚数を超えない。必要枚数を減らしたら所持も切り詰める（設計の既定案。モック説明 §4） */
function ownOf(f, tile) {
  const map = f.el.contentWindow.__MOCK_OWN;
  const need = needOf(tile);
  const v = Math.min(map.get(keyOf(tile)) || 0, need);
  map.set(keyOf(tile), v);
  return v;
}

/* ================= 描画（renderZones() のたびに重ね直す） ================= */

function install(f) {
  const d = f.el.contentDocument;
  const s = sheetOf(d);
  if (s) css().forEach((r) => { try { s.insertRule(r, s.cssRules.length); } catch (e) { console.warn("注入失敗:", r, e.message); } });

  /* 達成状況の箱（デッキタブの先頭）と一覧ダイアログ */
  const pane = d.getElementById("ed-pane-deck");
  const sum = d.createElement("div");
  sum.className = "own-summary";
  sum.innerHTML = `
    <div class="own-sum-main">
      <span class="own-sum-title">📦 所持状況</span>
      <span class="own-sum-num"></span>
      <span class="own-sum-sub"></span>
    </div>
    <div class="own-sum-actions">
      <button class="btn btn-sm own-ctl" data-own-act="mode" type="button">📦 所持を記録</button>
      <button class="btn btn-sm own-ctl" data-own-act="only" type="button" aria-pressed="false">未達のみ表示</button>
      <button class="btn btn-sm own-ctl" data-own-act="list" type="button">📋 未達カード一覧</button>
    </div>
    <div class="own-meter"><i></i></div>
    <p class="own-mode-note" hidden>📦 所持を記録中 — タイルの −／＋ は<b>所持枚数</b>を変えます（デッキの枚数は変わりません）。終わったら「記録を終了」。</p>`;
  pane.insertBefore(sum, pane.firstChild);

  const back = d.createElement("div");
  back.className = "own-dlg-back";
  back.hidden = true;
  back.innerHTML = `
    <div class="own-dlg" role="dialog" aria-modal="true" aria-labelledby="own-dlg-title">
      <h2 id="own-dlg-title">📋 未達カード一覧</h2>
      <p class="own-dlg-sub"></p>
      <div class="own-dlg-list"></div>
      <div class="own-dlg-btns">
        <span class="msg"></span>
        <button class="btn btn-sm own-ctl" data-own-act="copy" type="button">テキストでコピー</button>
        <button class="btn btn-sm own-ctl" data-own-act="close" type="button">閉じる</button>
      </div>
    </div>`;
  d.body.appendChild(back);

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
    const root = d.documentElement;
    root.classList.toggle("own-pos-tr", state.pos === "tr");
    root.classList.toggle("own-op-row", state.op === "row");
    root.classList.toggle("own-op-tap", state.op === "tap");
    root.classList.toggle("own-mode", state.op === "mode" && f.ui.mode);
    root.classList.toggle("own-only", f.ui.only);

    const active = ACTIVE[f.el.dataset.deck];
    let need = 0, have = 0, kinds = 0, done = 0;
    d.querySelectorAll("#ed-pane-deck .zone").forEach((zoneEl) => {
      const zone = zoneEl.dataset.zone;
      const on = active.includes(zone) && !zoneEl.hidden;
      zoneEl.classList.toggle("own-zone-off", !on);
      let zNeed = 0, zHave = 0, zLeft = 0;
      zoneEl.querySelectorAll(".zone-grid .gtile").forEach((tile) => {
        tile.querySelectorAll(".own-badge, .own-strip, .own-row").forEach((x) => x.remove());
        tile.classList.toggle("own-on", on);
        tile.classList.remove("own-done");
        if (!on) return;
        const n = needOf(tile), o = ownOf(f, tile);
        const cls = o >= n ? "ok" : o === 0 ? "zero" : "part";
        zNeed += n; zHave += o; kinds += 1;
        if (o >= n) { done += 1; tile.classList.add("own-done"); } else zLeft += 1;

        const badge = d.createElement(state.op === "tap" ? "button" : "span");
        badge.className = `own-badge ${cls}` + (state.op === "tap" ? " own-ctl" : "");
        if (state.op === "tap") { badge.type = "button"; badge.dataset.ownAct = "tap"; }
        badge.textContent = state.pos === "tr" ? (o >= n ? `✅ ${o}/${n}` : `${o}/${n}`) : (o >= n ? `✅ ${o}/${n}` : `所持 ${o}/${n}`);
        badge.title = `所持 ${o}枚 ／ 必要 ${n}枚` + (state.op === "tap" ? "（タップで＋1。必要枚数の次は0に戻る）" : "");
        tile.appendChild(badge);

        const strip = d.createElement("div");
        strip.className = "own-strip";
        strip.innerHTML = `<button class="own-ctl" data-own-act="dec" type="button" aria-label="所持を減らす" ${o <= 0 ? "disabled" : ""}>−</button>`
          + `<span class="own-v">所持 ${o}/${n}</span>`
          + `<button class="own-ctl" data-own-act="inc" type="button" aria-label="所持を増やす" ${o >= n ? "disabled" : ""}>＋</button>`;
        tile.appendChild(strip);

        const row = d.createElement("div");
        row.className = "own-row";
        row.innerHTML = `<button class="own-ctl" data-own-act="dec" type="button" aria-label="所持を減らす" ${o <= 0 ? "disabled" : ""}>−</button>`
          + `<span class="own-v ${cls}">${o >= n ? "✅ " : "所持 "}${o}/${n}</span>`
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

      need += on ? zNeed : 0; have += on ? zHave : 0;
    });

    /* 達成状況 */
    const all = need > 0 && have >= need;
    const num = d.querySelector(".own-sum-num");
    num.textContent = all ? `✅ ${have} / ${need} 枚 所持` : `${have} / ${need} 枚 所持`;
    num.classList.toggle("ok", all);
    d.querySelector(".own-sum-sub").textContent = all
      ? "すべてのカードが必要枚数に達しています"
      : `必要枚数に達したカード ${done} / ${kinds} 種 ・ あと ${need - have} 枚`;
    const bar = d.querySelector(".own-meter > i");
    bar.style.width = `${need ? Math.round((have / need) * 100) : 0}%`;
    bar.classList.toggle("ok", all);
    const modeBtn = d.querySelector('[data-own-act="mode"]');
    modeBtn.hidden = state.op !== "mode";
    modeBtn.textContent = f.ui.mode ? "✔ 記録を終了" : "📦 所持を記録";
    modeBtn.classList.toggle("on", f.ui.mode);
    d.querySelector(".own-mode-note").hidden = !(state.op === "mode" && f.ui.mode);
    const onlyBtn = d.querySelector('[data-own-act="only"]');
    onlyBtn.classList.toggle("on", f.ui.only);
    onlyBtn.setAttribute("aria-pressed", String(f.ui.only));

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
  const active = ACTIVE[f.el.dataset.deck];
  const rows = [];
  let tn = 0, th = 0;
  active.forEach((zone) => {
    let n = 0, h = 0, left = 0;
    d.querySelectorAll(`#ed-pane-deck .zone[data-zone="${zone}"] .gtile`).forEach((t) => {
      const a = needOf(t), b = ownOf(f, t);
      n += a; h += b; if (b < a) left += 1;
    });
    if (!n) return;
    tn += n; th += h;
    rows.push(`<tr><td>${ZONE_JP[zone]}</td><td class="${h >= n ? "ok" : ""}">${h} / ${n}</td><td>${left ? `${left}種` : "—"}</td></tr>`);
  });
  box.innerHTML = `<h3>📦 所持状況</h3><table><thead><tr><th>ゾーン</th><th>所持 / 必要</th><th>未達</th></tr></thead>`
    + `<tbody>${rows.join("")}<tr><td><b>合計</b></td><td class="${th >= tn ? "ok" : ""}"><b>${th} / ${tn}</b></td><td></td></tr></tbody></table>`;
}

/* ================= 操作 ================= */

function onClick(f, e) {
  const ctl = e.target.closest(".own-ctl");
  if (!ctl) return;
  e.stopPropagation();
  e.preventDefault();
  const d = f.el.contentDocument;
  const act = ctl.dataset.ownAct;
  const tile = ctl.closest(".gtile");
  const map = f.el.contentWindow.__MOCK_OWN;
  if (tile && (act === "inc" || act === "dec" || act === "tap")) {
    const n = needOf(tile), o = ownOf(f, tile);
    const next = act === "inc" ? Math.min(n, o + 1) : act === "dec" ? Math.max(0, o - 1) : (o >= n ? 0 : o + 1);
    map.set(keyOf(tile), next);
    decorate(f);
    return;
  }
  if (act === "mode") { f.ui.mode = !f.ui.mode; decorate(f); return; }
  if (act === "only") { f.ui.only = !f.ui.only; decorate(f); return; }
  if (act === "list") { openList(f, d); return; }
  if (act === "close") { d.querySelector(".own-dlg-back").hidden = true; return; }
  if (act === "copy") { copyList(f, d); return; }
}

/* 未達カードを集める（ゾーンの表示順・ゾーン内はデッキの並び順のまま） */
async function shortList(f, d) {
  const active = ACTIVE[f.el.dataset.deck];
  const cache = f.el.contentWindow.GA_CARD_CACHE;
  const out = [];
  for (const zoneEl of d.querySelectorAll("#ed-pane-deck .zone")) {
    const zone = zoneEl.dataset.zone;
    if (!active.includes(zone) || zoneEl.hidden) continue;
    const items = [];
    for (const t of zoneEl.querySelectorAll(".gtile")) {
      const n = needOf(t), o = ownOf(f, t);
      if (o >= n) continue;
      let en = "";
      try { const c = cache && await cache.getCard(t.dataset.slug); en = (c && c.name) || ""; } catch (e) { /* 英名なしで続行 */ }
      items.push({ jp: nameOf(t), en, n, o, left: n - o });
    }
    if (items.length) out.push({ zone, items });
  }
  return out;
}

async function openList(f, d) {
  const back = d.querySelector(".own-dlg-back");
  back.hidden = false;
  back.querySelector(".msg").textContent = "";
  const list = back.querySelector(".own-dlg-list");
  list.innerHTML = `<p>読み込み中…</p>`;
  const groups = await shortList(f, d);
  f.lastList = groups;
  const total = groups.reduce((s, g) => s + g.items.reduce((a, b) => a + b.left, 0), 0);
  const kinds = groups.reduce((s, g) => s + g.items.length, 0);
  back.querySelector(".own-dlg-sub").textContent = kinds
    ? `必要枚数に達していないカード ${kinds}種・あと ${total}枚（検討中のゾーンは含みません）`
    : "すべてのカードが必要枚数に達しています ✅";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  list.innerHTML = kinds ? `<table>${groups.map((g) =>
    `<tr><th colspan="3">${ZONE_JP[g.zone]}（${g.items.length}種・あと ${g.items.reduce((a, b) => a + b.left, 0)}枚）</th></tr>`
    + g.items.map((it) => `<tr><td>${esc(it.jp)}${it.en ? `<span class="en">${esc(it.en)}</span>` : ""}</td>`
      + `<td class="n">あと ${it.left}枚</td><td>所持 ${it.o}/${it.n}</td></tr>`).join("")).join("")}</table>` : "";
}

function listText(f, d) {
  const deckName = (d.getElementById("ed-title") || {}).textContent || "";
  const groups = f.lastList || [];
  const lines = [`【未達カード】${deckName}`];
  groups.forEach((g) => {
    lines.push("", `■ ${ZONE_JP[g.zone]}`);
    g.items.forEach((it) => lines.push(`${it.left} ${it.jp}${it.en ? `（${it.en}）` : ""}`));
  });
  return lines.join("\n");
}

async function copyList(f, d) {
  const text = listText(f, d);
  const msg = d.querySelector(".own-dlg-btns .msg");
  try {
    await f.el.contentWindow.navigator.clipboard.writeText(text);
    msg.textContent = "コピーしました";
  } catch (e) {
    /* srcdoc ではクリップボードが拒否されることがある。モックでは中身をコンソールに出す */
    console.log(text);
    msg.textContent = "（モック: コピーが拒否されたので内容をコンソールに出しました）";
  }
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

const OP = {
  mode: "<b>案1：所持モードに切り替え（推奨）</b>。上の「📦 所持を記録」を押している間だけ、タイルの −／＋（青）が<b>所持枚数</b>を変える。"
    + "⭐ ふだんの −／＋ はデッキの枚数のまま＝<b>デッキを崩す誤操作が起きない</b>。カードショップで1枚ずつ確かめる使い方に向く。"
    + "⚠️ モードに入る1手間が要る。",
  row: "<b>案2：タイルの下に所持行</b>。所持の −／＋ が<b>常に見えていて1タップで変えられる</b>。"
    + "⚠️ タイルが1行（30px）ぶん縦に伸び、デッキの一覧性が下がる。⚠️ 枚数の −／＋（ホバー／スマホでは常時）と<b>上下に2段並ぶので押し間違えやすい</b>。"
    + "この案ではバッジ＝所持行なので Q2 は効かない。",
  tap: "<b>案3：バッジをタップで＋1</b>。いちばん部品が少ない。必要枚数の次は0に戻る（1周）。"
    + "⚠️ <b>減らす操作が無い</b>（1つ戻すのに1周させる）。⚠️ スマホではバッジが小さく、タイル本体（＝詳細モーダル）の押し間違いが起きやすい。",
};
const POS = {
  br: "<b>A：右下に「所持 2/4」</b>。右上の「×4」（デッキの枚数）はそのまま。左下の禁止アイコン（🚫等）と左右に分ける。",
  tr: "<b>B：右上の「×4」を「2/4」に置き換え</b>。バッジが1つで済み、絵柄を隠す面積が増えない。"
    + "⚠️ 「×4」という見慣れた表記が消える（必要枚数は分母で読む）。",
};

function renderNote() {
  noteEl.innerHTML = `${OP[state.op]}<br>${POS[state.pos]}<br>`
    + "共通: 上の「📦 所持状況」に全体の達成度・「未達のみ表示」・「📋 未達カード一覧」（テキストでコピー可）。ゾーン見出しにも「所持 10/12」。統計タブの先頭にもゾーン別の所持状況。"
    + "<br>⚠️ <b>必要枚数を所持より少なくすると、所持もそこまで切り詰める</b>（カードの −、または枚数を直接入力して試せる）。"
    + "検討中のゾーンとパンテオンでのサイドボードには何も出さない。共有リンクで見る人には出さない（このモックは持ち主の編集画面だけ）。";
}

/* ================= つまみ ================= */

document.querySelectorAll(".seg[data-g]").forEach((seg) => {
  seg.addEventListener("click", async (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    seg.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    const g = seg.dataset.g;
    const v = g === "zoom" ? Number(b.dataset.v) : b.dataset.v;
    state[g] = v;
    renderNote();
    if (g === "vw" || g === "zoom") { setViewport(); return; }
    if (g === "compare") { setViewport(); if (state.compare === "two") await buildFrame(frames.a); return; }
    if (g === "deck" || g === "own") { await rebuild(); return; }
    if (g === "op" && state.op !== "mode") frames.b.ui.mode = false;
    decorate(frames.b);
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
