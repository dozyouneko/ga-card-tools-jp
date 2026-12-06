"use strict";
// .asphodel/cantabile: Opus Spotlights（CBLOS）日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ1B（31枚）のうち本ファイルは4枚。
window.GA_I18N = window.GA_I18N || { meta: {}, terms: {}, cards: {} };
window.GA_I18N.cards = Object.assign(window.GA_I18N.cards || {}, {

  // Aiss Yustera  [UNLOCKABLE/ACTION]  NORM  SONG
  "aiss-yustera": {
    name: "アイス・ユステラ",
    effect:
      "**初演時：** このターンにあなたが次に起動するアライカードは、起動コストが(2)少なくなる。*（各ゲームで「アイス・ユステラ」を初めて起動したとき、この能力を誘発する。）*\n\n" +
      "あなたの**インフルエンス**が7以下なら、アライカードを求めて**スカベンジ7**する。*（プレイヤーの**インフルエンス**は、そのプレイヤーの手札とメモリーにあるカードの総枚数に等しい。）*",
  },

  // Chromatic  [UNLOCKABLE/ACTION]  NORM  SONG
  "chromatic": {
    name: "クロマティック",
    effect:
      "*（あなたのチャンピオンから**アリア**カウンターを2個取り除いて、このカードの**アリア**コストを支払う。）*\n\n" +
      "**初演時：** エグザルテッドでないエレメントそれぞれについて、そのエレメントのアライ最大1体に**バフカウンター**を1個置く。\n\n" +
      "このターン、最大1体の対象のアライに与えられる次の3点のダメージを軽減する。",
  },

  // Let My Thunder Be Heard  [UNLOCKABLE/ACTION]  ARCANE  SONG
  "let-my-thunder-be-heard": {
    name: "我が雷鳴を聞け",
    effect:
      "**初演時：** あなたのメモリーからカードを最大3枚追放する。この方法で追放したカード1枚につき、カードを1枚引く。\n\n" +
      "**フィナーレ**——あなたの**ソングデッキ**に表向きのカードが4枚以上あるなら、ターン終了時まで、あなたがコントロールする各アライは+**X**[パワー]を得る。**X**は、あなたの追放領域にあるアーケインエレメントのカードの数。**X**は最大6である。",
  },

  // Skyward Requiem  [UNLOCKABLE/ACTION]  NORM  SONG
  "skyward-requiem": {
    name: "天翔けるレクイエム",
    effect:
      "*（**アンロッカブル**——このカードはアンロッカブルデッキにしか登録できない。）*\n\n" +
      "**初演時：** **エンパワー2**。\n\n" +
      "あなたのチャンピオンから**アリア**カウンターを3個取り除いてよい。そうしたなら、カードを1枚あなたのメモリーに引く。",
  },

});
