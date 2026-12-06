"use strict";
// Pantheon Deck Sky's Cantatrice（PD-SKY）日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ1A（27枚）のうち本ファイルは1枚・サブバッチ1B（31枚）のうち3枚。
window.GA_I18N = window.GA_I18N || { meta: {}, terms: {}, cards: {} };
window.GA_I18N.cards = Object.assign(window.GA_I18N.cards || {}, {

  // Pious Devotee  [ALLY]  EXALTED
  "pious-devotee": {
    name: "敬虔な信奉者",
    effect:
      "**登場時：** あなたが**ディヴォーテッド**なら、カードを1枚引く。*（プレイヤーは、自分のパンテオンに同じ神またはアスペクトの恩恵を2枚以上持つ限り、**ディヴォーテッド**である。）*",
  },

  // ===== #154 サブバッチ1B（本ファイルは3枚） =====

  // Angelic Barrette  [REGALIA/ITEM]  NORM
  "angelic-barrette": {
    name: "天使のバレッタ",
    effect:
      "[カセラボーナス] **「天使のバレッタ」を追放する：** 各対戦相手はカードを1枚自分のメモリーに引く。その後、2人以上の対戦相手がこの方法でカードを引いたなら、**カセラが歌う**。",
  },

  // Opening Refrain  [ACTION]  NORM  MELODY
  "opening-refrain": {
    name: "開幕のリフレイン",
    effect:
      "カードを1枚あなたのメモリーに引く。\n\n" +
      "[カセラボーナス] **カセラが歌う**。*（あなたは、あなたのソングデッキにあるソングカード1枚をコピーし、そのコピーを起動してよい。そうしたなら、コピーしたカードが裏向きなら表向きにする。）*",
  },

  // Voxilis Progression  [ACTION]  ARCANE  MELODY
  "voxilis-progression": {
    name: "ヴォクシリス・プログレッション",
    effect:
      "[カセラボーナス] **カセラが歌う**。*（あなたは、あなたのソングデッキにあるソングカード1枚をコピーし、そのコピーを起動してよい。そうしたなら、コピーしたカードが裏向きなら表向きにする。）*\n\n" +
      "[クラスボーナス] **(2)、このカードを手札から追放する：** **エンパワー1**を行い、カードを1枚あなたのメモリーに引く。",
  },

});
