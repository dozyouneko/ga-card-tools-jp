"use strict";
// .asphodel/cantabile 1st Ed.（CBL 1st）日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ1A（27枚）のうち本ファイルは2枚・サブバッチ1B（31枚）のうち2枚・サブバッチ3A（31枚）のうち6枚。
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

  // ===== #154 サブバッチ1B（本ファイルは2枚） =====

  // Electra, Stormlight Beacon  [REGALIA/ITEM]  ARCANE
  "electra-stormlight-beacon": {
    name: "エレクトラ、嵐光の灯台",
    effect:
      "[カセラボーナス] あなたのターンでなく、かつこのターンにあなたがコントロールしていたアライが死亡している限り、あなたは(3)を支払って、このカードをあなたのマテリアルデッキからファストスピードで起動してよい。\n\n" +
      "[カセラボーナス] **「エレクトラ、嵐光の灯台」を追放する：** 1つ選ぶ——\n" +
      "• カードを1枚あなたのメモリーに引く。\n" +
      "• **カセラが歌う**。",
  },

  // Voxilis Finale Ultimo  [ACTION]  ARCANE  ULTIMATE/MELODY
  "voxilis-finale-ultimo": {
    name: "ヴォクシリス・フィナーレ・ウルティモ",
    effect:
      "[カセラボーナス] このカードは、あなたの**ソングデッキ**にある表向きのカード1枚につき、起動コストが2少なくなる。\n\n" +
      "[カセラボーナス] あなたの追放領域にあるアーケインエレメントのカード1枚につき、あなたのチャンピオンに**アリア**カウンターを4個置く。その後、**カセラが歌う**を4回行う。",
  },

  // ===== #154 サブバッチ3A（本ファイルは6枚） =====

  // Arclight Onslaught  [ATTACK]  ARCANE  WARRIOR/SWORD
  "arclight-onslaught": {
    name: "閃光の猛攻",
    effect:
      "[ロレインボーナス] このカードは、あなたのチャンピオンに置かれている**スタティックカウンター**2個につき、起動コストが1少なくなる。\n\n" +
      "[ロレインボーナス] **ヒット時：** このターン、次の4回、あなたがコントロールするオブジェクトから**スタティックカウンター**を取り除くたび、あなたのメモリーからカードを1枚あなたの手札に戻してよい。",
  },

  // Avatar of Harmonia  [UNIQUE/PHANTASIA/ALLY]  EXALTED  CLERIC/AVATAR/MELODY
  "avatar-of-harmonia": {
    name: "ハルモニアの化身",
    effect:
      "あなたがハーモニーまたはメロディのカードを起動するたび、あなたがコントロールする各アライに**バフカウンター**を1個置く。\n\n" +
      "**登場時：** このターン、あなたが次に起動するハーモニーまたはメロディのカード3枚は、起動コストが2少なくなる。ターン終了時まで、あなたはハーモニーまたはメロディのカードをあなたのメモリーから起動してよい。",
  },

  // Chains of Absolution  [ACTION]  EXALTED  CLERIC/REACTION
  "chains-of-absolution": {
    name: "贖いの鎖",
    effect:
      "[クラスボーナス] このカードは起動コストが2少なくなる。\n\n" +
      "対象の非アタックカードの起動を**ネゲート**する。\n\n" +
      "[クラスボーナス] [レベル7以上] この方法で起動を**ネゲート**したカードを追放する。そのカードが追放されている限り、そのオーナーが起動する、追放されたカードと同じ名前のカードは、起動コストが(4)多くなる。",
  },

  // Debrided Emanation  [UNIQUE/PHANTASIA]  EXIA  MAGE/AENEAN
  "debrided-emanation": {
    name: "削ぎ落とされた放射",
    effect:
      "**チャンピオンリンク**\n\n" +
      "[レベル9以上] このカードは起動コストが3少なくなる。\n\n" +
      "[クラスボーナス] あなたのチャンピオンがダメージを受けるたび、リンクしているチャンピオンに**X**点の軽減不能ダメージを与える。**X**はその量。**X**は最大4である。",
  },

  // Master Cerebral Equalizer  [REGALIA/ITEM]  NORM  CLERIC/ARTIFACT
  "master-cerebral-equalizer": {
    name: "マスター・セレブラル・イコライザー",
    effect:
      "**ディヴァインレリック** *（このキーワードを持つカードは、あなたのマテリアルデッキに1枚しか入れられない。）*\n\n" +
      "**「マスター・セレブラル・イコライザー」を追放する：** 各プレイヤーは、自分の手札とメモリーを合わせたカードのうち、7枚を除くすべてを選び、それらを好きな順番で自分のデッキの一番下に置く。",
  },

  // Statius, Absolving Keeper  [UNIQUE/ALLY]  EXALTED  ASSASSIN/MAGE
  "statius-absolving-keeper": {
    name: "スタティウス、贖いの番人",
    effect:
      "**エグザルテッド・レゾナンス**、**ファスト・アクティベーション**、**キンドル2**\n\n" +
      "[レベル3以上] **スペルシュラウド**\n\n" +
      "カードは対戦相手の追放領域から離れられない。",
  },

});
