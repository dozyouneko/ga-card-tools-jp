"use strict";
/* モック（デッキの所持メモ・#155）— iframe の中で本体より先に走らせるスタブ。
 *
 * ⚠️ これは設計検討用のモックの部品であり、実装ではない。本番の配信対象でもない
 *    （docs/ 配下は functions/docs/[[path]].js が404を返す）。
 *
 * ⭐ 役割（左ペイン化のモックのスタブと同じ流儀）:
 *    ① /api/me と /api/decks/<id> だけを差し替えて「ログイン済み・デッキを1つ開いた状態」を作る
 *    ② それ以外（api.gatcg.com・訳データ）は素通し＝カードの絵柄・日本語名は本物
 *    ③ ⭐ 追加: 所持枚数（設計案では deck_cards の列 owned_qty）を window.__MOCK_OWN に持つ。
 *       ⚠️ 本体は所持を知らないので、表示・操作は親（モック_所持メモ_2026-12-04.js）が DOM に重ねる。
 *    ④ ⭐ 追加: カードの枚数変更（PATCH）は送った値をそのまま返す（＝本体の ＋/− がモックでも動く）。
 *
 * ⭐ デッキの中身は実データ（左ペイン化のモックと同じ）:
 *    data/tournaments/events/60368.json（Quicksilver Cup Auckland 2026・player 184）
 *    パンテオン用は実在のカードで組んだ架空のシングルトン構築。
 */
(function () {
  const cfg = (window.frameElement && window.frameElement.dataset) || {};

  const STD_ROWS = [{"card_slug":"spirit-of-fire","board":"material","qty":1},{"card_slug":"vanitas-obliviate-schemer","board":"material","qty":1},{"card_slug":"vanitas-convergent-ruin","board":"material","qty":1},{"card_slug":"vanitas-dominus-rex","board":"material","qty":1},{"card_slug":"censer-of-restful-peace","board":"material","qty":1},{"card_slug":"grand-crusaders-ring","board":"material","qty":1},{"card_slug":"safeguard-amulet","board":"material","qty":1},{"card_slug":"smoke-bombs","board":"material","qty":1},{"card_slug":"tariff-ring","board":"material","qty":1},{"card_slug":"beastsoul-visage","board":"material","qty":1},{"card_slug":"impact-hammer","board":"material","qty":1},{"card_slug":"purifying-thurible","board":"material","qty":1},{"card_slug":"dungeon-guide","board":"main","qty":4},{"card_slug":"fast-cure","board":"main","qty":4},{"card_slug":"fluffy-shopkeep","board":"main","qty":2},{"card_slug":"liminal-guide","board":"main","qty":4},{"card_slug":"undying-dreams","board":"main","qty":3},{"card_slug":"creative-shock","board":"main","qty":4},{"card_slug":"fiery-interference","board":"main","qty":2},{"card_slug":"flagrant-guide","board":"main","qty":3},{"card_slug":"fractal-of-sparks","board":"main","qty":2},{"card_slug":"lavasoul-tiger","board":"main","qty":2},{"card_slug":"red-hare-unrivaled-stallion","board":"main","qty":3},{"card_slug":"searing-rebuke","board":"main","qty":4},{"card_slug":"three-of-hearts","board":"main","qty":4},{"card_slug":"varuckan-acolyte","board":"main","qty":2},{"card_slug":"volda-smolders-spite","board":"main","qty":3},{"card_slug":"beseech-the-winds","board":"main","qty":1},{"card_slug":"brisk-windtrotter","board":"main","qty":4},{"card_slug":"dilu-auspicious-charger","board":"main","qty":4},{"card_slug":"dream-fairy","board":"main","qty":3},{"card_slug":"stifling-trap","board":"main","qty":2},{"card_slug":"morgan-soul-guide","board":"side","qty":2},{"card_slug":"nullifying-lantern","board":"side","qty":1},{"card_slug":"nullifying-mirror","board":"side","qty":1},{"card_slug":"orb-of-sealing","board":"side","qty":1},{"card_slug":"fractal-of-sparks","board":"side","qty":1},{"card_slug":"scatter-essence","board":"side","qty":3}];

  const PAN_ROWS = [
    ...["spirit-of-fire","vanitas-obliviate-schemer","vanitas-convergent-ruin","vanitas-dominus-rex","censer-of-restful-peace","grand-crusaders-ring","safeguard-amulet","smoke-bombs","tariff-ring","beastsoul-visage","impact-hammer","purifying-thurible"].map((s) => ({ card_slug: s, board: "material", qty: 1 })),
    ...["dungeon-guide","fast-cure","fluffy-shopkeep","liminal-guide","undying-dreams","creative-shock","fiery-interference","flagrant-guide","fractal-of-sparks","lavasoul-tiger","red-hare-unrivaled-stallion","searing-rebuke","three-of-hearts","varuckan-acolyte","volda-smolders-spite","beseech-the-winds","brisk-windtrotter","dilu-auspicious-charger","dream-fairy","stifling-trap","idle-thoughts","unbroken-mustang","cerulean-decree","conniving-plans","engulf","fractal-of-polar-depths","fractal-of-rain","fracturize","frostsworn-paladin","pelagic-fatestone","primordial-ritual","refracting-missile","resonating-fugue","seaside-ringleader","song-of-frost","spalling-cleanse","strategem-of-myriad-ice","thronekeeper-bullfrog","tidestone-bovine","fractal-of-insight","return-to-the-archive","shimmering-refraction","unstable-fractal","zhang-jiao-way-of-peace","acquiescing-rejection","burst-asunder","fractal-of-intrusion","fractal-of-refreshment","fractal-of-snow","glimmering-refusal","jianyu-fates-premonition","turbo-charge","aesan-protector","calming-breeze","displace","fairy-whispers","rally-the-peasants","reclaim","veiling-breeze","verdigris-decree"].map((s) => ({ card_slug: s, board: "main", qty: 1 })),
    { card_slug: "lesser-boon-of-agni", board: "pantheon", qty: 1 },
    { card_slug: "greater-boon-of-enki", board: "pantheon", qty: 1 },
    // ⭐ パンテオンでは使わない「サイドボード」にも2枚入れておく。
    //    ⚠️ 空だとゾーンごと隠れるため、5ゾーン（＝非アクティブ表示の警告つき）が見えなくなる
    { card_slug: "dungeon-guide", board: "side", qty: 1 },
    { card_slug: "fast-cure", board: "side", qty: 1 },
  ];

  const MAYBE = ["dungeon-guide","fast-cure"].map((s) => ({ card_slug: s, board: "maybe", qty: 1 }));

  const format = cfg.deck === "pan" ? "PANTHEON" : "STANDARD";
  const rows = (format === "PANTHEON" ? PAN_ROWS : STD_ROWS).concat(MAYBE);

  /* ⭐ 所持枚数の初期値。cfg.own = mix（買い揃え途中）| zero（新規）| full（全部そろった）
     mix は「達成・一部・0枚」が各ゾーンに混ざるよう、行の並び順で決め打ちする（決定的） */
  const OWN = new Map();
  rows.forEach((r, i) => {
    if (r.board === "maybe") return;
    let own;
    if (cfg.own === "zero") own = 0;
    else if (cfg.own === "full") own = r.qty;
    else own = [r.qty, 0, Math.max(0, r.qty - 1), r.qty, Math.floor(r.qty / 2)][i % 5];
    OWN.set(r.card_slug + "|" + r.board, own);
  });
  window.__MOCK_OWN = OWN;

  const DECK = {
    is_owner: true,
    owner: { display_name: "モックユーザー" },
    deck: {
      id: "mock",
      name: format === "PANTHEON" ? "パンテオン・アストラ型" : "ヴァニタス炎獄コントロール",
      format,
      is_public: true,
      description: "モック用のメモ。実装ではありません。",
      thumb_image: "/images/cards/mock.jpg", // 空だと autoAssignThumb() が PATCH を投げるので止める
      champion_slug: null,
      updated_at: "2026-12-04T00:00:00.000Z",
      created_at: "2026-08-14T00:00:00.000Z",
    },
    cards: rows,
  };

  const json = (obj, status) => Promise.resolve(new Response(JSON.stringify(obj), {
    status: status || 200, headers: { "Content-Type": "application/json" },
  }));

  const origFetch = window.fetch;
  window.fetch = function (input, init) {
    const url = String(typeof input === "string" ? input : (input && input.url) || "");
    if (url.includes("/api/")) {
      const path = url.split("?")[0];
      const method = ((init && init.method) || "GET").toUpperCase();
      let body = {};
      try { body = init && init.body ? JSON.parse(init.body) : {}; } catch (e) { /* 無視 */ }
      if (url.includes("/api/me")) return json({ user: { display_name: "モックユーザー", avatar_url: "" } });
      // ⭐ 枚数変更・追加は送った値をそのまま返す（本体の ＋/− を動かすため。永続化はしない）
      const m = path.match(/\/api\/decks\/[^/]+\/cards(?:\/([^/]+))?$/);
      if (m && (method === "PATCH" || method === "POST")) {
        const slug = m[1] ? decodeURIComponent(m[1]) : body.card_slug;
        return json({ ok: true, card: Object.assign({ card_slug: slug, art_image: null }, body) });
      }
      if (/\/api\/decks\/[^/]+$/.test(path) && method === "GET") return json(DECK);
      if (path.endsWith("/api/decks") && method === "GET") return json({ decks: [DECK.deck] });
      return json({ ok: true, deck: DECK.deck, card: null });
    }
    return origFetch.call(window, input, init);
  };

  try { location.hash = "#edit/mock"; } catch (e) { /* about:srcdoc でも動く */ }
})();
