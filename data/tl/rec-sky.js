"use strict";
// Re:Collection Sky's Cantatrice（ReC-SKY）日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ1B（31枚）のうち本ファイルは4枚・サブバッチ3B（26枚）のうち9枚。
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

  // ===== #154 サブバッチ3B（本ファイルは9枚） =====

  // Breezy Consonance  [ACTION]  WIND  CLERIC/HARMONY
  "breezy-consonance": {
    name: "そよ風の協和音",
    effect:
      "このターン、対象の人間またはレゾネーターのユニットの次の攻撃は+2[パワー]を得る。\n\n" +
      "[クラスボーナス] **ハーモナイズ**——このターンにあなたがメロディカードを起動している場合、そのユニットをウェイクアップする。",
  },

  // Emboldened Cadet  [ALLY]  WIND  WARRIOR
  "emboldened-cadet": {
    name: "勇気づけられた士官候補生",
    effect:
      "「勇気づけられた士官候補生」に**バフカウンター**が1個以上置かれている限り、それは**タウント**と**ヴィガー**を持つ。*（アウェイクの間、**タウント**を持つこのユニットは、相手の攻撃宣言時に、可能なら、あなたがコントロールする他のオブジェクトより先に対象にされなければならない。**ヴィガー**を持つユニットを、あなたのエンドフェイズの開始時にウェイクアップする。）*",
  },

  // Enjoining Melody  [ACTION]  WIND  CLERIC/MELODY
  "enjoining-melody": {
    name: "命ずるメロディ",
    effect:
      "あなたの手札から、リザーブコストが3以下のアライカードを1枚、そのリザーブコストを支払わずに起動してよい。\n\n" +
      "[クラスボーナス] **エンパワー3**。*（このターンにあなたが次に起動するスペルカードは、あなたのチャンピオンが+3レベルを得たものとして起動・解決する。）*",
  },

  // Glittering Penlight  [REGALIA/ITEM]  NORM  CLERIC/ACCESSORY
  "glittering-penlight": {
    name: "きらめくペンライト",
    effect:
      "**アライリンク**\n\n" +
      "あなたがハーモニーまたはメロディのカードを起動するたび、**カスケード**—\n• 1— リンクしているアライはターン終了時まで+1[パワー]を得る。\n• 2— リンクしているアライに**バフカウンター**を1個置く。\n• 3— 「きらめくペンライト」をサクリファイスし、カードを1枚あなたのメモリーに引く。\n*（この能力は**カスケード**するたびに変化する。）*",
  },

  // Gusty Fan  [ALLY]  WIND  WARRIOR/RESONATOR
  "gusty-fan": {
    name: "突風のファン",
    effect:
      "このターンにあなたがハーモニーまたはメロディのカードを起動している限り、「突風のファン」は+2[パワー]を得る。",
  },

  // Sapiential Codex  [REGALIA/ITEM]  NORM  CLERIC/MAGE/BOOK
  "sapiential-codex": {
    name: "叡智の写本",
    effect:
      "[クラスボーナス] **登場時：** **エンパワー1**。\n\n" +
      "**(3)、「叡智の写本」を追放する：** カードを1枚あなたのメモリーに引く。",
  },

  // Stifling Refutation  [ACTION]  WIND  CLERIC/REACTION
  "stifling-refutation": {
    name: "抑圧の反駁",
    effect:
      "最大1体の対象のアライのすべての**登場時**誘発を**ネゲート**する。\n\n" +
      "[クラスボーナス] **フローティングメモリー** *（メモリーコストの支払い中に、このカードを墓地から追放してそのコストの1点分の支払いに充ててよい。）*",
  },

  // Tailwind Vestal  [ALLY]  WIND  CLERIC
  "tailwind-vestal": {
    name: "追い風の巫女",
    effect:
      "[クラスボーナス] **登場時：** **エンパワー3**。*（このターンにあなたが次に起動するスペルカードは、あなたのチャンピオンが+3レベルを得たものとして起動・解決する。この効果は、あなたのチャンピオンのクラスがこのカードのクラスと一致する場合にのみ適用する。）*",
  },

  // Wavelength Projector  [REGALIA/ITEM]  NORM  CLERIC/ACCESSORY
  "wavelength-projector": {
    name: "波長プロジェクター",
    effect:
      "[クラスボーナス] **登場時：** カードを1枚引く。\n\n" +
      "(2)、[レスト]：**エンパワー1**。この能力は、このターンにあなたがハーモニーまたはメロディのカードを起動しているなら、起動コストが(2)少なくなる。",
  },

});
