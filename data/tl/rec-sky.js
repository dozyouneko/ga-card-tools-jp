"use strict";
// Re:Collection Sky's Cantatrice（ReC-SKY）日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ1B（31枚）のうち本ファイルは4枚。
window.GA_I18N = window.GA_I18N || { meta: {}, terms: {}, cards: {} };
window.GA_I18N.cards = Object.assign(window.GA_I18N.cards || {}, {

  // Casella's Indomitable Hymn  [ACTION]  WIND  MELODY
  "casellas-indomitable-hymn": {
    name: "カセラの不屈の賛歌",
    effect:
      "あなたがコントロールするアライは、ターン終了時まで**イモータリティ**を得る。*（**イモータリティ**を持つユニットは死亡しない。）*\n\n" +
      "[カセラボーナス] **カセラが歌う**。*（あなたは、あなたのソングデッキにあるソングカード1枚をコピーし、そのコピーを起動してよい。そうしたなら、コピー元のカードが裏向きなら表向きにする。）*",
  },

  // Final Refrain  [UNIQUE/PHANTASIA]  ARCANE
  "final-refrain": {
    name: "終幕のリフレイン",
    effect:
      "**エフィシェンシー** *（このカードの起動コストは**LV**少なくなる。**LV**はあなたのチャンピオンのレベルを指す。）*\n\n" +
      "**登場時：** **エンパワー3**。\n\n" +
      "[カセラボーナス] あなたのチャンピオンから**アリア**カウンターが1個以上取り除かれるたび、あなたがコントロールしていない対象のチャンピオンに1+**X**点のダメージを与える。**X**は、この方法で取り除かれたカウンターの数。",
  },

  // The Cantatrice's Vivace  [ACTION]  EXALTED  MELODY
  "the-cantatrices-vivace": {
    name: "歌姫のヴィヴァーチェ",
    effect:
      "*（エグザルテッド → 他のアドバンスドエレメントが有効である限り、このエレメントもあなたにとって有効になる。）*\n\n" +
      "[カセラボーナス] **カセラが歌う**。そのカードの起動コストを支払うためにあなたのチャンピオンから取り除かれた**アリア**カウンター1個につき、アライを1体選び、それに**バフカウンター**を1個置く。",
  },

  // Volant Song's Call  [ACTION]  WIND  MELODY
  "volant-songs-call": {
    name: "飛翔の歌の呼び声",
    effect:
      "あなたがコントロールする対象のアライを最大1体、そのオーナーの手札に戻す。\n\n" +
      "[カセラボーナス] **カセラが歌う**。*（あなたは、あなたのソングデッキにあるソングカード1枚をコピーし、そのコピーを起動してよい。そうしたなら、コピー元のカードが裏向きなら表向きにする。）*",
  },

});
