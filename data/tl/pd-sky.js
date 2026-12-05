"use strict";
// Pantheon Deck Sky's Cantatrice（PD-SKY）日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ1A（27枚）のうち本ファイルは1枚。
window.GA_I18N = window.GA_I18N || { meta: {}, terms: {}, cards: {} };
window.GA_I18N.cards = Object.assign(window.GA_I18N.cards || {}, {

  // Pious Devotee  [ALLY]  EXALTED
  "pious-devotee": {
    name: "敬虔な信奉者",
    effect:
      "**登場時：** あなたが**ディヴォーテッド**なら、カードを1枚引く。*（プレイヤーは、自分のパンテオンに同じ神またはアスペクトの恩恵を2枚以上持つ限り、**ディヴォーテッド**である。）*",
  },

});
