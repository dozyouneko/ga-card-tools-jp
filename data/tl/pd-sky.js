"use strict";
// Pantheon Deck Sky's Cantatrice（PD-SKY）日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ1A（27枚）のうち本ファイルは1枚・サブバッチ1B（31枚）のうち3枚・サブバッチ3A（31枚）のうち7枚。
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
      "[カセラボーナス] **カセラが歌う**。*（あなたは、あなたのソングデッキにあるソングカード1枚をコピーし、そのコピーを起動してよい。そうしたなら、コピー元のカードが裏向きなら表向きにする。）*",
  },

  // Voxilis Progression  [ACTION]  ARCANE  MELODY
  "voxilis-progression": {
    name: "ヴォクシリス・プログレッション",
    effect:
      "[カセラボーナス] **カセラが歌う**。*（あなたは、あなたのソングデッキにあるソングカード1枚をコピーし、そのコピーを起動してよい。そうしたなら、コピー元のカードが裏向きなら表向きにする。）*\n\n" +
      "[クラスボーナス] **(2)、このカードを手札から追放する：** **エンパワー1**を行い、カードを1枚あなたのメモリーに引く。",
  },

  // ===== #154 サブバッチ3A（本ファイルは7枚） =====

  // Dielectric Prelate  [ALLY]  ARCANE  CLERIC
  "dielectric-prelate": {
    name: "誘電の高僧",
    effect:
      "**インターセプト** *（このアライがアウェイクの間にあなたのチャンピオンが攻撃されるたび、対象をこのアライに変更してもよい。）*\n\n" +
      "[クラスボーナス] **死亡時：** 対戦相手がコントロールする各アライに**X**点のダメージを与える。**X**は、あなたの追放領域にあるアーケインエレメントのカードの枚数。**X**は最大4である。",
  },

  // Electrostatic Discharge  [ACTION]  ARCANE  CLERIC/REACTION
  "electrostatic-discharge": {
    name: "静電放電",
    effect:
      "[クラスボーナス] このカードは起動コストが2少なくなる。\n\n" +
      "リザーブコストが**X**以下の、対象のカードの起動を**ネゲート**する。**X**は、あなたの追放領域にあるアーケインエレメントのカードの枚数。\n\n" +
      "「静電放電」が**エンパワー**されていた場合、あなたがコントロールしていない各チャンピオンに**X**点のダメージを与える。",
  },

  // Greater Boon of Virelai  [GREATER BOON]  NORM  CLERIC
  "greater-boon-of-virelai": {
    name: "ヴィレライの大いなる恩恵",
    effect:
      "**レベルロック1**\n\n" +
      "あなたが各ターンに2枚目のハーモニーまたはメロディのカードを起動するたび、すべてのモードが選ばれて以降まだ選ばれていないものを1つ選ぶ——\n• スペルとして、対象のユニットに3点のダメージを与える。\n• 対象のプレイヤーは**リカバー3**する。\n• 対象のアライに**バフカウンター**を1個置く。",
  },

  // Raziel's Storm  [ACTION]  ARCANE  CLERIC
  "raziels-storm": {
    name: "ラジエルの嵐",
    effect:
      "あなたがこのカードを手札から起動するたび、あなたの対戦相手1人につき1回、その起動をコピーする。それらのコピーされた起動それぞれについて、新しい対象をランダムに選ぶ。\n\n" +
      "あなたがコントロールしていない対象のチャンピオンに5点のダメージを与える。",
  },

  // Sonic Boom, Thunder's Echo  [REGALIA/ITEM]  ARCANE  CLERIC/ACCESSORY
  "sonic-boom-thunders-echo": {
    name: "ソニックブーム、雷鳴の残響",
    effect:
      "[カセラボーナス] **(3)、「ソニックブーム、雷鳴の残響」を追放する：** 対象の対戦相手は、自分のメモリーからランダムにカードを1枚追放する。**エンパワーX**する。**X**は、この方法で追放されたカードのリザーブコスト。**X**は最大4である。",
  },

  // Sound Barrier  [ACTION]  EXALTED  CLERIC/MELODY
  "sound-barrier": {
    name: "音の障壁",
    effect:
      "[クラスボーナス] このカードは起動コストが2少なくなる。\n\n" +
      "**インターディクション** *（このカードの起動がエフェクトスタックにある限り、プレイヤーはオポチュニティを持てない。）*\n\n" +
      "このターン、対象のチャンピオンに与えられるダメージをすべて軽減する。あなたがそのチャンピオンをコントロールしていないなら、あなたは「観衆の支持」ステータスを得る。",
  },

  // Surging Allegro  [ACTION]  ARCANE  CLERIC/HARMONY
  "surging-allegro": {
    name: "高まるアレグロ",
    effect:
      "**エンパワー3**。その後、「高まるアレグロ」を追放する。\n\n" +
      "**ハーモナイズ**——このターンにあなたがメロディカードを起動している場合、もう一度**エンパワー3**する。",
  },

});
