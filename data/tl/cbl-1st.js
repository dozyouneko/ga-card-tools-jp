"use strict";
// .asphodel/cantabile 1st Ed.（CBL 1st）日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ1A（27枚）のうち本ファイルは2枚。
window.GA_I18N = window.GA_I18N || { meta: {}, terms: {}, cards: {} };
window.GA_I18N.cards = Object.assign(window.GA_I18N.cards || {}, {

  // Programmatica Prime  [REGALIA/ITEM]  NEOS
  "programmatica-prime": {
    name: "プログラマティカ・プライム",
    effect:
      "[ベアトリーチェボーナス] あなたは「ネオス・エッセンス」という名前のオブジェクトを1つサクリファイスして、このカードをあなたのマテリアルデッキから起動してよい。\n\n" +
      "[ベアトリーチェボーナス] [レスト]：プログラムカードを求めて**スカベンジ3**する。そのカードを手札に加える代わりに、**コンパイル済み**で追放する。",
  },

  // Singularity Directive  [UNIQUE/PHANTASIA]  NEOS
  "singularity-directive": {
    name: "特異点の指令",
    effect:
      "あなたが起動するプログラムカードは、起動コストが2少なくなる。\n\n" +
      "あなたがコントロールするプログラムのオブジェクトは「リンクしているオブジェクトは+2[パワー]を得る。」を持つ。\n\n" +
      "[ベアトリーチェボーナス] (0)：あなたの手札かメモリーからプログラムカードを1枚**コンパイル済み**で追放する。そうしたなら、カードを1枚引く。",
  },

});
