"use strict";
// Pantheon Deck Hemomancer（PD-HMO） 日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ3A（31枚）のうち本ファイルは4枚。
window.GA_I18N = window.GA_I18N || { meta: {}, terms: {}, cards: {} };
window.GA_I18N.cards = Object.assign(window.GA_I18N.cards || {}, {

  // ===== #154 サブバッチ3A（本ファイルは4枚） =====

  // Azrael's Sacrifice  [ACTION]  EXIA  MAGE
  "azraels-sacrifice": {
    name: "アズラエルの犠牲",
    effect:
      "対戦相手は、このカードのリザーブコストの支払いを手伝ってよい。\n\n" +
      "任意の人数の対象のプレイヤーは、それぞれアライを1体サクリファイスする。",
  },

  // Elysian Role Model  [ALLY]  NORM  MAGE/ELYSIAN
  "elysian-role-model": {
    name: "エリュシオンの模範生",
    effect:
      "**エリュシオンオーラ**、**ステルス**\n\n" +
      "[ダンテボーナス] **登場時：** **インフルエンス**が7以下の各プレイヤーは、カードを1枚自分のメモリーに引く。その後、あなたは「観衆の支持」ステータスを得る。",
  },

  // Greater Boon of Elysian Blood  [GREATER BOON]  NORM  MAGE
  "greater-boon-of-elysian-blood": {
    name: "エリュシオンの血の大いなる恩恵",
    effect:
      "**クラスロック**\n\n" +
      "この恩恵を得る際、エリュシオンの被験体・トークンを1体**召喚**する。\n\n" +
      "あなたがコントロールするエリュシオンのアライが死亡するたび、スペルとして、あなたがコントロールしていない対象のチャンピオンに1+**X**点のダメージを与える。**X**は、このゲーム中に「エリュシオンの血の大いなる恩恵」がダメージを与えた回数。**X**は最大4である。",
  },

  // Safeguard Templar  [ALLY]  NORM  WARRIOR
  "safeguard-templar": {
    name: "守護のテンプラー",
    effect:
      "すべてのパンテオンにある恩恵が合わせて4枚以上ある限り、「守護のテンプラー」は+2[パワー]を得る。\n\n" +
      "**「守護のテンプラー」をサクリファイスする：** このターン、対象のユニットに与えられる次の**X**点の非戦闘ダメージを軽減する。**X**は、すべてのパンテオンにある恩恵の数。",
  },

});
