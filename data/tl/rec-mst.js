"use strict";
// Re:Collection Master Directive（ReC-MST）日本語訳。translations.js の後に読み込む。
// 複数 prefix に収録されるカードは CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY の
// 最初に当たる1ファイルにだけ書く（#154 設計書 §3）。訳語は設計書 §5、書き方は §6（フレーバーは訳さない）。
// #154 サブバッチ1A（27枚）のうち本ファイルは6枚・サブバッチ3B（26枚）のうち17枚。
window.GA_I18N = window.GA_I18N || { meta: {}, terms: {}, cards: {} };
window.GA_I18N.cards = Object.assign(window.GA_I18N.cards || {}, {

  // Director's Terminal  [REGALIA/ITEM]  NORM
  "directors-terminal": {
    name: "指令者の端末",
    effect:
      "**ハインダード** *（このオブジェクトはレスト状態で場に出る。）*\n\n" +
      "[ベアトリーチェボーナス] [レベル2以上] **[レスト]、「指令者の端末」を追放する：** あなたのメモリーからカードを**X**枚あなたの手札に戻す。**X**は、あなたの追放領域にある**コンパイル済み**のカードの数。",
  },

  // Hiemal Droid  [ALLY]  WATER
  "hiemal-droid": {
    name: "冬のドロイド",
    effect:
      "[クラスボーナス] **タウント**\n\n" +
      "**登場時：** あなたの墓地から、プログラムカードか**フローティングメモリー**を持つカードを1枚追放してよい。この方法でプログラムカードを追放したなら、それは**コンパイル済み**になる。この方法で**フローティングメモリー**を持つカードを追放したなら、カードを1枚引く。",
  },

  // Machine Assembler  [REGALIA/ITEM]  NEOS
  "machine-assembler": {
    name: "機械組立装置",
    effect:
      "**(5)、「機械組立装置」を追放する：** オートマトンのアライカードを求めて**スカベンジ10**する。この能力は、あなたの追放領域にある**コンパイル済み**のカード1枚につき、起動コストが(1)少なくなる。",
  },

  // Override Access  [ACTION]  WATER
  "override-access": {
    name: "オーバーライド・アクセス",
    effect:
      "このカードを起動するための追加コストとして、あなたの追放領域から**コンパイル済み**のカードを1枚墓地に置く。\n\n" +
      "1つ選ぶ——\n" +
      "• あなたがコントロールするオートマトンのアライを対象とする、対象のトリガーまたはアクションカードの起動を**ネゲート**する。\n" +
      "• あなたのチャンピオンか、あなたがコントロールするオートマトンのアライが防御しているなら、戦闘フェイズを終了する。",
  },

  // Protocol/RECURSION  [PHANTASIA]  NEOS
  "protocol-recursion": {
    name: "プロトコル／リカージョン",
    effect:
      "**オートマトンアライリンク**\n\n" +
      "リンクしているアライは+1[ライフ]を得る。\n\n" +
      "**登場時：** あなたの手札かメモリーからプログラムカードを1枚**コンパイル済み**で追放してよい。そうしたなら、カードを1枚あなたのメモリーに引く。",
  },

  // Protocol/VIRUS  [PHANTASIA]  NEOS
  "protocol-virus": {
    name: "プロトコル／ウイルス",
    effect:
      "**オートマトンアライリンク**\n\n" +
      "あなたが起動する**コンパイル済み**のプログラムカードを、「プロトコル／ウイルス」のコピーとして場に出してよい。\n\n" +
      "リンクしているアライは+1[パワー]と+1[ライフ]を得る。\n\n" +
      "**(3)、「プロトコル／ウイルス」と、それと同じ名前の他のオブジェクト2つをサクリファイスする：** あなたのデッキから「ウェルギリウス・プライム」という名前のカードを1枚探し、場に出す。その後、あなたのデッキをシャッフルする。この能力は、あなたが「ウェルギリウス・プライム」という名前のアライをコントロールしていない場合にのみ起動できる。",
  },

  // ===== #154 サブバッチ3B（本ファイルは17枚） =====

  // Collateral Overload  [ACTION]  NORM  TAMER/AUTOMATON
  "collateral-overload": {
    name: "巻き添えの過負荷",
    effect:
      "[ベアトリーチェボーナス] このカードのリザーブコストを支払う間、オートマトンのアライを1体サクリファイスして、そのコストのうち3を支払ってよい。\n\n" +
      "対象のユニットに3点のダメージを与える。",
  },

  // Cryonic Quadroid  [ALLY]  WATER  TAMER/DISCORP/AUTOMATON
  "cryonic-quadroid": {
    name: "凍結のクアドロイド",
    effect:
      "**登場時：** あなたのデッキの一番上のカードを見る。それを墓地に置いてよい。",
  },

  // DisCorp Administrator Card  [REGALIA/ITEM]  NORM  TAMER/DISCORP/ACCESSORY
  "discorp-administrator-card": {
    name: "ディスコープ・アドミニストレーターカード",
    effect:
      "**「ディスコープ・アドミニストレーターカード」を追放する：** このターン、あなたが次に起動するディスコープのカード2枚は、起動コストが1少なくなる。",
  },

  // DisCorp Retainer  [ALLY]  NORM  TAMER/DISCORP/AUTOMATON
  "discorp-retainer": {
    name: "ディスコープの従者",
    effect:
      "「ディスコープの従者」が2つ以上のオブジェクトにリンクしている限り、「ディスコープの従者」は「**退場時：** カードを1枚あなたのメモリーに引く。」を持つ。",
  },

  // Hiemal Disruption Droid  [ALLY]  WATER  TAMER/DISCORP/AUTOMATON
  "hiemal-disruption-droid": {
    name: "冬の妨害ドロイド",
    effect:
      "**インターセプト** *（このアライがアウェイクの間にあなたのチャンピオンが攻撃されるたび、対象をこのアライに変更してもよい。）*\n\n" +
      "**フローティングメモリー** *（メモリーコストの支払い中に、このカードを墓地から追放してそのコストの1点分の支払いに充ててよい。）*",
  },

  // Hypothermic Biroid  [ALLY]  EXALTED  TAMER/DISCORP/AUTOMATON
  "hypothermic-biroid": {
    name: "低体温のバイロイド",
    effect:
      "[クラスボーナス] **タウント**\n\n" +
      "**チャンピオンヒット時：** ヒットした対戦相手は、自分の次のリコレクションフェイズの解決中にリコレクトするカードが2枚少なくなる。*（どのカードをリコレクトするかはそのプレイヤーが選ぶ。）*",
  },

  // Machine Replicator  [REGALIA/ITEM]  NEOS  TAMER/DEVICE
  "machine-replicator": {
    name: "機械の複製器",
    effect:
      "[クラスボーナス] (1)、[レスト]：あなたがコントロールする、リザーブコストが1以下の対象のトークンのオートマトン・アライのトークン・コピーを1体**召喚**する。",
  },

  // Modular Armaton  [ALLY]  NORM  TAMER/DISCORP/AUTOMATON
  "modular-armaton": {
    name: "モジュラー・アーマトン",
    effect:
      "「モジュラー・アーマトン」が2つ以上のオブジェクトにリンクしている限り、「モジュラー・アーマトン」は**クリーヴ**を持つ。*（**クリーヴ**を持つユニットは、選んだ対戦相手がコントロールするすべてのオブジェクトを攻撃し、その攻撃は**インターセプト**されない。）*",
  },

  // Protocol/AGGRESSION  [PHANTASIA]  NORM  TAMER/PROGRAM
  "protocol-aggression": {
    name: "プロトコル／アグレッション",
    effect:
      "**オートマトンアライリンク**\n\n" +
      "リンクしているアライは+1[パワー]を得る。\n\n" +
      "**登場時：** このターン、リンクしているアライの次の攻撃は+2[パワー]を得る。",
  },

  // Protocol/CLOUD  [PHANTASIA]  WATER  TAMER/PROGRAM
  "protocol-cloud": {
    name: "プロトコル／クラウド",
    effect:
      "**オートマトンアライリンク**\n\n" +
      "リンクしているアライは「**死亡時：** **リカバー3**。」を持つ。\n\n" +
      "[クラスボーナス] **フローティングメモリー** *（メモリーコストの支払い中に、このカードを墓地から追放してそのコストの1点分の支払いに充ててよい。）*",
  },

  // Protocol/DUPLICATION  [PHANTASIA]  NEOS  TAMER/PROGRAM
  "protocol-duplication": {
    name: "プロトコル／デュプリケーション",
    effect:
      "**オートマトンアライリンク**\n\n" +
      "**登場時：** リンクしているアライのトークン・コピーを1体**召喚**する。",
  },

  // Protocol/FIREWALL  [PHANTASIA]  NORM  TAMER/PROGRAM
  "protocol-firewall": {
    name: "プロトコル／ファイアウォール",
    effect:
      "**オートマトンアライリンク**\n\n" +
      "**リンクシールド** *（リンクしたオブジェクトが破壊される場合、代わりにそのオブジェクトからすべての一時的なダメージを取り除き、このオブジェクトを破壊する。）*\n\n" +
      "[ベアトリーチェボーナス] **「プロトコル／ファイアウォール」をサクリファイスする：** リンクしているオブジェクトはターン終了時まで**スペルシュラウド**を得る。",
  },

  // Protocol/PROTECTION  [PHANTASIA]  WATER  TAMER/PROGRAM
  "protocol-protection": {
    name: "プロトコル／プロテクション",
    effect:
      "**オートマトンアライリンク**\n\n" +
      "リンクしているアライは+1[ライフ]を得る。\n\n" +
      "リンクしているアライにダメージが与えられる場合、そのダメージのうち2点を軽減する。この置換効果は各ターンに1回のみ適用する。",
  },

  // Protocol/REFACTOR  [PHANTASIA]  NORM  TAMER/PROGRAM
  "protocol-refactor": {
    name: "プロトコル／リファクター",
    effect:
      "**オートマトンアライリンク**\n\n" +
      "リンクしているアライは「**死亡時：** サーヴィター・トークンを2体**召喚**する。」を持つ。",
  },

  // Simple Bot  [ALLY]  NORM  TAMER/DISCORP/AUTOMATON
  "simple-bot": {
    name: "単純なボット",
    effect:
      "**登場時：** あなたの**インフルエンス**が7以下なら、カードを1枚あなたのメモリーに引く。",
  },

  // Surveillance Module  [REGALIA/ITEM]  NORM  TAMER/AUTOMATON/ACCESSORY
  "surveillance-module": {
    name: "監視のモジュール",
    effect:
      "あなたがコントロールするオートマトンのアライは**トゥルーサイト**を持つ。*（それらは**ステルス**を持つオブジェクトを攻撃できる。）*\n\n" +
      "**(2)、「監視のモジュール」を追放する：** パワーセル・トークンを1体レスト状態で**召喚**する。",
  },

  // Virgilian Prime  [UNIQUE/PHANTASIA/ALLY]  NEOS  WARRIOR/DISCORP/AUTOMATON
  "virgilian-prime": {
    name: "ウェルギリウス・プライム",
    effect:
      "**タウント**、**ヴィガー**\n\n" +
      "**登場時：** **オートマトンアライリンク**を持つプログラムのファンタジアを好きな数、「ウェルギリウス・プライム」にリンクさせる。その後、あなたの手札・メモリー・墓地から、**オートマトンアライリンク**を持つプログラムのファンタジアカードを好きな数、「ウェルギリウス・プライム」にリンクした状態で場に出す。\n\n" +
      "**(2)、「ウェルギリウス・プライム」にリンクしているプログラムを1つサクリファイスする：** スペルとして、対象のユニットに5点のダメージを与える。",
  },

});
