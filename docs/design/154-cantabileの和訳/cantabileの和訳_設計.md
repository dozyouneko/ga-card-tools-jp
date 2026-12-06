# #154 cantabile の和訳 設計書

**呼び名「cantabile の和訳」**／issue #154（`enhancement` / `着手可` / `大規模`）／起票案 `起票案_2026-12-03_cantabileの和訳.md`（同フォルダ）

## 改版履歴

| 日付 | 版 | 内容 |
|---|---|---|
| 2026-12-06 | **1.11** | **バッチ3全体（3A 3d8910dd・3B 817fc3b0・3B′ 04a0e594）の再判定合格を受けた設計確認**（§13-7）。⭐ **公開前に直す点は無い**＝**全256枚の和訳が実装済み**（未訳 0・`和訳あり2791`）。⭐ **設計担当の独立確認**: `origin/main..HEAD` の配信物は **77ファイル**（カード61＝付録Aの 3A・3B の57 slug ＋ 追加4〈`crowds-favor` `delicious-pastry`（3A）・`powercell` `servitor`（3B）〉＝§8-1 の 3A・3B の行の和と一致・欠け0／セット6／data 10）・作業ツリー（＝HEAD）で `validate` exit 0・`2796件（訳 2796 / 基準 2796）`・`161種`・`2791 ページ / 2813 節`・🚫 は origin・HEAD とも **262**・スナップショット 2,791枚の未訳 **0**。§13-5-b の後続該当（`wavelength-projector` `breezy-consonance` `emboldened-cadet` `avatar-of-harmonia` `virgilian-prime` `statius-absolving-keeper`）を `tl-effects.json` で確認。⭐ **Q1〜Q4・`sound-barrier`・参考1/2 はそのまま**（§13-7 で確定。`sound-barrier` の「起動コストが2少なくなる」は括弧なしの英文 `costs 2 less` の既訳 93 対 0 の形）。⭐ **push 時の注意（12-10 までなら §7-4 不要・判別子・`data/tl/pd-hmo.js` は新規＝404→200 で到達確定）**と、**#154 を完了させるための残り・派生候補の推奨**を §13-7 に書いた。§12 に推奨列を足した |
| 2026-12-06 | **1.10** | **バッチ3（3A 3d8910dd・3B 817fc3b0）のレビュー不合格（M1-1〜M1-3・軽微・差し戻し1往復目）と確認事項 C1 に回答**（§13-6）。⭐ **C1: `master-cerebral-equalizer` を直す**——1.8 の §6-5 が指示した「手札とメモリーを合わせて7枚になるまでカードを**選び**」は、選んでも枚数が減らないので「7枚選ぶ」（英語 `all but seven` の逆）と読める＝**設計担当の書き誤り**。`all but N` の既訳の型（5件すべて「N を除く(いて)すべて」）を当て「手札とメモリーを合わせた**カードのうち、7枚を除くすべてを選び**」にする（D22）。前例 `aenean-repudiation`（公開済み・`prd.js`）は動詞が「捨てる」で曖昧さが無いので**揃えない**。§6-5 の例外行を動詞で2つに分けた。⭐ **M1-1〜M1-3 は指摘どおり**（トークンコピー／オートマトンのアライ／非トークンの）。§6-5 の表に3行追加。⭐ **全256枚を全数検索して同型の取り残しは上の4枚だけ**（`enthusiastic-concertgoers` の「トークンでない」は `isn't a token`＝述語で別の型）。範囲外の少数派は直さない（D23）。⭐ 修正は**追補 3B′ の1コミット・4エントリ6箇所**（§9-8）。**変わるファイルは8件**を `817fc3b0` の隔離ツリーで実測（V30〜V33）。ユーザー確認不要（D15） |
| 2026-12-06 | 1.9 | **バッチ2全体（2A d76646dc・2A′ a063634e・2B d823571e・2B′ 607ca792・2C 86441e18・2D 8c99bdbb・2D′ 42d1a5f9）の再判定合格を受けた設計確認**（§13-5）。⭐ **公開前に直す点は無い**。⭐ **設計担当の独立確認**: `origin/main..HEAD` の配信物は **158ファイル**（カード147＝バッチ2の141 slug ＋ 追加6〈`beatrice-master-directive` `powercell` `protocol-refactor`（2A）・`delicious-pastry`（2B/2C）・`statius-absolving-keeper`（2B′）・`beatrice-program-architect`（2D′・公開済み1Aの文面修正）〉＝**集合が §8-1・§9 の各行の和と一致**／セット5／data 6）・作業ツリー（＝HEAD）で `validate` exit 0・`en effect baseline in sync — 2739件`・`2791 ページ / 2813 節`・🚫 は origin・HEAD とも **262**。§6-5 の表の後続該当（起動コスト軽減・`wake up`・`can't wake up`・タウント・`and/or`）が 2B〜2D で守られていることを `tl-effects.json` で確認。Q1〜Q8・参考2〜4 は §13-4 のとおり（変更なし）。⭐ **push 時の注意（12-10 までなら §7-4 不要・判別子）と、バッチ3 への段取り**を §13-5 に書いた。U9 は ✅（リードの回答＝推奨どおり・2B′ で実装済み）。§5-4 の `Pocket Incinerator` の注記「3B」を「2D」に訂正（§13-4 の積み残し） |
| 2026-12-06 | 1.8 | **2A′〜2D のレビュー不合格（M1-1・軽微・差し戻し1往復目）の確認事項2つに回答**（§13-4）。⭐ **`and/or` の訳し方を §6-5 の表に明記**（3A・3B が従う）: 2つの名詞・領域をつなぐ `X and/or Y` は「**XまたはY**」（訳済み全カードの `and/or` 45箇所のうち **37**。「両方またはいずれか」4・「および／または」2 は少数）。例外は2つだけ——**`all but N cards from … hand and/or memory`（合算して数える）は「手札とメモリーを合わせて」**（`aenean-repudiation`）、**3つ以上の列挙 `A, B, and/or C` は「A・B・Cから」**（`seraphic-legions-descent`）。⭐ **全数を数えた**: 「両方またはいずれか」は `data/tl/` 全体で **4箇所＝すべて cbl.js**（1A `beatrice-program-architect`・2B `veltech-salesperson` `contrapasso-sequence`・2D `stoke-the-flames`）、「および／または」は **2箇所**（2C `ignitive-synthwright`・PRD `zena-echo-weaver`）。**ほかの取り残しは無い**。⭐ **確認事項1＝`beatrice-program-architect`（公開済み）も同じ修正コミットで直す**（D20）／**確認事項2＝`ignitive-synthwright` も「または」に揃える**（D19。`Harmony` と `Melody` の対の既訳は「ハーモニーまたはメロディ」**22** 対「および／または」1）／`zena-echo-weaver`（PRD・本件の範囲外）は**直さない**（D21・§12）。⭐ 修正は**追補「2D′」の1コミット・5文字列**（§9-7）。**変わるファイルは7件**を `8c99bdbb` の隔離ツリーで実測（V26）。いずれも**既訳の実測で機械的に決まる揃え＝ユーザー確認不要**（D15 と同じ） |
| 2026-12-06 | 1.7 | **2A′（a063634e）・2B（d823571e）の進捗コメントの確認事項 Q1〜Q3 に回答**（§13-3）。⚠️ **新キーワード `Exalted Resonance` が §2-3 の9語から漏れていた**（スナップショット全体で3枚・すべて新規＝`divergent-horizon`（2B）・`salvation-in-ruin`（2D）・`statius-absolving-keeper`（3A））。⭐ **漏れた理由を特定**: 1.0 の抽出は「太字スパンに既訳 `terms` のキーが `\b`＋前方一致で当たるか」で判定したため、**既存キー `exalted`（エレメントの用語）が `Exalted Resonance` の先頭に当たり、既知として落ちた**（K10 `active memory` が既存 `memory` に当たって落ちたのと同じ型）。⭐ **全256枚を「太字スパン全体がキーと一致するか」で洗い直した**（§2-3-a）——**新規の漏れは `Exalted Resonance` の1語だけ**。⏳ **ユーザー確認 U9**: 訳語（推奨「エグザルテッド・レゾナンス」）と terms の11語目に足すか（推奨: 足す）。⭐ **足す場合は追補「2B′」（terms 1行だけ・別コミット）**とし、**4ファイル**を隔離ツリーで実測（§9-6）・**2C 40／2D 40／3A 46 は不変**も実測。Q2・Q3（委任範囲の訳）は**そのまま**。2C は U9 を待たずに進めてよい |
| 2026-12-06 | 1.6 | **サブバッチ 2A（d76646dc）のレビュー合格を受けた設計確認**（§13-2）。2A は §5・§6 に適合。⭐ **規則を2つ明文化した**（2B〜3B が従う）: **§6-5「同じ英文・同じ英単語に既訳があれば、その多数派に揃える」**（リマインダー文・定型文は**英文が同じ既訳の多数派**、カード名は**同じ英単語の既訳**。§5-4 の「直結／の」より優先）と、**§5-4 の追記**（一般語のカード名の訳し分け・Birdroid・Essence・Drone）。⭐ **確定した書き方4つ**（§6-5 の表。いずれも既訳の実測で機械的に決まる＝ユーザー確認不要）: 起動コストの軽減は「**起動コストが(N)少なくなる**」（34 対 1）／`Discard this card from your hand:` は「**このカードを手札から捨てる：**」（7 対 0）／タウントのリマインダー（`this ally must be targeted…`）は**主語なしの4件の形**／`wake up`＝**ウェイクアップする**（PRD 8 対 0）・`can't wake up`＝**アウェイクにならない**（7/11）。⭐ **2A の3枚をこれに揃える追補「2A′」を、2B の前に別コミットで行う**（§9-5・D16。**5ファイル**を隔離ツリーで実測・2A′ の後でも 2B の期待値 **57 は不変**を実測）。付録B に B-3 `samename.mjs`・B-4 `samephrase.mjs` を追加 |
| 2026-12-06 | 1.5 | **バッチ2・3 の前倒し（ユーザー決定・issue #154 のリードのコメント 2026-12-06）を反映**。⭐ **バッチ2・3 は 12-11 を待たず、12-05 の固定スナップショット（`2026-12-05T11:31:50.666Z`）のまま 2A から着手**する（§7-3 を全面改訂・D7 を D13 で置き換え）。⭐ **公開が 12-11 以降にずれた場合の push 前の手順**を §7-4 に新設（スナップショットを取り直して生成器5本を回し直す・🚫 の宣言・rebase の衝突は cron 側を取る・期待値は隔離ツリー2本で測り直す）。⭐ **公開の判断**: 各バッチとも「レビュー合格＋設計確認で問題なし」ならリードがユーザーの事前指示に基づき承認・push（§4-2・D14。**設計担当は承認しない**）。⭐ **期待値の裏取り**（§8-4）: いまの HEAD（`3fafbb24`＝`origin/main`・バッチ1公開済み・cron `5c71f453` 取り込み済み）を隔離ツリーに展開し 12-05 のスナップショットで**手順0＝差分0**、続けて 2A〜3B に仮訳を入れて生成器5本を回すと、**6サブバッチすべてで §8-1・§8-2 の値と完全一致**（ファイル数・カードページの集合・和訳あり・`en effect baseline`・`meta.subtypes`・`validate` exit 0）。1.2 の「1B′・Active Memory を足しても 2A 以降は動かない」を実測で確認した |
| 2026-12-06 | 1.4 | **追補 1B′（3a51daf3）の再レビュー合格を受けた設計確認**。§9-4 の V12〜V16 と D10・D11 に適合（§13-1）。⭐ **設計担当の独立確認**: バッチ1の7ファイル（`data/tl/` の cbl・cbl-1st・cblos・cblp・pd-sky・rec-mst・rec-sky）に `コピーした` 0件・コスト句 `：**` 直後に空白なしの箇所 0件／作業ツリー（＝HEAD）で `validate` exit 0。**公開前に直す点は無し**＝`設計確認待ち` のまま（⚠️ **最終承認はユーザー**）。⭐ **push 時の rebase は衝突しない見込み**を実測（origin 側の cron コミット `5c71f453` の7ファイルとバッチ1の変更ファイルの交わり 0・新規大会 72875 のデッキに58 slug は0件＝大会ページの再生成も不要）。バッチ2以降の計画・期待値は不変 |
| 2026-12-06 | 1.3 | **バッチ1（1A 6514d06f・1B 9f7ef706）のレビュー合格を受けた設計確認**。U1〜U8 との適合を確認した（§13）。⭐ **レビューの参考2を「バッチ1の公開前に直す」と判断**: 「カセラが歌う」のリマインダー文の `the copied card` を「**コピーした**カード」と訳した5枚を、terms の desc と同じ「**コピー元の**カード」に揃える（§5-1-b に規則を追加）。⚠️ 理由: 表向きになるのは**ソングデッキに残る元のカード**で、表向きの枚数がフィナーレ・パワー修整など**少なくとも9枚の効果の条件**になる＝「コピーして作ったカード」と読まれると仕組みを取り違える。⭐ **参考1（コスト句のコロンの後の空白）も同じ追補で直す**（既訳の多数派 827 対 57）。**Q4 は対応不要**（後続サブバッチの V6-b で見続ける）。⭐ **追補「1B′」の期待されるファイル（10件）を隔離ツリーで実測した**（§8-1・§9-4）。⚠️ レビューの「6枚」「後続バッチにも同じ文が出る」は実測で **5枚・後続バッチには0枚**（12-05 のスナップショット） |
| 2026-12-05 | 1.2 | **サブバッチ 1A（6514d06f）の確認事項 Q1〜Q3・逸脱2件に回答**（issue #154 の開発担当の進捗コメント）。⭐ **確定**: ボーナス表記は**半角 `[…]`**（§5-2 の指定・`TRANSLATION.md` の既定・全体の多数派。§6-1「PRD に揃える」は言い回しの話で括弧の字形は含まない＝§6-1 に明記）／`Automaton Ally Link` は **`オートマトンアライリンク`**（§5-4 に追加）／`Servitor`＝**サーヴィター**・`Neos Essence`＝**ネオス・エッセンス**（委任範囲・既訳の型）／一般語のカード名17枚は委任範囲として妥当。⚠️ **§5-3 の「Virgilian＝ウェルギリウスの」は 1.0 の設計担当の書き誤りで、既訳の根拠が無かった**（`Virgilian` はスナップショット全体で `Virgilian Prime` の名前にしか出ない）→ 訂正。⏳ **ユーザー確認待ち2件**: **U7 `Active Memory` を terms の10語目に足すか**（推奨: 足す・1B で）／**U8 `Virgilian Prime` の訳**（推奨: ウェルギリウス・プライム）。⭐ **U7 で足した場合の 1B の期待値を隔離ツリーで実測した**（§8-1: **58ファイル**＝45＋13。後続サブバッチの期待値は不変）。U2 の注記の誤記（「カセラ」は不採用→「カゼッラ」は不採用）を直した |
| 2026-12-05 | 1.1 | **訳語のユーザー確認 U1〜U6 を反映**（issue #154 のリードのコメント）。⭐ **U2: Casella は「カセラ」**（1.0 の既定「カゼッラ」は不採用）→ **terms `casella sings` の中核語は「カセラが歌う」・チャンピオン名は「カセラ、飛翔の歌い手／物憂げなリフレイン／天空の歌姫」・`[カセラボーナス]`・「カセラの◯◯」**。設計書・訳語表のすべての「カゼッラ」を置き換えた。⭐ **中核語が短くなったので §2-4 の衝突を測り直した（既訳の効果文・名前・`data/tl/*.js` 全文とも 0件・`corecheck.mjs` の `jpOnly: []`）**。U1 のほか8語・U3・U6 のほかは既定案のまま／**U4 は案A**（意味のある句は和訳・造語と音楽用語はカタカナ）／**U5 は案A**（「プロトコル／アウェイクン」）。バッチ計画・期待値（§8・§9 の数値）は不変 |
| 2026-12-05 | 1.0 | 初版（設計担当）。#153（4a5f209a）と同じスナップショット（`fetched_at` **2026-12-05T11:31:50.666Z**・2,791枚）で実測。**未訳 256枚**・新キーワード 9語・チャンピオン 10枚を確定し、**256枚を8つのサブバッチに機械的に割り当てた**（付録A）。⭐ **隔離ツリーで「仮訳」を8サブバッチぶん順に入れて生成器5本を回し、各サブバッチで変わるファイルの集合と件数を実測した**（§8）。訳語案はユーザー確認待ち（§5・§11） |

### 実装状況

| 項目 | 状態 |
|---|---|
| §5 訳語（terms 9語・チャンピオン名・固有名詞・語族の規則） | ✅ **ユーザー確認済み**（1.1・§11 の U1〜U6） |
| バッチ1（1A 27枚＋1B 31枚＝58枚・**12-11 より前に公開**） | ✅ **公開済み**（2026-12-06・リードがユーザーの事前指示で承認・push `5c71f453..3fafbb24`・本番到達確認済み）。⚠️ **rebase 後のハッシュ**: 1A **69a7e8be**／1B **3ad68845**／1B′ **124438cf**／設計書1.4 **3fafbb24**（本文中の 6514d06f・9f7ef706・3a51daf3 は rebase 前の値） |
| U7 `Active Memory` を terms に足すか／U8 `Virgilian Prime` の訳 | ✅ **U7＝足す（1B で実装済み）／U8＝ウェルギリウス・プライム**（issue #154 のリードのコメント・1B の実装に反映済み） |
| バッチ2（2A〜2D 141枚・⭐ **1.5: 12-05 の固定スナップショットのまま今から**） | ✅ **公開済み**（2026-12-06・リードがユーザーの事前指示で承認・push `3fafbb24..623485eb`・rebase なし＝本文のハッシュがそのまま有効。2A d76646dc／2A′ a063634e／2B d823571e／2B′ 607ca792／2C 86441e18／2D 8c99bdbb／2D′ 42d1a5f9） |
| U9 `Exalted Resonance` の訳語・terms に足すか（1.7） | ✅ **エグザルテッド・レゾナンス・terms に足す**（リードの回答＝推奨 (a)。追補 2B′ 607ca792 で実装済み） |
| バッチ3（3A・3B 57枚） | ✅ **全体がレビュー合格・設計確認済み**（1.11・§13-7。3A 3d8910dd／3B 817fc3b0／3B′ 04a0e594）。⭐ **公開前に直す点なし** → ⏳ **リードの承認・push 待ち**（D14。12-10 までなら §7-2 のみ・12-11 以降は §7-4） |
| 完了条件: スナップショット全体の未訳 0（`和訳あり2791`） | ✅ **HEAD で達成**（1.11 で設計担当が実測: 2,791枚中 未訳 0）。⏳ **公開（バッチ3の push・本番到達確認）でクローズ**。12-11 以降の確認は #152 の R3 に寄せる（§13-7-c） |
| ⭐ **全バッチ（1〜3・256枚）** | ✅ **実装済み**（バッチ1・2 公開済み／バッチ3 は push 待ち） |

---

## 0. ⚠️ 着手前に必ず読む（開発担当）

| # | 読む場所 | なぜ |
|---|---|---|
| (1) | **§6 訳文の書き方** | ⭐ **`TRANSLATION.md` と既訳 `data/tl/*.js` が食い違ったら、既訳の実績を優先する**（#145 が未解決。`load` は `装填`）。**フレーバーは訳さない**（ユーザー決定） |
| (2) | **§5-1 terms 9語** | ⚠️ **中核語（`jp` の「（」より前）は「訳文側のゲート」兼「ハイライトする文字列」**。訳文に中核語の字面をそのまま書かないとハイライトが出ない（§5-1-c） |
| (3) | **§7 手順** | ⭐ **生成器は5本**（`en-effect-baseline.mjs --sync` を含む）。⭐ **`export GA_SNAPSHOT_MAX_AGE_MIN=0`**（前置きの代入は1コマンドにしか効かない） |
| (4) | **§7-3・§7-4 発売日 12-11 との関係** | ⭐ **1.5: バッチ2・3 も 12-05 のスナップショットのまま回す**（12-11 を待たない）。**着手前に `git fetch` と手順0で整合を確かめる**（§7-3）。⚠️ **公開が 12-11 以降にずれたら push 前に §7-4**（取り直して再生成） |
| (5) | **§8 期待されるファイル** | ⭐ **サブバッチごとに「変わるべきファイル」を実測で確定してある**。違ったら止めて報告する |

---

## 1. 目的と範囲

新弾 **.asphodel/cantabile**（発売 2026-12-11）の**新規カード 256枚**を和訳する（ユーザー決定: メインセットは全カードを訳す）。
未訳カードは **日本語モードの検索に出ない**（メタ索引は訳のある slug だけを載せる）ので、**発売日にチャンピオンと新キーワードのカードが検索できる**ことを第一の目標にする。

### やること

- 256枚の **名前（`name`）と効果（`effect`）** を `data/tl/*.js`（§3 の8ファイル・すべて新設）に書く
- 新キーワード **9語を `data/translations.js` の `terms` に足す**（#153 の決定: 訳語と同時に足す）
- 生成物（`data/tl-*.json`・`data/en-effect-baseline.json`・カード/セットページ・メタ索引・大会ページ）を再生成してコミットする
- **バッチごとに公開する**（ユーザー決定）。発売日より前にバッチ1を出す

### やらないこと

- ⚠️ **フレーバーは訳さない**（ユーザー決定。`flavor:` キーを書かない。英語のフレーバーがそのまま出るのが正）。方針の明記は #145 で行う
- ⚠️ **`TRANSLATION.md` の修正**（#145）・**区切り記号の統一**（#149）・**既存の `terms` の言い換え**はしない
- 再録 129枚は訳さない（slug が同じ＝既訳がそのまま出る）
- 12-11 の `legality` 反転（🚫 使用禁止 の解除）は**和訳バッチでは扱わない**（cron が追従する。§7-3）

---

## 2. 実測（2026-12-05・設計担当）

スナップショット `tmp/api-cache/cards-snapshot.json`（`fetched_at` **2026-12-05T11:31:50.666Z**・**2,791枚**）。
⭐ **この時点の HEAD（4a5f209a）＝ `origin/main` を `git archive` した隔離ツリーで生成器5本を回すと、差分は `data/tournaments/index.json` の `updatedAt` 1行だけ**（＝HEAD の生成物はこのスナップショットから作られている。ドリフト 0）。

### 2-1. 未訳枚数（`isTranslated()` と同じ基準＝`data/tl-names.json` にキーが無い slug）

| 指標 | 値 |
|---|---:|
| スナップショット全体の未訳 | **256枚**（⭐ **すべて新弾 9 prefix のどれかに入る新規カード**。既存 prefix の取りこぼしは **0**） |
| `data/tl-names.json` のキー数 | 2,557（カード 2,535＋裏面等） |
| `build-card-pages.mjs` の完走サマリ | `カード2791ページ(和訳あり2535)` |
| `en effect baseline in sync` | `2540件（訳 2540 / 基準 2540）` |

**prefix 別の未訳**（1枚が複数 prefix に入るので**足しても 256 にならない**＝足すと 317）:

| prefix | 未訳（重複あり） | **主 prefix で1枚1つに割り当てた数**（§3 の優先順） |
|---|---:|---:|
| `CBL` | 172 | **172** |
| `CBL 1st` | 23 | **10** |
| `CBLOS` | 7 | **4** |
| `CBLP` | 19 | **19** |
| `PD-HMO` | 12 | **4** |
| `PD-SKY` | 31 | **11** |
| `CBLEVP` | 0 | 0（再録のみ） |
| `ReC-MST` | 27 | **23** |
| `ReC-SKY` | 26 | **13** |
| **計** | 317 | **256** |

⚠️ **進捗を「317枚中◯枚」と数えない。正は 256**（#73 §1-2 と同じ罠）。

### 2-2. タイプ別とチャンピオン

| タイプ | 枚数 | | タイプ | 枚数 |
|---|---:|---|---|---:|
| ACTION | 78 | | UNIQUE/PHANTASIA | 8 |
| ALLY | 60 | | UNIQUE/ALLY | 8 |
| PHANTASIA | 26 | | ITEM | 8 |
| REGALIA/ITEM | 19 | | GREATER BOON / LESSER BOON | 7 / 7 |
| **CHAMPION** | **10** | | UNLOCKABLE/ACTION | 7 |
| その他（ATTACK 4・UNIQUE/DOMAIN 4・UNIQUE/PHANTASIA/ALLY 3・REGALIA/ALLY 3・DOMAIN・TOKEN/PHANTASIA・PHANTASIA/DOMAIN・TOKEN/ALLY 各1） | 18 | | | |

**チャンピオン 10枚**（すべて主 prefix `CBL`）:

| Lv | slug | 英語名 | クラス / 属性 |
|---:|---|---|---|
| 1 | `beatrice-program-architect` | Beatrice, Program Architect | TAMER / NORM |
| 2 | `beatrice-cybernetic-catalyst` | Beatrice, Cybernetic Catalyst | TAMER / NORM |
| 3 | `beatrice-master-directive` | Beatrice, Master Directive | TAMER / NEOS |
| 1 | `casella-volant-songstress` | Casella, Volant Songstress | CLERIC / NORM |
| 2 | `casella-wistful-refrain` | Casella, Wistful Refrain | CLERIC / NORM |
| 3 | `casella-skys-cantatrice` | Casella, Sky's Cantatrice | CLERIC / ARCANE |
| 0 | `spirit-of-dissonant-fire` | Spirit of Dissonant Fire | SPIRIT / FIRE |
| 0 | `spirit-of-dissonant-water` | Spirit of Dissonant Water | SPIRIT / WATER |
| 0 | `spirit-of-dissonant-wind` | Spirit of Dissonant Wind | SPIRIT / WIND |
| 0 | `spirit-of-trials` | Spirit of Trials | SPIRIT / NORM |

- 新規カードに**裏面（`other_orientations`）を持つものは 0枚**（＝メタ索引の個別取得・`f` の畳み込みは増えない）

### 2-3. 新キーワード — ⭐ **9語**

⚠️ **太字 `**` を除去してから突き合わせた**（CLAUDE.md「環境の注意」。#73 は怠って `buff counter` を新語と誤判定した）:

```js
const clean = s => String(s || "").replace(/\*+/g, " ").replace(/\s+/g, " ").toLowerCase();
```

256枚の英語効果文から太字スパンを全部取り出し、既訳 `terms`（**135キー**）に `\b`＋前方一致で当たらないものを人が読んで判定した。
**「英語に当たるカード数」はスナップショット全体（2,791枚）で数えた**——⭐ **9語とも、当たるのは未訳カードだけ（既訳カードは 0枚）**。

| # | 英語（`terms` のキー） | 英語に当たる枚数 | 根拠になる文面（リマインダー文） |
|---|---|---:|---|
| K1 | `compiled` | **14** | `(You may activate compiled cards from your banishment.)` |
| K2 | `casella sings` | **18** | `(You may copy a Song card from your Song deck and activate that copy. If you do, turn the copied card face up if it's face down.)` |
| K3 | `aria`（aria counter / aria cost） | **9** | `(Remove two aria counters from your champion to pay for this card's aria cost.)`／Casella Lv1 `If you would empower an amount, you may put that many aria counters on Casella instead.` |
| K4 | `on premiere` | **7** | `(Trigger this ability when you activate "CARDNAME" for the first time each game.)` |
| K5 | `finale` | **2** | 能力語 `***Finale —***`（リマインダー文なし。2枚とも `If there are four or more face up cards in your Song deck, …`） |
| K6 | `devoted`（devoted to Faust を含む） | **6** | `(A player is devoted as long as they have two or more boons from the same god or aspect in their pantheon.)`／`(A player is devoted to Faust as long as they have two or more of Faust's boons in their pantheon.)` |
| K7 | `spirit dissonance` | **3** | `(At the beginning of the first main phase of the game, each player puts a card from their hand or memory on the bottom of their deck. Triggers only once per game, even if there are multiple champions with spirit dissonance.)` |
| K8 | `song deck` | **15** | `(It's an unordered private deck consisting of a maximum of four different Song cards.)`／`A deck with this card in it unlocks the Song deck.` |
| K9 | `unlockable` | **2** | `(Unlockable — This card can only be registered in an unlockable deck.)` |
| ⏳ K10 | `active memory`（**1.2 で追加候補・U7**） | **13** | `(While paying for a memory cost, you may sacrifice this object to pay for 1 of that cost.)`／他のオブジェクトに与える形 `… have active memory. (While paying for a memory cost, you may sacrifice an object with active memory …)` |

| ⏳ K11 | `exalted resonance`（**1.7 で追加候補・U9**） | **3** | `(As long as another player has the exalted element enabled, you may play this card ignoring its exalted elemental requirement.)`（`divergent-horizon` `salvation-in-ruin`）／`statius-absolving-keeper` はキーワード行 `**Exalted Resonance**, **Fast Activation**, **Kindle 2**` だけ（リマインダーなし） |

- ⚠️ **K10 は 1.0 の判定で漏れていた**（1A の実装中に開発担当が発見）。⭐ **英語に当たる13枚はすべて未訳（新規）**で、既訳カードは 0枚。**サブバッチの内訳: 1A `cpu-bot`／1B `casellas-poise`／2A 7枚（`ciriatto-turbine-overdroid` `cognoid-cycler` `cognoid-energizer` `cognoid-revitalizer` `hyperram-hydroid` `protocol-memory` `ram-droid`）／2B 3枚（`capacitor-core` `charred-reminder` `neos-essence`）／2D 1枚（`stirred-sentiments`）**。
  ⚠️ **だから K10 を足すと D1 の「terms が後続バッチのページを動かさない」が崩れる**（後続の11ページが足したサブバッチで動く。ただし各ページは自分のサブバッチの集合に既に入っているので、**後続サブバッチの期待値は変わらない**＝§8-1 で実測）

#### 2-3-a. ⭐ 1.7: K10・K11 が漏れた理由と、全256枚の洗い直し

- ⚠️ **漏れた理由（2語とも同じ型）**: 1.0 の判定は「太字スパンに既存キーが `\b`＋**前方一致**で当たれば既知」だった。**既存キーが新キーワードの先頭の語と同じだと、新キーワード全体が既知に見える**——`Exalted Resonance` は既存 `exalted`（エレメント「エグザルテッド」の用語）に、`Active Memory` は既存 `memory` に当たって落ちた（K10 は `memory` が語中なので厳密には前方一致ではなく `\b`＋キーの部分一致）。⚠️ **`matchedTerms()` の英語ゲートと同じ規則で判定したので、ゲートに当たる＝新語ではない、と読み違えた**
- ⭐ **洗い直し（2026-12-06・設計担当）**: 起点（`4a5f209a` の `tl-names.json`）で未訳だった **256枚**の英語効果文から太字スパンを全部取り出し（`**` を除去・カンマで分割）、**スパン全体（末尾の数値・`X` を除く）が既存キー（145）と完全一致しないもの**を全件出して人が読んだ。併せて**リマインダー文 `*(…)*` のうち既訳カードに同じ文面が無いもの**も全件読んだ
  - **既訳カードに同じスパンが無いもの（17種）**: `automaton ally link`（§5-4 で決定済み）・`devoted to faust`（K6 が拾う）・**`exalted resonance`（← 新規の漏れ）**・`beatrice lineage` / `casella lineage`（D4）・`empower 1+` `recovers` `on death: recover 3` `on enter: empower 3`（既存キーの語形・組み合わせ）・`(x)`・コスト句6種（`banish … from your graveyard` `sacrifice cardname and two other objects …` `discard a trial card` 等＝キーワードではない）
  - **リマインダー文で既訳に同じ文面が無いもの**: 中のキーワードはすべて既存キー（distant / influence / immortality / scavenge / marked / taunt / suppress / efficiency / cascade / omnishroud / cleave / ranged / spellshroud / interdiction / true sight）か K1〜K10、または `Exalted Resonance`、または `lesser-boon-of-faust` の公開手順（キーワードなし）
  - ⭐ **結論: §2-3 の9語＋K10 のほかに漏れていたのは `Exalted Resonance` の1語だけ**
- ⭐ **`Champion Link`**（`debrided-emanation` `galvanic-necklace`）は**既訳カードに1枚ある**（新語ではない・terms にも無い既存の状態）＝本件では足さない

⚠️ **「新語に見えて既訳だったもの」**（ここを間違えると #73 の再演）:

| 太字スパン | 正体 |
|---|---|
| `**buff**`（20枚） | `**buff** counter` の一部。`terms["buff counter"]` が既にある |
| `**static**`（4枚） | `terms["static counter"]`（スタティックカウンター）が既にある（PRD で追加） |
| `**training**`（3枚） | `terms["training counter"]`（修練カウンター）が既にある |
| `**On Champion Hit:**`（2枚） | `on hit` に語が挿入された既知の型（訳文に「ヒット時」が出れば訳文ゲートで拾われる） |
| `**Aenean Progression**`（1枚） | PRD の既訳「アエネアン・プログレッション」。⭐ **形容詞なので `terms` には入っていない（#73 §2-2 の決定）＝足さない** |
| `**Beatrice Lineage**` / `**Casella Lineage**` | `terms["lineage"]`（リネージュ）に当たる。⭐ **`dante lineage` のような個別キーは足さない**（#73 の `Dante Lineage` は既存の Tristan/Lorraine 型に揃えたもの。今回は判断材料が無いので増やさない） |
| `x` `d6` `lv` `(2):` `[rest]:` など | 太字のコスト表記・変数。キーワードではない |

### 2-4. 中核語の衝突（⭐ #139 の `マーク` →「テイ**マーク**ラス」の型）

§5-1 の中核語案を、**既訳の効果文 2,540件**（`data/tl-effects.json` の `e`）で `includes` した結果:

| 中核語案 | 既訳の効果文での出現 |
|---|---:|
| `コンパイル済み` / `カセラが歌う` / `アリア` / `初演時` / `フィナーレ` / `ディヴォーテッド` / `スピリット・ディソナンス` / `ソングデッキ` / `アンロッカブル` | **すべて 0件** |
| （参考）`帰依` / `献身` / `カセラ` / `カセ` / `ソング` / `プロトコル` | 0 / 0 / 0 / 0 / 0 / 0 |

- ⭐ **1.1 で測り直した**（U2 で中核語が短い「カセラが歌う」になったため）: `カセラが歌う` / `カセラ` / `カセ` は**既訳の効果文 2,540件で 0件**・`data/tl/*.js`（名前・フレーバーを含む全文）でも **0件**・`data/tl-names.json` の名前にも **0件**。仮訳＋terms の隔離ツリーで `corecheck.mjs` が `casella sings` について **`en: 18, jpOnly: []`**

- ⭐ 既存 `terms` の中核語との包含関係も無い（例: `アンロッカブル` は `アンブロッカブル` の部分列ではない）
- ⚠️ **新しく書く訳文どうしの衝突は、書いてみるまで分からない**（例: カード名に「フィナーレ」を含めると、そのカード名を引用する他カードの訳文で用語が拾われる）→ **V6-b のスクリプトで毎サブバッチ測る**

### 2-5. 命名リスクの高い語族

| 語族 | 枚数 | バッチ1に入る数 | 規則の出所 |
|---|---:|---:|---|
| `Protocol/…`（PROGRAM の PHANTASIA） | **19** | 2 | ⚠️ **前例なし**→ §5-4 U5 |
| DisCorp 等のオートマトン（`…Droid` `…Biroid` `…Hydroid` `…Quadroid` `…Bot` `Cognoid …` `Evil Claw-…` ほか） | **34** | 2 | `…Droid` は #73 §2-7 の確定ルール／`Cognoid` `Evil Claw` は前例なし→ §5-4 |
| 神曲の人名・地名（Charon・Ciacco・Ciriatto・Geryon・Statius・Lucan・Limbus・Cocytean・Calcabrina・Malacoda ほか） | **22** | 3 | 既訳あり: ベアトリーチェ・スタティウス・フォレーゼ・ソルデル・ハルモニア・アズラエル・ラジエル・ラッコ・ヴィレライ（§5-3） |
| `Casella's …` / `Cantatrice` / `Songstress` / `Volant` | 10 | **10** | §5-2 |
| 楽曲語（Scherzo・Refrain・Allegro・Cadenza・Oratorio・Requiem・Vivace・Ballad・Hymn・Prelude・Encore・Finale・Melody） | 18 | 13 | 既訳「共鳴のフーガ」「魅惑のフィナーレ」＝**音楽用語はカタカナ・修飾語は和訳** |
| Boon（Greater / Lesser） | 14 | 0 | #73 §2-8 の確定パターン（**「Xの大いなる恩恵」「Xの小さな恩恵」**） |
| `Spirit of …` | 4 | **4** | 既訳「幸運なる炎の精霊」「静穏なる水の精霊」（§5-2） |
| `VelTech …` / `…Tech` | 7 | 0 | #73 §2-6・§2-7（**人＝「ヴェルテックの◯◯」／製品＝ブランド＋「・」＋カタカナ**） |
| `Aenean …` | 5 | 0 | #73 §2-7（**「アエネアンの◯◯」**） |
| `Elysian …` | 3 | 0 | #73 §2-2（**エリュシオン**） |
| `Essence …` | 4 | 0 | 前例に従う（委任範囲） |
| SONG（UNLOCKABLE の曲名7枚） | 7 | **7** | ⚠️ **前例なし**→ §5-4 U4 |

### 2-6. 新サブタイプ・新タイプを持つカード（#153 で辞書に追記済み）

| 辞書 | 訳語（#153） | 該当カード |
|---|---|---|
| `meta.subtypes.SONG` | ソング | `aiss-yustera` `angel-in-disguise` `chromatic` `let-my-thunder-be-heard` `re-spark` `skyward-requiem` `sweet-pink-parfait`（7枚・すべてバッチ1） |
| `meta.subtypes.PROGRAM` | プログラム | `contrapasso-sequence` `kizuna-ai-virtual-artist` `singularity-directive` と `protocol-*` 19枚（22枚） |
| `meta.subtypes.SIGNATURE` | シグネチャー | `foreses-confession` `sordelles-optimization`（2枚） |
| `meta.types.UNLOCKABLE` | アンロッカブル | SONG の7枚と同じ |

- ⭐ **#153 の訳語はそのまま使う**（「ソングカード」「プログラムカード」＝既訳 `prd-1st.js` に「プログラムカード」の実績あり）。⚠️ **訳文で別の語を使うなら `meta.subtypes` も同じコミットで直す**（`highlightSubtypes()` がカード自身のサブタイプの訳語を本文でハイライトする）——**本設計では変えない**
- ⭐ **訳を入れると `validate` の `meta.subtypes covers all subtypes` が 158種 → 161種になる**（索引に SONG / PROGRAM / SIGNATURE が初めて載る。§8 で実測）

### 2-7. その他の起点の値

| 指標 | 値 |
|---|---|
| 英語フレーバーを持つ新規カード（`card.flavor` と `editions[].flavor` の両方・trim 後） | **102枚**（⭐ **訳さない**＝英語のまま出るのが正） |
| 静的カードページで `🚫 使用禁止` を含む | **262ページ**（新規 231＋既存 31。#153 §7-1 と一致）。⭐ **バッチ1では不変が正**（訳しても `legality` は変わらない） |
| 大会デッキ（`tournaments/*/decks.html`）に新規 256枚のどれかが載っている大会 | **0件**（発売前） |
| `validate` の `card term highlights up to date` | `2791 ページ / 2813 節`（⭐ **未訳ページも節を持つので、訳しても数は動かない**＝§8 で実測） |

---

## 3. ファイル分割と振り分け

**主 prefix ごとに8ファイルを新設**する（#73 §2-5 の流儀。既存 `prd.js` / `prd-1st.js` / `rec-aur.js` / `rdopd.js` に倣う）:

| ファイル | 主 prefix | 枚数 |
|---|---|---:|
| `data/tl/cbl.js` | CBL | 172 |
| `data/tl/cbl-1st.js` | CBL 1st | 10 |
| `data/tl/cblos.js` | CBLOS | 4 |
| `data/tl/cblp.js` | CBLP | 19 |
| `data/tl/pd-hmo.js` | PD-HMO | 4 |
| `data/tl/pd-sky.js` | PD-SKY | 11 |
| `data/tl/rec-mst.js` | ReC-MST | 23 |
| `data/tl/rec-sky.js` | ReC-SKY | 13 |
| **計** | | **256** |

⚠️ **振り分けの優先順（必ず守る）**: 1枚が複数 prefix に入るので、**次の順で最初に当たった1ファイルにだけ書く**＝ `meta.sets` の並び（#153 §3-1）と同じ:

```text
CBL > CBL 1st > CBLOS > CBLP > PD-HMO > PD-SKY > CBLEVP > ReC-MST > ReC-SKY
```

- **同じ slug を2ファイルに書かない**（`data/tl/*.js` はファイル名の昇順で読まれ後勝ち）
- `cblevp.js` は作らない（未訳 0）。`index.html` の編集は不要（`data/tl/` はファイル名昇順で自動的に読まれる）
- ⭐ **各 slug の置き場は付録Aの「置き場」列が正**
- ファイル冒頭のコメントは既存（`dtr-alter.js` / `prd-1st.js`）の形に倣う（セット名・振り分け規則・本設計書への参照）

---

## 4. バッチ計画

### 4-1. 公開単位（バッチ）とサブバッチ

| バッチ（**公開単位**） | サブバッチ | 枚数 | 選び方（⭐ **付録Aが正**。下は再現手順） | いつ |
|---|---|---:|---|---|
| **バッチ1** | **1A** | **27** | `types` に `CHAMPION`（10）**または** 英語効果文に `compiled` / `devoted`（17） | ⭐ **12-11 より前に公開** |
| | **1B** | **31** | 1A 以外で、英語効果文に K2〜K5・K7〜K9（`casella sings` `aria` `on premiere` `finale` `spirit dissonance` `song deck` `unlock`）のどれかを含む | 同上 |
| **バッチ2** | **2A** | **35** | 残りの主 prefix `CBL` のうち **語族1**: `protocol-*`／`subtypes` に `AUTOMATON` を持つ ALLY・REGALIA | ⭐ **1.5: 今から**（12-05 固定のまま・§7-3）。12-10 までに公開できればバッチ1と同条件／ずれたら §7-4 |
| | **2B** | **44** | 残りの `CBL` のうち **語族2**（`aenean-` / `veltech` / `tech` / `essence` / 神曲の人名・地名 23枚）＋ 語族外を slug の辞書順に先頭から 21枚 | |
| | **2C** | **31** | 語族外の続き（辞書順） | |
| | **2D** | **31** | 語族外の残り（辞書順） | |
| **バッチ3** | **3A** | **31** | 主 prefix が `CBL 1st` / `CBLP` / `PD-HMO` / `PD-SKY` の残り（Boon 14枚を含む） | |
| | **3B** | **26** | 主 prefix が `ReC-MST` / `ReC-SKY` の残り（`protocol-*` 8枚を含む） | |
| | | **256** | | |

- ⭐ **バッチ1 は「新キーワードを英語に含むカード」を1枚残らず含む**（9語とも、英語に当たるカードはすべてバッチ1）。
  ⇒ **terms 9語を足して変わるページは、すべてバッチ1のページ**（＝後続バッチは terms を触らない）
- ⭐ **1サブバッチ 44枚以下**（#73 のパイロットで 44枚が1ターンで完走）
- 命名リスクの高い語族は規則を §5-4 で先に決めるので、**サブバッチが分かれても割れない**（⚠️ 割れたら §5 に追記してから進める）

### 4-2. 実装・レビュー・公開の回し方

| 単位 | 開発担当 | レビュー | 公開 |
|---|---|---|---|
| バッチ1 | 1A → 1B を**サブバッチごとに1コミット**（各コミットで `validate` exit 0）。1A の後に進捗コメント、1B の後に実装報告＋`レビュー待ち` | **バッチ1をまとめて1回**（58枚） | 設計担当が承認（→ 継続）＋`push待ち` → **ユーザーが 12-11 より前に push** |
| バッチ2 | 2A → `レビュー待ち`（**語族の規則を先に固めるため単独でレビュー**）／⭐ **1.6: 追補 2A′（別コミット）**→ 2B → 2C → 2D をまとめて `レビュー待ち` | 2A で1回・**2A′〜2D で1回** | ⭐ **1.5**: 2A は**レビュー合格＋設計確認（語族の規則）の後、公開せずに `実装待ち` で 2B へ**。2D のレビュー合格＋設計確認で問題なし → **リードが承認・push**（D14） |
| バッチ3 | 3A → 3B → `レビュー待ち` | 1回 | ⭐ **1.5**: レビュー合格＋設計確認で問題なし → **リードが承認（→ 完了）・push** → クローズ |

- ⭐ **1.5（D14）: 公開の判断はユーザーの事前指示（2026-12-06・issue #154 のリードのコメント）により、各バッチとも「レビュー合格 → 設計確認で問題なし」ならリードが承認・push まで行う**。
  ⚠️ **設計担当は承認しない**（設計確認のコメントで「公開前に直す点の有無」を書き、ラベルは `設計確認待ち` のまま返す。承認コメント・push・ラベルの片付けはリード）。
  ⚠️ **公開が 12-11 以降になるときは、push の前に §7-4 を挟む**（取り直し→再生成のコミットは訳文を変えないが、レビュー担当に §7-4 の判定だけを独立に再現させてから push）

- ⚠️ **`push待ち` の間は次のバッチを始めない**（CLAUDE.md:「push待ち が残っているうちに次の実装をコミットすると、そのバッチだけを公開する手段が無くなる」）。
  ⭐ push の後、**リード（または設計担当）が `実装待ち` を付け直して次のバッチへ**
- ⭐ **進捗コメント**（サブバッチの途中）: コミットハッシュ・訳した枚数・V1〜V3 の値・判断に迷った語（**勝手に決めず確認事項に書く**）
- ⚠️ **差し戻し・確認待ちで止まったら、そのバッチの残りに進まない**（語の割れが後で増える）

### 4-3. 訳文の作成主体（#73 §2-1 と同じ例外）

**設計担当が新キーワード・チャンピオン名・語族の規則を確定し（§5）、訳文そのものは開発担当が書く**。
⚠️ **例外の範囲は「§5・§6 に機械的に従って書ける訳文」に限る**。新しい固有名詞の定訳が無い・既訳と矛盾する・§5 に無い語族が2枚以上に出る、といった**判断が要るものは勝手に決めず issue の確認事項に書く**。
⭐ ただし **1枚にしか出ない語の創作的な訳出（例: 一般語のカード名）は委任範囲**（#73 と同じ）。

---

## 5. 訳語（✅ **1.1 でユーザー確認済み**）

### 5-1. terms に足す 9語

#### 5-1-a. 案

`data/translations.js` の `terms` の末尾（`"root counter"` の後）に、次の9行を足す。**`desc` はリマインダー文と効果文から読み取れることだけを書く**（公式APIに用語定義は無い＝`/keywords` 等は 404）。

| # | キー | `jp`（**中核語**は「（」より前） | `desc`（案） | 確認（✅ 1.1 で確定） |
|---|---|---|---|---|
| K1 | `compiled` | **`コンパイル済み（compiled）`** | 「この状態で追放されたカードは、あなたの追放領域から起動してよい。」 | **U1** |
| K2 | `casella sings` | **`カセラが歌う（Casella sings）`** | 「あなたのソングデッキにあるソングカード1枚をコピーし、そのコピーを起動してよい。そうしたなら、コピー元のカードが裏向きなら表向きにする。」 | **U1・U2** |
| K3 | `aria` | **`アリア（aria counter）`** | 「アリアカウンター。アリアコストを持つカードは、あなたのチャンピオンからこのカウンターを取り除いてそのコストを支払う。」 | U1 |
| K4 | `on premiere` | **`初演時（On Premiere）`** | 「各ゲームで、そのカードを初めて起動したときに誘発する効果。」 | U1 |
| K5 | `finale` | **`フィナーレ（Finale）`** | 「この見出しに続く条件を満たしていれば、その効果を得る。」（⚠️ 定義のリマインダー文は無いので一般化しない） | U1 |
| K6 | `devoted` | **`ディヴォーテッド（devoted）`** | 「パンテオンに同じ神またはアスペクトの恩恵を2枚以上持つ限り、そのプレイヤーはディヴォーテッドである。特定の神を指定するもの（例: ファウストにディヴォーテッド）は、その神の恩恵を2枚以上持つ限り満たす。」 | **U1** |
| K7 | `spirit dissonance` | **`スピリット・ディソナンス（Spirit Dissonance）`** | 「ゲームの最初のメインフェイズの開始時に、各プレイヤーは自分の手札かメモリーからカードを1枚デッキの一番下に置く。このキーワードを持つチャンピオンが複数いても、ゲーム中に一度だけ誘発する。」 | U1 |
| K8 | `song deck` | **`ソングデッキ（Song deck）`** | 「順序を持たない非公開のデッキで、異なるソングカード最大4枚で構成される。これを解放するカードを入れたデッキで使える。」 | U1 |
| K9 | `unlockable` | **`アンロッカブル（Unlockable）`** | 「このカードはアンロッカブルデッキ（ソングデッキなど）にしか登録できない。」 | U1 |
| ⏳ K10 | `active memory` | **`アクティブメモリー（Active Memory）`** | 「メモリーコストを支払う間、このオブジェクトをサクリファイスして、そのコストのうち1を支払ってよい。」 | ⏳ **U7（1.2）**。⭐ 既存 `floating memory`＝`フローティングメモリー（Floating Memory）` と同じ型 |

| ⏳ K11 | `exalted resonance` | **`エグザルテッド・レゾナンス（Exalted Resonance）`**（推奨） | 「他のプレイヤーがエグザルテッドエレメントを有効にしている限り、このカードはエグザルテッドのエレメント条件を無視してプレイしてよい。」 | ⏳ **U9（1.7）**。足すなら `"active memory"` の行の後・**追補 2B′**（§9-6） |

- ⏳ **K10 は U7 で「足す」と決まった場合だけ、サブバッチ 1B で `"unlockable"` の行の後に足す**（1A に遡る作業は無い——`cpu-bot` の訳文は既に `**アクティブメモリー**` と書いてある）。⚠️ **U7 で別の中核語に決まったら、1B で `cpu-bot`（`data/tl/cbl.js`）の訳文もその字面に直す**。「足さない」と決まったら terms は9語のまま・訳文は `**アクティブメモリー**` のまま
- ⭐ 中核語 `アクティブメモリー` の衝突: **既訳の効果文で 0件**（1A 後の `tl-effects.json` で出るのは `cpu-bot` だけ＝英語にキーがあるので `jpOnly` にならない）。既存 `memory`（メモリー）より長いので、ハイライトは長い方が優先される（`floating memory` と同じ）

- ⭐ **キーは英語に `\b`＋前方一致で当たる**ので、`aria` は `aria counters` / `aria cost` の両方に、`devoted` は `devoted to Faust` にも当たる（設計担当が実測: 9語の当たる枚数は §2-3 の表のとおり）
- 登録形式は既存に倣い `日本語（English）`。⚠️ **キーは小文字**
- ⚠️ **既存のキーと重ねない**（`buff counter` 等を書き足さない）。⭐ **足すのは9行だけ**

#### 5-1-b. 訳文での使い方（⭐ **中核語の字面をそのまま書く**）

| 英語 | 訳文の型 |
|---|---|
| `Banish … from your hand and/or memory **compiled**.` | 「…を**コンパイル済み**で追放する。」 |
| `**compiled** cards` / `a **compiled** Program card` | 「**コンパイル済み**のカード」「**コンパイル済み**のプログラムカード」 |
| `**Casella sings**.` / `…, **Casella sings**.` | 「**カセラが歌う**。」「…、**カセラが歌う**。」 |
| ⭐ 1.3: リマインダー `*(You may copy a Song card from your Song deck and activate that copy. If you do, turn the copied card face up if it's face down.)*` | 「*（あなたは、あなたのソングデッキにあるソングカード1枚をコピーし、そのコピーを起動してよい。そうしたなら、**コピー元のカード**が裏向きなら表向きにする。）*」——⚠️ **`the copied card` は「コピー元のカード」と書く**（terms の desc と同じ）。❌「コピーしたカード」は「コピーして作ったカード（＝起動したコピー）」とも読める。表向きになるのは**ソングデッキに残る元のカード**で、`face up … in your Song deck` を数える効果（フィナーレ・`amped-bandmate` ほか）の前提になる |
| `put that many **aria** counters` / `**aria** cost` | 「その数の**アリア**カウンターを置く」「**アリア**コスト」 |
| `**On Premiere:** …` | 「**初演時：** …」（既訳「**登場時：**」と同じ形） |
| `***Finale —*** If …` | 「**フィナーレ**——…」（⭐ **既訳ハーモナイズの多数派 `**ハーモナイズ**——` に揃える**＝§6-3） |
| `If you are **devoted**` / `As long as you are **devoted to Faust**` | 「あなたが**ディヴォーテッド**なら」「あなたが**ファウストにディヴォーテッド**である限り」 |
| `**Spirit Dissonance** *(…)*` | 「**スピリット・ディソナンス** *（…）*」 |
| `your **Song deck**` / `unlocks the Song deck` | 「あなたの**ソングデッキ**」「…は**ソングデッキ**をアンロックする」 |
| `an unlockable Song card` / `*(Unlockable — …)*` | 「**アンロッカブル**のソングカード」「*（**アンロッカブル**——…）*」 |

#### 5-1-c. ⚠️ 中核語は「訳文側のゲート」——ただし英語ゲートとの OR

`matchedTerms()`（`scripts/build-card-pages.mjs` / `shared/js/card-detail.js`）は **「英語に当たったキー」∪「和訳の効果文に中核語が現れたキー」** を採る（#139 §5-3）。設計担当が隔離ツリーで実測した:

| 試したこと（仮訳で） | 本文のハイライト `term-hl">アリア` | 用語解説 `アリア（aria counter）` |
|---|---:|---:|
| `chromatic`（英語に `aria` あり）の訳文に「**アリア**カウンター」「**アリア**コスト」 | **2** | **1** |
| 同じ訳文の「アリア」を「詠唱」に替える | ⚠️ **0**（落ちる） | ⚠️ **1**（**消えない**＝英語ゲートが支配） |
| `aiss-yustera`（英語に `aria` なし）の訳文に「アリア」を入れる | 0 → **1** | 0 → **1**（⚠️ **訳文ゲートだけで採られる**＝誤ハイライトの型） |

- ⭐ **だから「中核語を書き忘れた」は用語解説の有無では見えない**。**本文のハイライトの数で測る**（V6-a）
- ⭐ **逆に「英語に無いのに中核語が訳文に出た」は用語解説が増える**（V6-b のスクリプトで検出）

### 5-2. チャンピオン 10枚の名前（案）

方針は #73 §2-4 の**意訳型**（固有名詞はカタカナ・称号は日本語・読点で区切る）:

| slug | 英語名 | **案** | 根拠 |
|---|---|---|---|
| `beatrice-program-architect` | Beatrice, Program Architect | **ベアトリーチェ、プログラムの設計者** | ⭐ `ベアトリーチェ` は既訳（`prd.js` のフレーバー「ベアトリーチェ博士！」） |
| `beatrice-cybernetic-catalyst` | Beatrice, Cybernetic Catalyst | **ベアトリーチェ、電脳の触媒** | |
| `beatrice-master-directive` | Beatrice, Master Directive | **ベアトリーチェ、至上の指令** | |
| `casella-volant-songstress` | Casella, Volant Songstress | **カセラ、飛翔の歌い手** | ✅ U2（読み） |
| `casella-wistful-refrain` | Casella, Wistful Refrain | **カセラ、物憂げなリフレイン** | |
| `casella-skys-cantatrice` | Casella, Sky's Cantatrice | **カセラ、天空の歌姫** | |
| `spirit-of-dissonant-fire` | Spirit of Dissonant Fire | **不協和なる炎の精霊** | ⭐ 既訳「幸運なる炎の精霊」「静穏なる炎の精霊」の型 |
| `spirit-of-dissonant-water` | Spirit of Dissonant Water | **不協和なる水の精霊** | 同上 |
| `spirit-of-dissonant-wind` | Spirit of Dissonant Wind | **不協和なる風の精霊** | 同上 |
| `spirit-of-trials` | Spirit of Trials | **試練の精霊** | ⭐ `meta.subtypes.TRIAL` が「試練」 |

- ✅ **U2 `Casella` の読み: カセラ**（**ユーザー決定 2026-12-05**。1.0 の既定案「カゼッラ」は不採用）
- ⚠️ **3人の名前は効果文・他カード名（`Casella's …` 10枚・`[Casella Bonus]`）に大量に出る**ので、**バッチ1の前に確定する**
- `[Beatrice Bonus]` / `[Casella Bonus]` / `[Lorraine Bonus]` は **`[ベアトリーチェボーナス]` / `[カセラボーナス]` / `[ロレインボーナス]`**（既訳 `[アリスボーナス]` 等の型・中黒なし・半角角括弧）
  - ✅ **1.2 で確定: 半角のまま**（1A の逸脱報告への回答）。根拠: ①本節の明示 ②`TRANSLATION.md` が「ボーナス表記は**半角角括弧**を既定」と明記（全角は既訳に残っているだけ）③全体の多数派（ボーナス表記は全角を使うのが `prd*.js` `rdo*.js` `amb-alter.js` `rec-aur.js` の一部ファイルだけ）。⚠️ **§6-1 の「PRD に揃える」は言い回し（訳語・文型）の話で、括弧の字形は含まない**。`[レベル2以上]` 等の条件表記も半角。⭐ **表示の処理は括弧の字形を見ていない**（`shared/js` と `build-card-pages.mjs` にボーナス括弧の特別扱いは無い）ので、どちらでも画面は壊れない＝規約上の統一だけの問題

### 5-3. 固有名詞（⭐ 既訳があるものは確認不要）

| 英語 | 訳 | 状態 |
|---|---|---|
| Beatrice / Forese / Sordelle / Statius / Harmonia / Azrael / Raziel / Rakko / Virelai / Elysian / Aenean / VelTech / DisCorp / Virgil | ベアトリーチェ / フォレーゼ / ソルデル / スタティウス / ハルモニア / アズラエル / ラジエル / ラッコ / ヴィレライ / エリュシオン / アエネアン / ヴェルテック / ディスコープ / ウェルギリウス | ✅ **既訳に従う**（`prd.js` / `rdo-ext.js` / `rdop.js` 等。#73 §2-2・§2-6〜2-8）。Virgil は `prd-1st.js`「ウェルギリウス、改変された未来」 |
| ⏳ Virgilian Prime | **案: ウェルギリウス・プライム**（1A の `protocol-virus` で引用済み） | ⏳ **U8（1.2）**。⚠️ **1.1 までの「Virgilian＝ウェルギリウスの」は根拠が無かった**（既訳にも #73 にも無い。`Virgilian` はスナップショット全体で `Virgilian Prime` にしか出ない）。代案: **ウェルギリアン・プライム**（`Aenean`→「アエネアン」と同じ形容詞のカタカナ音写）。⭐ **1B に影響しない**（引用するのは 1A の `protocol-virus` と 3B の本体だけ）。⚠️ **代案に決まったら、3B で `protocol-virus`（`data/tl/rec-mst.js`）の引用も直す** |
| Servitor（トークン）/ Neos Essence（トークン） | **サーヴィター / ネオス・エッセンス** | ✅ **1.2 で確定**（委任範囲。既訳「ネオス・エレメンタル」の型・`v`＝ヴ）。1A の `beatrice-master-directive` / `programmatica-prime` で引用済み＝**2A（`servitor`）・2B（`neos-essence`）の名前はこれに揃える** |
| Kizuna AI | **キズナアイ** | ✅ 確定（U3。実在の VTuber とのコラボ＝公式表記） |
| Faust / Ganieda / Electra / Voxilis | ファウスト / ガニエダ / エレクトラ / ヴォクシリス | ✅ 確定（U3） |
| Charon / Ciacco / Ciriatto / Geryon / Calcabrina / Malacoda / Lucan / Limbus / Cocytean / Cerberus | カロン / チャッコ / チリアット / ゲリュオン / カルカブリーナ / マラコーダ / ルカヌス / リンボ / コキュートスの / ケルベロス | 案（バッチ2・3）。⭐ **『神曲』の慣用（イタリア語・ラテン語読み）に揃える**。変えたいならバッチ2の前に |
| Bianca / Maundy / Lapith / Avarita / Exia / Stratum | ビアンカ / モーンディ / ラピス / アヴァリタ / エクシア / ストラタム | 案（バッチ2）。委任範囲として扱ってよい |

### 5-4. 語族の規則

| 語族 | 規則 | 状態 |
|---|---|---|
| `…Droid` / `…Biroid` / `…Hydroid` / `…Quadroid` / `…Overdroid` | **カタカナ音写**（ドロイド / バイロイド / ハイドロイド / クアドロイド / オーバードロイド）。**名詞修飾は直結・形容詞的修飾は「の」「な」**（例 `ram-droid` → RAMドロイド、`hiemal-droid` → 冬のドロイド） | ✅ #73 §2-7（「Droid の接続形」） |
| `Cognoid Cycler / Energizer / Revitalizer` | **コグノイド・サイクラー / コグノイド・エナジャイザー / コグノイド・リヴァイタライザー**（製品名＝ブランド＋「・」＋カタカナ） | 案（バッチ2）。#73 §2-6 の製品ライン（`Revitalizer X Ultra` → リヴァイタライザー・Xウルトラ）に倣う |
| `Evil Claw-Calcabrina / Malacoda` | **イーヴィルクロウ・カルカブリーナ / イーヴィルクロウ・マラコーダ** | 案（バッチ2）。⭐ 『神曲』の悪鬼の一団 Malebranche（＝悪い爪）の名。意訳したいなら「悪爪のマラコーダ」型 |
| ⚠️ `Protocol/AWAKEN` ほか 19枚 | **U5**: 案A **「プロトコル／アウェイクン」**（カタカナ音写・全角スラッシュ）／案B 「プロトコル／覚醒」（後半を和訳） | ✅ **案A に決定**（1.1） |
| ⚠️ SONG の曲名7枚（Aiss Yustera / Chromatic / Let My Thunder Be Heard / Skyward Requiem / Re:Spark / Sweet Pink Parfait / Angel in Disguise） | **U4**: 案A **「意味のある句は和訳・造語と音楽用語はカタカナ」**（例: アイス・ユステラ／クロマティック／我が雷鳴を聞け／天翔けるレクイエム／リ：スパーク／スウィートピンク・パフェ／変装した天使）／案B **全部カタカナ音写**（レット・マイ・サンダー・ビー・ハード 等） | ✅ **案A に決定**（1.1）。例の訳そのものは委任範囲（方針だけ決めた） |
| 楽曲語（Scherzo・Allegro・Cadenza・Oratorio・Requiem・Refrain・Vivace・Ballad・Hymn・Prelude・Encore・Finale） | **音楽用語はカタカナ・修飾語は和訳**（例 `flaring-cadenza` → 燃え立つカデンツァ、`surging-allegro` → 高まるアレグロ、`scherzo-con-brio` → スケルツォ・コン・ブリオ） | ✅ 既訳「共鳴のフーガ」「魅惑のフィナーレ」 |
| Boon | **「Xの大いなる恩恵」「Xの小さな恩恵」**。⚠️ **ペアは必ず同じ X**（`cinderplanning` / `faust` が Greater・Lesser の2枚ずつ） | ✅ #73 §2-8 |
| `VelTech …`（人）／`…Tech …`（製品） | 人＝「ヴェルテックの◯◯」／製品＝「プラズマテック・ピストル」「フィルムテック・S」 | ✅ #73 §2-6・§2-7 |
| `Aenean …` | 「アエネアンの◯◯」 | ✅ #73 §2-7 |
| `Casella's …` | 「カセラの◯◯」 | U2 に従う |
| `Automaton Ally Link`（新規19枚） | **`**オートマトンアライリンク**`**（中黒なしの連結） | ✅ **1.2 で確定**。既訳の `アライリンク` 21件・`ウォリアーウェポンリンク` `ソードウェポンリンク` `ユニットリンク` の型 |
| ⭐ **1.6** 一般語のカード名（2A の確認事項1） | ⭐ **順に当てる**: ① **同じ英単語を名前に持つ既訳があれば、その訳し方に揃える**（§6-5・付録B の B-3 で引く。§5-4 の「直結／の」より優先）② 無ければ、**意味の取れる複合語は和訳**（水循環ドロイド・毒針の徘徊者・不安定なボット・構築体スライム・創生の監督者）③ **造語で意味が割れるものはカタカナ**（ロケットフレア・ドローン／トーチロック・ドローン）。⚠️ ①の「同じ英単語」は**名前の中で同じ役割**（主名詞どうし・修飾語どうし）のときだけ。役割が違えば②③で訳し、報告に書く（例: 2D の `Pocket Incinerator`（ポケット焼却炉）の Incinerator は主名詞＝「焼却の」に揃えない） | ✅ **1.6 で確定**（委任範囲の判断基準。既訳も和訳とカタカナが混在＝配達ドロイド／ムーンヴェイル・アンドロイド） |
| `…Birdroid` | **バードロイド**（`Trained Birdroid`＝訓練されたバードロイド に揃う） | ✅ 1.6（2A の `gustfront-birdroid`＝突風のバードロイド） |
| `…Drone` | **ドローン**（既訳5枚: 世話係ドローン・炉のドローン・補給ドローン ほか）。修飾語に既訳があればその形（`Incinerator`＝焼却の ← 焼却のフェリンドロイド） | ✅ 1.6（2A の `incinerator-drone`＝焼却のドローン） |
| `Essence …`（Neos Essence 以外） | **エッセンス**（既訳の多数派 4/6: エッセンスのるつぼ・エッセンスの散布・吹雪のエッセンス・グリマーエッセンスのアミュレット。⚠️「精髄」「精気」の2件は Amulet の名前だけ）。機械（オートマトンのアライ）は「〜機」（エッセンス蓄積機／エッセンス収穫機） | ✅ 1.6（2A の確認事項2。2B の `essence-cultivation`・`neos-essence` もエッセンス） |

---

## 6. 訳文の書き方の規則（開発担当）

### 6-1. ⭐ 既訳の実績を `TRANSLATION.md` より優先する（#145 が未解決）

- ⚠️ **`TRANSLATION.md` は実データと食い違う箇所がある**（例: `load` は **`装填`** が正。`ロードする` は 0件）。
  ⭐ **迷ったら `grep` で既訳 `data/tl/*.js` の多数派を数え、それに従う**（#139 バッチ3 で実際に効いた）
- ⭐ **とくに同じ世界観の PRD（`prd.js` / `prd-1st.js` / `prdp.js` / `prdsd.js` / `prddp.js`）の言い回しに揃える**
  - ⚠️ **「言い回し」は訳語と文型のこと。括弧の字形は含まない**（PRD 系はボーナス・条件表記が全角 `［…］` だが、本件は §5-2 と `TRANSLATION.md` に従い**半角 `[…]`**。1.2 で確定）
- `CARDNAME` → そのカードの日本語名を「」で囲む／`[REST]` → `[レスト]`／`[Class Bonus]` → `[クラスボーナス]`

### 6-2. フレーバーは訳さない

- ⭐ **`flavor:` キーを書かない**（ユーザー決定）。既存の PRD 系は `flavor:` を持つものがあるが、**本件では書かない**
- ⚠️ フレーバーに出る固有名詞の訳も決めなくてよい（名前・効果文に出るものだけ §5 に従う）

### 6-3. キーワードの区切り記号（#149 は未解決）

⭐ **キーワードごとに既訳の多数派に揃える**（2026-12-05 実測。#149 の統一はしない）:

| キーワード | 揃える形 | 実測（既訳の件数） |
|---|---|---|
| 継承効果 | `**継承効果：**` | 13（ほか `継承効果 ―` 5・`**継承効果 →**` 5 …） |
| ハーモナイズ | `**ハーモナイズ**——` | 7（ほか `ハーモナイズ — ` 1） |
| エグザルテッド（リマインダー） | `エグザルテッド → ` | 20（ほか `—` 8） |
| カスケード | `**カスケード**—` | PRD 系 11 |
| シージアブル | `**シージアブル**——` | PRD・DTR Alter |
| エフェメレート | `エフェメレート → ` | 22（ほか `—` 10） |
| **フィナーレ（新）** | **`**フィナーレ**——`** | ハーモナイズと同じ能力語の形 |

### 6-4. 用語・語の既訳（抜粋。迷ったら grep）

| 英語 | 既訳 | 実測 |
|---|---|---|
| Melody card | **メロディカード**（⚠️ `meta.subtypes.MELODY` は「旋律」だが、**訳文は「メロディ」31件 / 「旋律」2件**） | `terms.harmonize` の desc も「メロディカード」 |
| Harmony | ハーモニー | 23件 |
| inner lineage | インナーリネージュ | 3件 |
| advanced element | アドバンスドエレメント | 57件 |
| face up / face down | 表向き / 裏向き | |
| Food | 食料 | 5件（`meta.subtypes.FOOD` も「食料」） |
| influence | インフルエンス | `terms` |
| Program card | プログラムカード | `prd-1st.js` |

---

### 6-5. ⭐ 同じ英文・同じ英単語に既訳があれば、その多数派に揃える（1.6・2A のレビュー所見から）

- ⭐ **リマインダー文・定型文**（`costs (N) less to activate` `Discard this card from your hand:` `wake up` 等）は、**英文が同じ（または同じ型の）既訳を数え、その多数派の文面に揃える**。§6-1 の「迷ったら多数派」を**迷わなくても毎回やる**に強めたもの
  - 測り方は付録B の **B-4 `samephrase.mjs`**（太字を除いて英語を正規表現で当て、訳文の候補を数える）。⚠️ **自分のサブバッチの訳は除外して数える**（第4引数）
  - ⚠️ **意味が同じでも文面が違えば揃える**（2A の参考1〜3はどれも意味は正しかったが、同じ英文の既訳が別の文面で揃っていた）
  - 英文が既訳と**少し違う**（例 3B の `emboldened-cadet` の `this unit with taunt … Wake up units with vigor …`）なら、**多数派の形を骨格にして、英語の差分だけを足す**（`ritai-guard` の型）
- ⭐ **カード名**は、**同じ英単語を名前に持つ既訳**を付録B の **B-3 `samename.mjs`** で引き、§5-4 の「一般語のカード名」の順で決める
- ⭐ **割れていて多数派が決まらない**（同数・PRD とそれ以外で逆）ときは、**PRD 系（§6-1）に揃える**。それでも決まらなければ確認事項に書く

**1.6 で確定した書き方**（設計担当が親コミット `8c441d8b` の `data/tl-effects.json` で実測。2B 以降に出たらこれに従う）:

| 英語 | ✅ 揃える形 | 実測（同じ英文の既訳） | 後続バッチの該当（12-05 のスナップショット） |
|---|---|---|---|
| `This ability costs (N) less to activate for each …` | 「この能力は、…1つにつき、**起動コストが(N)少なくなる**。」 | **34**（ほか `(2)少なく起動できる` 1＝`beseeched-fatestone`）。型を広げた `costs (N) less to activate` でも「起動コストが(N)少なくなる」48 対 1 | `twirling-performer` `wavelength-projector` |
| `Discard this card from your hand:` | 「**このカードを手札から捨てる：**」 | **7 対 0**（「あなたの手札から」は0） | なし（2A の `essence-harvester` だけ） |
| タウントのリマインダー `While awake, this ally must be targeted before other objects you control during your opponents' attack declarations if able.` | 「*（アウェイクの間、相手の攻撃宣言時に、可能なら、あなたがコントロールする他のオブジェクトより先に対象にされなければならない。）*」（**主語なし**） | **4**（`languid-toadtroll` `rivulet-adjutant` `thronekeeper-bullfrog` `unyielding-wraithguard`）／主語つきの別形 2・1 | `veltech-salesperson`（2B・同文）／`emboldened-cadet`（3B・英文が違う＝上の「骨格＋差分」） |
| `wake up`（他動詞・「〜をウェイクアップする」） | 「**ウェイクアップする**」 | 全体で「ウェイクアップする/し」34 対「アウェイクにする/し」37 と**割れている**が、⭐ **PRD 系は ウェイクアップ 8 対 0**（§6-1 で PRD に揃える） | `breezy-consonance` `condense-aura` `emboldened-cadet` `leviathan-irruption` `mechanized-showdown`（2A の `protocol-awaken` `protocol-vigor` は適用済み） |
| `can't wake up` | 「**アウェイクにならない**」 | **7**／ウェイクアップしない 3／ウェイクアップできない 1 | `aenean-frostbite` `twinsicle` |
| ⭐ **1.8** `X and/or Y`（2つの名詞・属性・領域をつなぐ。`from your hand and/or memory` `Animal and/or Beast allies` `Harmony and/or Melody cards` `top and/or bottom` ほか） | 「**XまたはY**」（例「あなたの**手札またはメモリー**から」「**オートマトンまたはプログラム**のオブジェクト」「**ハーモニーまたはメロディ**の」）。⚠️ **「両方またはいずれか」「および／または」は使わない** | 訳済み全カードの `and/or` **45箇所**（12-05 のスナップショット・HEAD `8c99bdbb`）: **「または」37**／「両方またはいずれか」4（すべて cbl.js＝本件）／「および／または」2（`ignitive-synthwright`＝本件・`zena-echo-weaver`）／例外2（下の2行）。`from your hand and/or memory` に限ると **「手札またはメモリー」14**（本件を除く） | 3A `lesser-boon-of-suited`（`from your hand and/or memory`）・`avatar-of-harmonia`（`Harmony and/or Melody cards` ×2） |
| ⭐ **1.8** `all but N cards from … hand and/or memory`（手札とメモリーを**合算して**N枚を残す）。⭐ **1.10 で動詞により2つに分けた**（D22） | **動詞が `discards`**: 「（自分の）**手札とメモリーを合わせて**N枚になるまでカードを捨てる」／⭐ **1.10 動詞が `chooses` 等（捨てない＝手札の枚数が減らない）**: 「（自分の）**手札とメモリーを合わせたカードのうち、N枚を除くすべてを**選び…」 | `discards` は **1 対 0**（`aenean-repudiation`）。⚠️ 「または」にすると「手札かメモリーのどちらか一方で7枚」と読めて**意味が変わる**。⭐ **1.10**: 「7枚になるまで」は**捨てるたびに枚数が減る動詞でだけ成立する**——「選ぶ」に付けると「**7枚選ぶ**」（`all but seven` の逆）と読める（バッチ3レビューの C1）。「N を除くすべて」は `all but N` の既訳の型（`fated-keepsake`「6点を除くすべてを軽減する」・`water-barrier`「1点を除くすべてを軽減する」／「除いてすべて」3） | 3A `master-cerebral-equalizer`（`chooses all but seven …`）＝⭐ **1.10 で後者の形に直す**（追補 3B′・§9-8） |
| ⭐ **1.8** `from your hand, memory, and/or graveyard`（3つ以上の列挙） | 「あなたの**手札・メモリー・墓地から**」 | **1 対 0**（`seraphic-legions-descent`） | 3B `virgilian-prime` |
| ⭐ **1.10** `token copy` | 「**トークンコピー**」（中黒なし） | **6 対 4**（PRD `lesser-boon-of-proxia` を含む・本件 2C/2D も） | 3B `machine-replicator` `protocol-duplication`＝追補 3B′ |
| ⭐ **1.10** `Automaton ally`（キーワード `Automaton Ally Link` 以外） | 「**オートマトンのアライ**」 | **35 対 5** | 3B `machine-replicator`＝追補 3B′ |
| ⭐ **1.10** `non-token X`（修飾語） | 「**非トークンの**X」 | **5 対 2**（既訳はすべて「非トークンの◯◯」の形）。⚠️ 述語 `isn't a token` は「トークンでない」のまま（別の型） | 3A `greater-boon-of-pyric-renewal`＝追補 3B′ |

## 7. 手順

### 7-1. 各サブバッチの手順（⭐ **8回とも同じ**）

```bash
export GA_SNAPSHOT_MAX_AGE_MIN=0     # ⚠️ export する（前置きの代入は1コマンドにしか効かない＝#140）

# (a) スナップショットの確認（バッチ1の間はこの値のままであること）
node -e "console.log(JSON.parse(require('fs').readFileSync('tmp/api-cache/cards-snapshot.json','utf8')).fetched_at)"
#   → ⭐ 1.5: バッチ1〜3 とも 2026-12-05T11:31:50.666Z（§7-3 の表で取り直した場合だけその値。報告に書く）

# (b) 手順0「基準取り」— 訳を入れる前に5本回して、差分が updatedAt だけであること
node scripts/gen-tl-json.mjs
node scripts/en-effect-baseline.mjs --sync
node scripts/build-card-pages.mjs
node scripts/gen-card-meta-index.mjs
node scripts/build-tournament-pages.mjs --no-scan
git diff data/tournaments/index.json | grep '^[-+] '   # ⭐ updatedAt の2行だけであることを確かめてから
git checkout -- data/tournaments/index.json
git status --short                                     # ⭐ 0件。1件でも出たら止めて報告（訳を入れる前ならドリフトを分離できる）

# (c) 訳を書く（付録Aのそのサブバッチの slug だけ。置き場は付録Aの「置き場」列）
#     1A だけは data/translations.js の terms に §5-1 の9行も足す
#     ⏳ 1B は U7＝足す と決まった場合だけ、terms に K10（active memory）の1行を足す（§5-1・§8-1）

# (d) 生成器5本（順序固定）
node scripts/gen-tl-json.mjs
node scripts/en-effect-baseline.mjs --sync               # ⭐ 訳した時点の英文を基準に足す（#146）
node scripts/build-card-pages.mjs
node scripts/gen-card-meta-index.mjs                     # ⭐ 必須。訳したカードが初めてJP検索の索引に載る
node scripts/build-tournament-pages.mjs --no-scan        # ⭐ 必須（大会ページにも日本語名を焼き込む）
git diff data/tournaments/index.json | grep '^[-+] '   # ⭐ 確かめてから戻す
git checkout -- data/tournaments/index.json

# (e) 検証（§9）→ npm run validate（exit 0）→ コミット（パスを明示。git add -A 禁止）
```

- ⚠️ **`git checkout --` を使ってよいのは `data/tournaments/index.json` だけ**（追跡済みの1ファイル。破壊試験の復旧には使わない＝CLAUDE.md #108）
- コミットするパス: `data/tl/<そのサブバッチで触ったファイル>.js` / `data/tl-names.json` / `data/tl-effects.json` / `data/en-effect-baseline.json` / `data/card-meta-index.json` / `cards/` / `sets/` /（1A だけ）`data/translations.js` /（変わったときだけ）`tournaments/`。⭐ **§8 の期待値と集合一致すること**
- コミットメッセージ: `154(cantabile の和訳): サブバッチ1A（27枚）…` の形

### 7-2. ⭐ 公開（push）の前に

- push は**ユーザーの指示があってから**（本件はすべて本番配信物）。⚠️ **cron が毎日 main に push するので、先に `git pull --rebase origin main`**
- ⚠️ **rebase で生成物が衝突したら手で解消しない**（#153 §4 と同じ）:
  1. `git rebase --abort`
  2. `git reset --soft origin/main` はしない。⭐ **開発担当を呼び**、次をやらせる:
     `git rebase origin/main` で衝突したファイルのうち **生成物（`cards/` `sets/` `data/card-meta-index.json` `tournaments/` 等）は cron 側（`--ours` ＝ upstream）を取り**、
     `data/tl/*.js` / `data/translations.js` だけを残して、**スナップショットを取り直したうえで生成器5本を回し直し**、`validate` exit 0 を確かめて続行する
  3. ⚠️ **このときは §7-3 と同じく「何が一緒に変わるか（🚫 の解除など）」を報告に書く**
- ⭐ **1.5: push が 12-11（JST）以降になるときは、この節の代わりに §7-4 の手順で行う**（取り直し・再生成・宣言・隔離ツリー2本での測り直しまで含む）
- ⭐ **バッチ1を 12-11 の cron（03:37 JST・遅れうる）より前に push できれば、この衝突はほぼ起きない**（cron が新規カードのページを書き換えるのは 12-11 の `legality` 反転が最初の見込み）

### 7-3. ⚠️ 発売日 2026-12-11 との関係（⭐ **1.5 で全面改訂: バッチ2・3 は 12-11 を待たない**）

⭐ **ユーザー決定（2026-12-06・issue #154 のリードのコメント）**: 訳文（`data/tl/*.js`）はスナップショットに依存しないので、**12-05 の固定スナップショットのまま今から着手する**。**12-10 までに公開できればバッチ1と同条件**（新規カードはまだ `{"STANDARD":{"limit":0}}`＝🚫 は変わらない）。公開が 12-11 以降にずれたら **push の前に §7-4**。
⚠️ 1.4 までの「バッチ2は 12-11 の cron を取り込み、スナップショットを取り直してから」（旧 D7）は**取り消し**（D13）。

| 局面 | スナップショット | 理由 |
|---|---|---|
| バッチ1（済み） | 12-05 固定 | （公開済み） |
| **バッチ2・3 の実装（2A〜3B）** | ⭐ **12-05 のまま固定**（`2026-12-05T11:31:50.666Z`）。**取り直さない** | ⭐ **1.5 で実測**: いまの HEAD（`3fafbb24`＝`origin/main`。cron `5c71f453` 取り込み済み）を隔離ツリーに展開し、このスナップショットで生成器5本を回すと **差分は `updatedAt` 1行だけ**（§8-4）＝**HEAD の生成物とこのスナップショットは整合している**。⚠️ 12-06 の cron は新しいスナップショットで回ったが、コミットしたのは大会データ7ファイルだけ＝カード側の生成物は動いていない |
| **12-10 までに push** | 12-05 のまま | 🚫 は **262 のまま**が正（V9） |
| **12-11 以降に push** | ⚠️ **push の前に取り直して再生成**（§7-4） | 12-11 以降は API の `legality` が反転し cron がそれを公開する。**古いスナップショットのまま出すと 🚫 を戻す**（#138 の逆向き） |
| バッチの途中で 12-11 を越えた | ⭐ **そのバッチの実装中は 12-05 のまま**（途中で取り直さない） | 途中で取り直すと無関係なドリフトがサブバッチのコミットに混ざる。**整合は push 前の §7-4 で1回だけ取る** |
| バッチ3 の着手 | ⭐ **そのとき作業ツリーにあるスナップショット**（バッチ2を §7-4 経由で出したなら、そこで取り直した値） | 手順0が0件で始められるのは「HEAD の生成物を作ったスナップショット」だけ |

**各バッチの着手前（2A・3A。⭐ 1.5）の手順**（`git pull` はバッチの着手時と push 時だけ。サブバッチの途中では pull しない）:

```bash
gh issue list --label push待ち                         # ⭐ 空であること（CLAUDE.md: push待ち の間は次の実装をコミットしない）
git status --short                                     # 0件であること
git fetch origin
git log --format='%h %ci %s' HEAD..origin/main         # cron が先行しているか
git -c core.quotepath=false diff --name-only HEAD...origin/main   # ⭐ cron が動かしたファイルの集合
git pull --rebase origin main                          # 先行していれば取り込む（ローカルは docs 以外未pushが無いはずなので衝突しない）
export GA_SNAPSHOT_MAX_AGE_MIN=0
node -e "console.log(JSON.parse(require('fs').readFileSync('tmp/api-cache/cards-snapshot.json','utf8')).fetched_at)"
#   → 2026-12-05T11:31:50.666Z（バッチ3 で §7-4 を経ていればその値）
# → §7-1 の (b) 手順0。git status が updatedAt 以外 0件であること
```

| cron が動かしたファイル（上の `diff --name-only`） | 手順0の結果 | 扱い |
|---|---|---|
| **無い／`data/tournaments/` `tournaments/` だけ**（＝新しい大会だけ。API のカード側は動いていない） | **0件**の見込み | ⭐ **そのまま 12-05 固定で 2A（3A）へ** |
| ⚠️ **`cards/` `sets/` `index.html` `sitemap.xml` `data/card-meta-index.json` `data/featured-sets.json` のどれかを含む**（＝cron が 12-05 より新しい API の変化を公開した） | ⚠️ **差分が出る**——12-05 のスナップショットで回すと、**cron の公開した変化を巻き戻す差分**になる | ⚠️ **その差分をコミットしない**（公開済みのページを古い状態へ戻すことになる）。①手順0の差分ファイルを `git checkout -- <そのパス>` で戻す（⭐ 訳を入れる前なので生成物しか無い＝安全。`git status --short` が0件に戻ること）②`unset GA_SNAPSHOT_MAX_AGE_MIN` → `node scripts/build-card-pages.mjs`（60分を超えているので取り直す＝featured-sets も）→ `export GA_SNAPSHOT_MAX_AGE_MIN=0` ③**手順0をやり直して0件**を確かめる ④新しい `fetched_at` と、`expect.mjs`（付録B-1）で測り直したそのサブバッチの期待値（§8-1 との違い）を進捗コメントに書く。⚠️ **12-11 より前なら 🚫 は 262 のまま**のはず（違えば止めて報告） |
| 取り直しても手順0で差分が出る（cron の後に API が動いた） | 差分あり | 従来の規則（#153 §4-2）: ⭐ **差分のファイル集合とそのサブバッチで変わるべきファイル（§8）が交わらなければ、サブバッチのファイルだけをコミットしてよい**（ドリフトは翌朝の cron に任せる）。⚠️ **交わるなら止めて報告** |

- ⚠️ **英語効果文の変化に注意**: 新弾の英文は発売前後に直されやすい。12-05 の英文で訳すので、**直された分は cron の `en-effect-drift` が issue（ラベル `英文変化`）を立てる**（#146）。⭐ **その issue が来たら、和訳を直す・または無害と判断したうえで `node scripts/en-effect-baseline.mjs --accept <slug>` で基準を進める**（本 issue のバッチとは別コミット）。⚠️ **§7-4 で取り直したスナップショットの英文が 12-05 と違うカードが訳したバッチに入っていても、§7-4 では訳文を直さない**（`en-effect-baseline.mjs --sync` は既存エントリを上書きしない＝基準は訳した時点の英文のまま残り、cron が `英文変化` として報告する＝その経路で扱う）
- ⚠️ **12-11 の `legality` 反転の確認そのもの（🚫 が 262 から減ること）は #153 §7・#152 R3 の担当**。本件では §7-4 の宣言に必要な数を測るだけ

### 7-4. ⭐ 公開（push）が 2026-12-11 以降にずれた場合（1.5 新設）

**適用条件**: push する日が **2026-12-11（JST）以降**。⚠️ **cron の run が来たかどうかで判断しない**（定時実行は遅れ・欠けうる。API の反転は cron と無関係に起きる）。⭐ 12-10 以前の push なら §7-2 だけでよい。
**担当**: 開発担当が実施して報告 → **レビュー担当が下の (6) の判定を独立に再現** → リードが push（§4-2）。⚠️ **訳文（`data/tl/*.js` `data/translations.js`）は一切変えない**。

```bash
# (1) 前提: push待ち が無い・git status 0件・そのバッチのレビュー合格＋設計確認済み
# (2) cron を取り込む
git fetch origin
git rebase origin/main
#   ⚠️ 衝突したら手で中身を編集しない。衝突した生成物（cards/ sets/ index.html sitemap.xml
#      data/card-meta-index.json data/featured-sets.json tournaments/ data/tournaments/）は
#      cron 側を取る（rebase 中は --ours が upstream＝cron 側）:
#        git checkout --ours -- <衝突した生成物のパス>; git add <同>; git rebase --continue
#      ⭐ data/tl/*.js・data/tl-*.json・data/en-effect-baseline.json・data/translations.js は cron が触らないので衝突しない
#        （衝突したら git rebase --abort して止めて報告）
#      ⚠️ 途中のサブバッチのコミットは生成物が cron 側のままになりうる（そのコミット単体の validate は問わない）。(4) の再生成コミットで整合させる
# (3) スナップショットを取り直す（旧スナップショットは退避）
mkdir -p tmp/dev/154 && cp tmp/api-cache/cards-snapshot.json tmp/dev/154/snapshot-1205.json
unset GA_SNAPSHOT_MAX_AGE_MIN
node scripts/build-card-pages.mjs                      # 60分を超えているので取り直す（featured-sets も取り直される）
export GA_SNAPSHOT_MAX_AGE_MIN=0
node -e "console.log(JSON.parse(require('fs').readFileSync('tmp/api-cache/cards-snapshot.json','utf8')).fetched_at)"   # 報告に書く
# (4) 生成器5本（§7-1 (d) と同じ順）→ updatedAt 1行だけを確かめて戻す → npm run validate（exit 0）
#     → 1コミット「154(cantabile の和訳): バッチNの生成物を <fetched_at> のスナップショットで再生成（訳文の変更なし）」
#     コミットするのは生成物だけ（cards/ sets/ data/card-meta-index.json data/featured-sets.json index.html sitemap.xml tournaments/ と、変わったときだけ data/tl-*.json data/en-effect-baseline.json）
```

**(5) 宣言（報告に必ず書く。⚠️ 書かないとレビューが無関係なドリフトとして差し戻す）**:

| 宣言 | 測り方 |
|---|---|
| **再生成コミットで 🚫 が消える枚数 N** | `for r in HEAD~1 HEAD; do git grep -l "🚫 使用禁止" $r -- 'cards/*/index.html' \| wc -l; done` の差 |
| **origin との 🚫 の差** | `git grep -l "🚫 使用禁止" origin/main -- 'cards/*/index.html' \| wc -l` と HEAD の値。⭐ **cron が既に反転を公開していれば一致が正**（＝本件の push で 🚫 の状態は変わらない）。⚠️ **cron がまだ反転を出していなければ HEAD のほうが少ない**＝「**本件の push が cron より先に 🚫 の解除（M枚）を公開する**」と書く（安全側から正しい側への変化。公開は止めない） |
| **一緒に出るもの** | `git diff --stat origin/main..HEAD -- . ':(exclude)docs/*'`（⭐ そのバッチのコミット＋再生成コミットだけであること） |
| **英文の変化** | `node scripts/en-effect-drift.mjs` の件数（⭐ 報告だけ。訳文は直さない＝§7-3） |

**(6) 期待値の測り直し（⚠️ §8 の数値はすべて 12-05 固定が前提）**——隔離ツリー2本で、取り直したスナップショット（作業ツリーの `tmp/api-cache/*.json` をコピー）を使う:

1. **訳なし**: `git archive origin/main` を展開 → 生成器5本 → **差分が `updatedAt` だけ**であること（＝origin の生成物と新スナップショットが整合）。⚠️ 差分が出たら、それは cron の後に API が動いたドリフト＝**ファイル集合を報告**（下の判定でその分を除いて読む）
2. **訳あり**: 同じツリーに HEAD の `data/tl/*.js` と `data/translations.js` を `cp` → 生成器5本 → 変わったファイルの集合 ＝ **新スナップショットでのそのバッチの期待集合**
3. ⭐ **判定**: `git -c core.quotepath=false diff --name-only origin/main..HEAD -- . ':(exclude)docs/*'` が 2. の集合（1. のドリフトがあればそれを加えたもの）と**集合一致**／`和訳あり`・`en effect baseline in sync`・🚫 の件数が 2. のツリーと作業ツリーで一致／`validate` exit 0。⭐ **大会ページ（`tournaments/`）は発売後に新カードが大会デッキに載ると増える**——2. の集合に入っていればよい
4. ⚠️ **push の直前にもう一度 `git fetch origin`**。その間に cron が進んでいたら (2) からやり直す

---

## 8. 期待されるファイル（⭐ 設計担当が隔離ツリーで実測）

**測り方**: HEAD（4a5f209a）を `git archive` で展開し、同じスナップショットで **付録Aの slug に「仮訳」（`name: "仮訳NNN"`・`effect: "仮の効果文N。"`）を入れ、1A に terms 9語を足して**、サブバッチの順に生成器5本を回した（各サブバッチの後に隔離ツリー内でコミット）。
⭐ **仮訳でも「変わるファイルの集合」は本物の訳と同じ**（どのページに訳した名前が出るかで決まるため）。⚠️ 中身の正しさは測っていない。

### 8-1. サブバッチごと（⭐ 前のサブバッチをコミットした状態からの差分）

| サブバッチ | 変わるファイル数 | カードページ | セットページ | data/ | 大会 |
|---|---:|---|---|---|---:|
| **1A** | **76** | **60** = 1A の27 ＋ ⚠️ **1B の31**（terms 9語を足すと、未訳の英語ページにも「このカードの用語」が出るため）＋ `powercell` `servitor`（関連カードに訳名が出る） | **6**: cbl cbl-1st cblp pd-sky rec-mst rec-sky | **10**: `tl/cbl.js` `tl/cbl-1st.js` `tl/cblp.js` `tl/pd-sky.js` `tl/rec-mst.js`（新設5）・`tl-names.json` `tl-effects.json` `en-effect-baseline.json` `card-meta-index.json` `translations.js` | 0 |
| **1B**（U7＝足さない） | **45** | **31** = 1B の31（追加なし） | **5**: cbl cbl-1st cblos pd-sky rec-sky | **9**: `tl/cblos.js` `tl/rec-sky.js`（新設2）・`tl/cbl.js` `tl/cbl-1st.js` `tl/pd-sky.js`・生成 JSON 4つ | 0 |
| ⏳ **1B**（**U7＝足す**・1.2） | **58** | **43** = 1B の31 ＋ ⚠️ **K10 の英語に当たる未訳以外の12枚**: `cpu-bot`（1A）・2A の7枚（`ciriatto-turbine-overdroid` `cognoid-cycler` `cognoid-energizer` `cognoid-revitalizer` `hyperram-hydroid` `protocol-memory` `ram-droid`）・2B の3枚（`capacitor-core` `charred-reminder` `neos-essence`）・2D の1枚（`stirred-sentiments`）（`casellas-poise` は 1B の31に含まれる） | **5**: 同上 | **10**: 上の9 ＋ `translations.js` | 0 |
| ⭐ **1B′**（1.3・追補） | **10** | **6** = `casellas-indomitable-hymn` `casellas-prelude` `opening-refrain` `volant-songs-call` `voxilis-progression`（参考2）・`beatrice-master-directive`（参考1） | **0** | **4**: `tl/cbl.js` `tl/pd-sky.js` `tl/rec-sky.js`・`tl-effects.json`（⚠️ `tl-names.json` `en-effect-baseline.json` `card-meta-index.json` `translations.js` は**変わらない**） | 0 |
| **2A** | **47** | **39** = 2A の35 ＋ `beatrice-master-directive` `neos-essence` `powercell` `protocol-refactor` | **3**: cbl cbl-1st rec-mst | **5**: `tl/cbl.js`・生成 JSON 4つ | 0 |
| ⭐ **2A′**（1.6・追補） | **5** | **3** = `essence-accumulator` `essence-harvester` `rocketflare-drone` | **0** | **2**: `tl/cbl.js` `tl-effects.json`（⚠️ `tl-names.json` `en-effect-baseline.json` `card-meta-index.json` は**変わらない**） | 0 |
| **2B** | **57** | **48** = 2B の44 ＋ `delicious-pastry` `essence-accumulator` `essence-harvester` `evil-claw-calcabrina` | **4**: cbl cbl-1st pd-hmo pd-sky | **5**: `tl/cbl.js`・生成 JSON 4つ | 0 |
| **2C** | **40** | **32** = 2C の31 ＋ `delicious-pastry` | **3**: cbl pd-hmo pd-sky | **5**: 同上 | 0 |
| **2D** | **40** | **32** = 2D の31 ＋ `powercell` | **3**: cbl cbl-1st pd-sky | **5**: 同上 | 0 |
| **3A** | **46** | **33** = 3A の31 ＋ `crowds-favor` `delicious-pastry` | **5**: cbl-1st cblp pd-hmo pd-sky rec-sky | **8**: `tl/pd-hmo.js`（新設）・`tl/cbl-1st.js` `tl/cblp.js` `tl/pd-sky.js`・生成 JSON 4つ | 0 |
| **3B** | **36** | **28** = 3B の26 ＋ `powercell` `servitor` | **2**: rec-mst rec-sky | **6**: `tl/rec-mst.js` `tl/rec-sky.js`・生成 JSON 4つ | 0 |

- ⭐ **1.2 の実測（U7＝足す の行）**: HEAD（6514d06f＝1A 済み）を `git archive` で展開し、1B の31 slug に仮訳を入れて生成器5本→コミット→**terms に K10 の1行だけ足して生成器5本**を回すと、変わったのは **カードページ13（K10 の英語に当たる13枚ちょうど）＋ `translations.js`**。和訳あり 2593・`validate` exit 0・`en effect baseline in sync — 2598件`・`meta.subtypes` 161種・`card term highlights up to date — 2791 ページ / 2813 節`（不変）・用語解説 `アクティブメモリー（Active Memory）` が **13ページ**・`cpu-bot` の本文 `term-hl">アクティブメモリー` が **1**。⭐ **2A 以降の行は変わらない**（K10 の後続11ページはいずれも自分のサブバッチの「訳した slug」に既に入っている。§8-2 の数値も不変）
- ⭐ **1.6 の実測（2A′ の行）**: HEAD（`d76646dc`＝2A 済み）を `git archive` で展開し、12-05 のスナップショットで手順0（`updatedAt` 1行だけ）→ §9-5 の3箇所を当てて生成器5本 → **5ファイル**（上の行と集合一致）・`validate` exit 0・`和訳あり2628`・`en effect baseline in sync — 2633件`・`card term highlights … 2791 ページ / 2813 節`（不変）。続けて隔離ツリー内でコミットし、**2B に仮訳を入れて生成器5本を回すと 57ファイル（カード48・セット4・data 5）・和訳あり2672・exit 0**＝⭐ **2A′ を挟んでも 2B 以降の行は変わらない**（`essence-accumulator` `essence-harvester` は 2B の「追加」にも入っているが、2B で変わるのは関連カード節の `neos-essence` の訳名）
- ⭐ **8サブバッチすべてで `validate` exit 0・`card term highlights up to date — 2791 ページ / 2813 節` 不変・`和訳あり` が §8-2 の値だった**（仮訳で実測）
- ⭐ **カードページの「追加」は機械的に予測できる**: **訳した slug ＋ `references` / `referenced_by` に訳した slug を持つカード**（＝「関連カード」節に訳名が出る）。付録Bの `expect.mjs` で再現できる（⭐ **1A を除く7サブバッチで実測と完全一致**。1A は terms の波及で 1B の31枚が加わる）
- ⚠️ **大会ページは 0 が正（発売前）**。⭐ **1.5: バッチ2・3 も発売前（12-05 固定）に回すので 0 が正**（1.5 の実測で 2A〜3B とも 0）。⚠️ **§7-4 で発売後のスナップショットに取り直したときだけ、新カードが大会デッキに載っていれば増える**——⭐ **サブバッチの着手時にも `expect.mjs` で測り、報告に「大会 N件」と書く**（チャンピオンを訳すのはバッチ1だけなので、大会一覧・順位表の可視テキストはバッチ2以降では動かない見込み）
- ⭐ **1.5: §8 の数値（8-1〜8-3）はすべて 12-05 のスナップショット固定が前提**。バッチ2・3 もこの前提で回すので**そのまま使える**（§8-4 で裏取り）。⚠️ **§7-3 の表で取り直した場合・§7-4 で取り直した場合は数が動きうる**（新規カードの追加・`references` の変化・大会デッキ）→ **前者は `expect.mjs`、後者は §7-4 (6) の隔離ツリー2本で測り直した値で説明する**

### 8-2. 累積の指標（⭐ V1〜V5 の期待値）

| 時点 | `和訳あり`（build:cards） | 未訳 | `tl-names.json` のキー | `en effect baseline in sync` | 索引の slug 数 | `meta.subtypes covers` |
|---|---:|---:|---:|---|---:|---|
| 起点 | 2535 | 256 | 2557 | `2540件（訳 2540 / 基準 2540）` | 2557 | 158種 |
| 1A 後 | 2562 | 229 | 2584 | `2567件` | 2584 | 159種 |
| **バッチ1 後** | **2593** | **198** | **2615** | **`2598件（訳 2598 / 基準 2598）`** | **2615** | **161種** |
| 2A 後 | 2628 | 163 | 2650 | `2633件` | 2650 | 161種 |
| 2B 後 | 2672 | 119 | 2694 | `2677件` | 2694 | 161種 |
| 2C 後 | 2703 | 88 | 2725 | `2708件` | 2725 | 161種 |
| **バッチ2 後** | **2734** | **57** | **2756** | **`2739件`** | **2756** | 161種 |
| 3A 後 | 2765 | 26 | 2787 | `2770件` | 2787 | 161種 |
| **バッチ3 後（完了）** | **2791** | **0** | **2813** | **`2796件（訳 2796 / 基準 2796）`** | **2813** | 161種 |

- `card term highlights up to date — 2791 ページ / 2813 節` は**全時点で不変**（実測。未訳ページも節を持つ）
- ⚠️ **バッチ2・3 でスナップショットが変わった場合は「起点からの増分」で読む**（新規カードが API に足されたら分母が変わる）

### 8-3. セットページの訳済み件数（`grep -o 'cp-en-inline' sets/<set>/index.html | wc -l`）

⭐ `cp-en-inline` は**訳したカードの行で英語名を併記する印**（未訳の行には付かない）。⚠️ 起票案 V5 の「最終 0」は逆で、**正は「最終＝そのセットの枚数」**。

| セット | 枚数 | 起点 | バッチ1 後 | バッチ2 後 | バッチ3 後 |
|---|---:|---:|---:|---:|---:|
| `cbl` | 178 | 6 | **37** | **178** | 178 |
| `cbl-1st` | 23 | 0 | **11** | 17 | **23** |
| `cblos` | 7 | 0 | **7** | 7 | 7 |
| `cblp` | 19 | 0 | **5** | 5 | **19** |
| `pd-hmo` | 78 | 66 | 66 | 74 | **78** |
| `pd-sky` | 80 | 49 | **66** | 73 | **80** |
| `cblevp` | 30 | 30 | 30 | 30 | 30 |
| `rec-mst` | 34 | 7 | **16** | 17 | **34** |
| `rec-sky` | 36 | 10 | **23** | 23 | **36** |

（起点・バッチ1 後・バッチ3 後は隔離ツリーの実ページで実測／バッチ2 後はスナップショットから計算）

### 8-4. ⭐ 1.5 の裏取り — いまの HEAD で 2A〜3B の期待値は動いていない（2026-12-06・設計担当）

**問い**: バッチ1の公開（rebase）・追補 1B′・terms の `active memory`（U7）で、§8-1〜§8-3 の 2A 以降の値が動いていないか（1.2 は「動かない」と書いたが、隔離ツリーで 1B までしか測っていなかった）。

**測り方**: いまの HEAD **`3fafbb24`（＝`origin/main`。`git fetch` 後 ahead 0 / behind 0）** を `git archive` で隔離ツリーへ展開し、**12-05 のスナップショット（`2026-12-05T11:31:50.666Z`）と featured-sets をコピー**して `export GA_SNAPSHOT_MAX_AGE_MIN=0`。①**手順0**（訳を入れずに生成器5本）→ ②付録Aの 2A → 2B → 2C → 2D → 3A → 3B の順に**仮訳**（§8 冒頭と同じ形・置き場は付録Aの列）を入れて生成器5本 → 隔離ツリー内でコミット、を繰り返した（`data/tournaments/index.json` の `updatedAt` は毎回戻した）。

| 段 | 変わったファイル数 | カードページ（§8-1 の集合と） | セットページ | data/ | 大会 | `和訳あり` | `en effect baseline in sync` | `meta.subtypes` | `validate` |
|---|---:|---|---:|---:|---:|---:|---|---|---|
| **手順0** | **0**（`updatedAt` 1行だけ） | — | — | — | — | 2593 | — | — | — |
| **2A** | **47** | 39 ✅ 一致 | 3 ✅ | 5 | 0 | 2628 | 2633件 | 161種 | exit 0 |
| **2B** | **57** | 48 ✅ | 4 ✅ | 5 | 0 | 2672 | 2677件 | 161種 | exit 0 |
| **2C** | **40** | 32 ✅ | 3 ✅ | 5 | 0 | 2703 | 2708件 | 161種 | exit 0 |
| **2D** | **40** | 32 ✅ | 3 ✅ | 5 | 0 | 2734 | 2739件 | 161種 | exit 0 |
| **3A** | **46** | 33 ✅ | 5 ✅ | 8（`tl/pd-hmo.js` 新設を含む） | 0 | 2765 | 2770件 | 161種 | exit 0 |
| **3B** | **36** | 28 ✅ | 2 ✅ | 6 | 0 | **2791** | **2796件（訳 2796 / 基準 2796）** | 161種 | exit 0 |

- ⭐ **6サブバッチすべてで §8-1・§8-2 の値と完全一致**（カードページは「付録Aの slug ＋ §8-1 の追加」と**集合一致**、セットページも §8-1 の列挙と集合一致）。`card term highlights up to date — 2791 ページ / 2813 節` は全段で不変・🚫 は全段 **262**・最終の `tl-names.json` と索引の slug 数は **2813**
- ⭐ **§8-3 のセットページの `cp-en-inline` もバッチ2後・バッチ3後の列と完全一致**（2D 後: cbl 178 / cbl-1st 17 / cblos 7 / cblp 5 / pd-hmo 74 / pd-sky 73 / cblevp 30 / rec-mst 17 / rec-sky 23。3B 後: 178 / 23 / 7 / 19 / 78 / 80 / 30 / 34 / 36）——⭐ **1.0 で「スナップショットから計算」だったバッチ2後の列も、実ページで確かめた**
- ⭐ **1.2 の根拠（K10 の後続11ページはいずれも自分のサブバッチの「訳した slug」に入っている）は実測で成立**: 2A の39ページに `ciriatto-turbine-overdroid` ほか K10 の7枚が含まれ、追加のページは 1.0 と同じ4枚だけだった
- ⭐ **12-06 の cron（`5c71f453`・新規大会 72875）の後も、`expect.mjs` の「大会 N件」は 2A〜3B とも 0**（作業ツリーで実行）
- ⚠️ **ここで測ったのは「変わるファイルの集合と指標」だけ**（仮訳なので訳文の正しさは測っていない＝§8 冒頭と同じ）

---

## 9. 検証項目

### 9-1. 各サブバッチ共通

| # | 項目 | 期待値 |
|---|---|---|
| **V1** | 未訳枚数 | `build-card-pages.mjs` の完走サマリの `和訳あり` が **§8-2 の値**。⭐ **完了条件は「スナップショット全体で `和訳あり2791`（未訳 0）」**——新弾 prefix の未訳 0 だけで判定しない（#142 の型＝既存セットに増えた1枚を見落とす） |
| **V2** | エントリ数 | `data/tl-names.json` のキー数が §8-2 の値。⭐ **付録Aのそのサブバッチの slug が全部入り、ほかの未訳 slug は1つも入っていない**（`comm` で突き合わせる） |
| **V3** | 基準ファイル | `npm run validate` の成功行が **`en effect baseline in sync — <§8-2 の値>件（訳 N / 基準 N）／行動フィクスチャ 5組`** |
| **V4** | JP 検索 | `data/card-meta-index.json` の `m` のキー数が §8-2 の値・訳した slug がすべて入る。画面: トップを日本語モードにして、そのサブバッチで訳したカードの訳名（任意の3枚）で検索すると、そのカードがヒットする |
| **V5** | セットページ | `cp-en-inline` の数が §8-3（サブバッチの途中は付録Aから数えた値＝報告に書く） |
| **V7** | 大会ページ | `tournaments/` の差分が `expect.mjs` の「tournaments N件」と一致（**バッチ1は 0**） |
| **V8** | 変わったファイルの集合 | **§8-1 の表と集合・件数が一致**（`git show --name-only` を `expect.mjs` の出力＋data/ の固定ファイルと `comm`）。⭐ **手順0（§7-1 (b)）が 0件だったこと**を報告に書く |
| **V9** | 🚫 使用禁止 | **バッチ1**: `grep -l "🚫 使用禁止" cards/*/index.html \| wc -l` が **262 のまま**（訳しても変わらない）。⭐ **1.5: バッチ2・3 も 12-05 固定の間は 262 のまま**（§7-3 の表で取り直した場合はその時点の値から変わらない）。⚠️ **§7-4 の再生成コミットだけは例外**＝消える枚数を宣言する |
| **V10** | `npm run validate` | **exit 0**。⭐ 成功行のうち `meta.subtypes covers all subtypes` が §8-2 の値 |
| **V11** | 訳文の規則 | 付録Aの訳した slug について: **`flavor:` キーが 0件**／**`[REST]` `CARDNAME` が訳文に残っていない**（`grep -c`）／**同じ slug が2ファイルに無い**（`node -e` で `data/tl/*.js` のキーの重複を数えて 0） |

### 9-2. バッチ1 だけの項目（terms 9語）

| # | 項目 | 期待値 |
|---|---|---|
| **V6-a** | 用語解説とハイライト | 次の表のとおり。⭐ **「用語解説が出るページ」は英語ゲートで決まるので1A の時点で表の枚数になる**（1B のページも含む）。⭐ **「本文のハイライト」はそのカードの訳文が入って初めて出る**ので、**バッチ1の終わりに「表の全ページで `term-hl">中核語` が1以上」** |
| **V6-b** | 中核語の誤爆 | 付録Bの `corecheck.mjs` が 9語とも **`jpOnly: []`**（＝英語にキーが無いカードの訳文に中核語が出ていない）。⚠️ 出たら、それが意図した補足（リマインダーの補い）か誤爆かを報告に書く |
| **V6-c** | 既訳カードへの波及 | **既訳カードのページは1枚も変わらない**（§8-1 の「追加」に出る `powercell` `servitor` は関連カード節の変化で、用語ではない）。⭐ V8 の集合一致で担保される |

**V6-a の表**（`grep -l 'cp-term-jp">…' cards/*/index.html | wc -l`。設計担当が仮訳＋terms 9語で実測）:

| 用語解説の見出し | ページ数 | 対象 |
|---|---:|---|
| `コンパイル済み（compiled）` | **14** | 1A の compiled 11枚＋ベアトリーチェ3枚 |
| `カセラが歌う（Casella sings）` | **18** | |
| `アリア（aria counter）` | **9** | `casella-volant-songstress` `casella-wistful-refrain` `chromatic` `final-refrain` `kizuna-ai-virtual-artist` `skyward-requiem` `the-cantatrices-vivace` `voxilis-finale-ultimo` `waveform-barrier` |
| `初演時（On Premiere）` | **7** | SONG の7枚 |
| `フィナーレ（Finale）` | **2** | `angel-in-disguise` `let-my-thunder-be-heard` |
| `ディヴォーテッド（devoted）` | **6** | 1A の devoted 6枚 |
| `スピリット・ディソナンス（Spirit Dissonance）` | **3** | 不協和なる精霊3枚 |
| `ソングデッキ（Song deck）` | **15** | |
| `アンロッカブル（Unlockable）` | **2** | `kizuna-ai-virtual-artist` `skyward-requiem` |
| ⏳ `アクティブメモリー（Active Memory）`（**U7＝足す場合だけ**） | **13** | §2-3 の K10 の13枚。⚠️ **本文のハイライトは訳文が入ったサブバッチで出る**: **バッチ1の終わりは `cpu-bot` `casellas-poise` の2ページで1以上**（ほかの11ページは用語解説だけ・本文 0 が正）／2A・2B・2D でそれぞれのページが1以上になる |

⭐ 1.1 で中核語は確定（カセラが歌う ほか）。ページ数は英語ゲートで決まるので 1.0 から不変。

### 9-3. 破壊試験（⭐ 基準: **そのサブバッチの完成状態から1点だけ戻す**。`git archive HEAD` の隔離ツリーで行い、作業ツリーで壊さない）

| # | 壊し方 | 期待値（⭐ 設計担当が隔離ツリーで実測・1A＋1B の完成状態で） | 守っている項目 |
|---|---|---|---|
| **B1** | `en-effect-baseline.mjs --sync` を飛ばす（基準を HEAD に戻す） | `validate` **exit 1**・`EN EFFECT BASELINE` の節に「`node scripts/en-effect-baseline.mjs --sync を実行して…`」 | V3 |
| **B2** | `gen-tl-json.mjs` を飛ばす（`tl-names.json` / `tl-effects.json` を戻す） | `validate` **exit 1**・`STALE GENERATED JSON` に2ファイル（⭐ 基準の照合も同時に落ちる） | V2 |
| **B3** | `gen-card-meta-index.mjs` を飛ばす（索引を戻す） | ⚠️ **`validate` は exit 0 のまま**（索引の消費側は fail-open＝#139 の5度目）。⭐ **識別できる信号は2つ**: `meta.subtypes covers all subtypes` が **161 → 158種**（⚠️ **バッチ1の間だけ**。バッチ2以降は動かない）／**索引の slug 数**（V4） | V4 |
| **B4** | `build-card-pages.mjs` を飛ばす（`cards/` `sets/` を戻す） | ⚠️ **`validate` は exit 0 のまま**（`card term highlights` は**訳文のあるページ**しか見ない＝未訳のままのページは素通り）。⭐ **識別できるのは V1（`和訳あり`）・V5（`cp-en-inline`）・V8（集合）** | V1・V5・V8 |
| **B5** | 1A で、ある compiled カードの訳文の「コンパイル済み」を別の語に替える | ⚠️ **用語解説は消えない**（英語ゲート）・**本文の `term-hl">コンパイル済み` だけが 0 になる**（§5-1-c の `chromatic` の実測と同じ型） | V6-a のハイライト側 |
| **B6** | 英語に `aria` が無いカード（例 `aiss-yustera`）の訳文に「アリア」を入れる | `corecheck.mjs` の `aria.jpOnly` に `aiss-yustera`・そのページに用語解説 `アリア（aria counter）` が **0 → 1**（§5-1-c の実測） | V6-b |

- ⚠️ ⭐ **B3・B4・B5 は「落ちない側」が期待値に入っている**。**どの項目がどの壊し方を受け持つかを分けるために置いている**（CLAUDE.md の6度の教訓）
- ⭐ **B1〜B4 はバッチ1で1回やれば足りる**（手順が同じ）。B5・B6 もバッチ1だけ
- ⭐ 復旧は**原本を退避して `cp` で戻す**（`git checkout --` を使わない＝#108）。各ケースの後に隔離ツリーの `git status --short` を確かめる

---

### 9-4. ⭐ 追補 1B′（1.3・バッチ1の公開前に行う）

**やること**（⚠️ **この2点だけ**。ほかの訳文には触らない）:

1. **参考2**: `data/tl/cbl.js`（1箇所）・`data/tl/pd-sky.js`（2箇所）・`data/tl/rec-sky.js`（2箇所）の
   `コピーしたカードが裏向きなら表向きにする` を **`コピー元のカードが裏向きなら表向きにする`** に置き換える（計5箇所＝`casellas-indomitable-hymn` `casellas-prelude` `opening-refrain` `volant-songs-call` `voxilis-progression`）
2. **参考1**: `data/tl/cbl.js` の `beatrice-master-directive` のコスト句 `…墓地に置く：**サーヴィター` を **`…墓地に置く：** サーヴィター`**（コロン＋閉じ `**` の後に半角空白1つ）にする
3. §7-1 の手順で生成器5本（`export GA_SNAPSHOT_MAX_AGE_MIN=0`）→ `data/tournaments/index.json` の `updatedAt` 1行だけの差分を戻す → `validate` → **1コミット**

**期待値**（⭐ 設計担当が `9f7ef706` の隔離ツリーで上の1〜3を当てて実測した）:

| # | 項目 | 期待値 |
|---|---|---|
| **V12** | 変わったファイル | **10件ちょうど**（§8-1 の 1B′ 行）。セットページ・大会ページ・`tl-names.json` `en-effect-baseline.json` `card-meta-index.json` `translations.js` は**変わらない** |
| **V13** | 置き換えの残り | `grep -o "コピー元のカードが裏向き" data/tl/*.js \| wc -l` が **5**／`grep -rl "コピーしたカード" cards data/tl data/tl-effects.json \| wc -l` が **0** |
| **V14** | 画面（カードページ） | 上の5ページそれぞれで `grep -o "コピー元のカード" cards/<slug>/index.html \| wc -l` が **1 → 2**（増えた1は日本語効果文の本文。もう1つは用語解説 `cp-term-desc` で前から在る）／`cards/beatrice-master-directive/index.html` の本文が `置く：</strong> サーヴィター`（`grep -o … \| wc -l` が **1**） |
| **V15** | 不変の指標 | `validate` **exit 0**・`和訳あり2593`・`en effect baseline in sync — 2598件（訳 2598 / 基準 2598）／行動フィクスチャ 5組`・`meta.subtypes covers all subtypes — 161種`・`card term highlights up to date — 2791 ページ / 2813 節`・🚫 **262** |
| **V16** | 破壊試験 | 隔離ツリー（1B′ のコミット）で `data/tl/pd-sky.js` の1箇所だけ「コピーした」に戻して生成器を回すと、V13 の前者が **4**・後者が **≥1**、そのカードページの V14 が **1** に戻る（⚠️ **`validate` は exit 0 のまま**＝この置き換えを守る検査は無い。測っているのは V13/V14 の grep が識別力を持つこと） |
| — | 画面の確認 | 詳細モーダル（トップの日本語検索「カセラが歌う」）で上の5枚のうち1枚を開き、リマインダーに「コピー元のカード」と出ること（PC・375px） |

### 9-5. ⭐ 追補 2A′（1.6・2B の前に別コミットで行う）

**やること**（⚠️ **この3箇所だけ**。ほかの訳文には触らない。すべて `data/tl/cbl.js`）:

1. `rocketflare-drone`: `この能力は、「ロケットフレア・ドローン」にリンクしているプログラムのオブジェクト1つにつき(1)少なく起動できる。` → **`この能力は、「ロケットフレア・ドローン」にリンクしているプログラムのオブジェクト1つにつき、起動コストが(1)少なくなる。`**
2. `essence-harvester`: `**(2)、このカードをあなたの手札から捨てる：**` → **`**(2)、このカードを手札から捨てる：**`**
3. `essence-accumulator`: `*（アウェイクの間、相手の攻撃宣言時に、可能なら、このアライはあなたがコントロールする他のオブジェクトより先に対象にされなければならない。）*` → **`*（アウェイクの間、相手の攻撃宣言時に、可能なら、あなたがコントロールする他のオブジェクトより先に対象にされなければならない。）*`**（「このアライは」を消すだけ）
4. §7-1 の手順で生成器5本（`export GA_SNAPSHOT_MAX_AGE_MIN=0`）→ `updatedAt` 1行だけの差分を戻す → `validate` → **1コミット**（「154(cantabile の和訳): 追補2A′ — …」）。⭐ **その後に 2B を別コミットで**

**期待値**（⭐ 設計担当が `d76646dc` の隔離ツリーで上の1〜4を当てて実測した）:

| # | 項目 | 期待値 |
|---|---|---|
| **V17** | 変わったファイル | **5件ちょうど**（§8-1 の 2A′ 行）: `cards/essence-accumulator/index.html` `cards/essence-harvester/index.html` `cards/rocketflare-drone/index.html` `data/tl/cbl.js` `data/tl-effects.json`。セットページ・大会ページ・`tl-names.json` `en-effect-baseline.json` `card-meta-index.json` は**変わらない** |
| **V18** | 画面（カードページ）の判別子（基準は `d76646dc`） | `grep -oF '<語>' cards/<slug>/index.html \| wc -l` が: `rocketflare-drone` の `起動コストが(1)少なくなる` **0 → 1**・`少なく起動できる` **1 → 0**／`essence-harvester` の `このカードを手札から捨てる` **0 → 1**・`あなたの手札から捨てる` **1 → 0**／`essence-accumulator` の `可能なら、あなたがコントロールする他のオブジェクト` **0 → 4**・`このアライはあなたがコントロール` **4 → 0**（4 はページ内で効果文が出る箇所の数） |
| **V19** | 取り残し | `grep -oF 'このアライはあなたがコントロール' data/tl/*.js \| wc -l` が **0**／`grep -oF '少なく起動できる' data/tl/cbl.js \| wc -l` が **0** |
| **V20** | 不変の指標 | `validate` **exit 0**・`和訳あり2628`・`en effect baseline in sync — 2633件（訳 2633 / 基準 2633）／行動フィクスチャ 5組`・`meta.subtypes covers all subtypes — 161種`・`card term highlights up to date — 2791 ページ / 2813 節`・🚫 **262** |

- ⭐ **破壊試験は置かない**（1B′ の V16 と同じく、この置き換えを守る検査は無い。V18 の判別子は新旧で値が違うことを実測済み＝識別力はある）
- ⭐ **2B〜2D の報告に、§6-5 の表に当たったカードと揃えた形を1行ずつ書く**（`veltech-salesperson` のタウント・`aenean-frostbite` の `can't wake up` 等）

### 9-6. ⏳ 追補 2B′（1.7・**U9＝足す と決まった場合だけ**。次のサブバッチの前に別コミット）

**やること**: `data/translations.js` の terms の `"active memory"` の行の後に、§5-1-a K11 の1行（U9 で決まった `jp`・`desc`）を足す → §7-1 の (d) 生成器5本 → `updatedAt` 1行だけを確かめて戻す → `validate` → **1コミット**（「154(cantabile の和訳): 追補2B′ — terms に exalted resonance を足す（U9）」）。⚠️ **訳文には触らない**（`divergent-horizon` は既に `**エグザルテッド・レゾナンス**` と書いてある。訳語が推奨と違う場合だけ同じコミットで直す）

**期待値**（⭐ 設計担当が `d823571e`（2B 済み）の隔離ツリーで推奨の1行を足して実測した）:

| # | 項目 | 期待値 |
|---|---|---|
| **V21** | 変わったファイル | **4件ちょうど**: `data/translations.js`・`cards/divergent-horizon/index.html`・`cards/salvation-in-ruin/index.html`・`cards/statius-absolving-keeper/index.html`（⚠️ 後の2枚は未訳でも英語ゲートで用語解説が出るため）。セットページ・大会・`tl-*.json`・`en-effect-baseline.json`・`card-meta-index.json` は**変わらない** |
| **V22** | 画面 | 3ページとも用語解説に `エグザルテッド・レゾナンス（Exalted Resonance）` が **1**（既存の `エグザルテッド（Exalted）` も **1** のまま残る）／`divergent-horizon` の本文 `grep -o 'term-hl">エグザルテッド・レゾナンス<' \| wc -l` が **0 → 1**・`term-hl">エグザルテッド<` が **3 → 2**（リマインダー内の2つは「エグザルテッド」のまま） |
| **V23** | 不変の指標 | `validate` **exit 0**・`和訳あり2672`・`en effect baseline in sync — 2677件（訳 2677 / 基準 2677）／行動フィクスチャ 5組`・`meta.subtypes covers all subtypes — 161種`・`card term highlights up to date — 2791 ページ / 2813 節` |
| **V24** | 後続の期待値 | ⭐ **§8-1 の 2C 40／2D 40／3A 46 は変わらない**（隔離ツリーで 2B′ をコミットした後に 2C・2D・3A の仮訳を入れて実測。`salvation-in-ruin` は 2D、`statius-absolving-keeper` は 3A の「訳した slug」に既に入っている） |
| **V25** | 中核語の誤爆（V6-b） | `exalted resonance` の `jpOnly` が **空**（`エグザルテッド・レゾナンス` は既訳の効果文に `divergent-horizon` の1件しか無い） |

- ⭐ **2B′ を 2C の後に回しても4ファイルは変わらない見込み**（3枚とも英語ゲートで当たる＝訳の有無に依らない）。⚠️ ただし実測は 2B 直後だけなので、**2C の後で行うなら開発担当が `expect` 相当で4ファイルを確かめて報告に書く**
- 破壊試験は置かない（1B′・2A′ と同じ）

### 9-7. ⭐ 追補 2D′（1.8・2A′〜2D のレビュー M1-1 の修正。⭐ **1コミット**）

**やること**: `data/tl/cbl.js` の次の **5文字列**を置き換える（それぞれ**ファイル中にちょうど1回**ある）→ §7-1 の (d) 生成器5本（`export GA_SNAPSHOT_MAX_AGE_MIN=0`）→ `updatedAt` 1行だけを確かめて戻す → `validate` → 1コミット → 報告 → `レビュー待ち`

| slug（サブバッチ） | 置き換える前 | 置き換えた後 |
|---|---|---|
| `beatrice-program-architect`（1A・⚠️ **公開済み**＝D20） | `あなたの手札とメモリーの両方またはいずれかから、プログラムカードを最大2枚` | `あなたの手札またはメモリーから、プログラムカードを最大2枚` |
| `veltech-salesperson`（2B） | `あなたの手札とメモリーの両方またはいずれかから、任意の枚数のヴェルテックのアイテムカード` | `あなたの手札またはメモリーから、任意の枚数のヴェルテックのアイテムカード` |
| `contrapasso-sequence`（2B） | `オートマトンとプログラムの両方またはいずれかであるオブジェクト1つにつき` | `オートマトンまたはプログラムのオブジェクト1つにつき` |
| `ignitive-synthwright`（2C・D19） | `ハーモニーおよび／またはメロディの発生源` | `ハーモニーまたはメロディの発生源` |
| `stoke-the-flames`（2D） | `あなたの手札とメモリーの両方またはいずれかから、火エレメントのカードを好きな枚数捨てる` | `あなたの手札またはメモリーから、火エレメントのカードを好きな枚数捨てる` |

- ⚠️ **これ以外の文字列は触らない**（レビューの参考2「任意の枚数／好きな枚数」・参考3 は直さない＝§13-4）
- 読点「、」の位置は既訳 `diana-judgments-arrow`「あなたの手札またはメモリーから、エーテルチャージ・カードを…」に合わせて**残す**

**期待値**（⭐ 設計担当が `8c99bdbb`（2D 済み＝HEAD）を `git archive` で展開し、12-05 のスナップショット（`2026-12-05T11:31:50.666Z`）で手順0（差分 `updatedAt` 1行だけ）→ 上の5文字列 → 生成器5本で実測した）:

| # | 項目 | 期待値 |
|---|---|---|
| **V26** | 変わったファイル | **7件ちょうど**: `data/tl/cbl.js`・`data/tl-effects.json`・`cards/beatrice-program-architect/index.html`・`cards/veltech-salesperson/index.html`・`cards/contrapasso-sequence/index.html`・`cards/ignitive-synthwright/index.html`・`cards/stoke-the-flames/index.html`（`git diff --stat` で **20 insertions / 20 deletions**）。⚠️ `tl-names.json`・`en-effect-baseline.json`・`card-meta-index.json`・`translations.js`・セットページ・大会・`index.html`・`sitemap.xml` は**変わらない** |
| **V27** | 判別子（⭐ 基準は `8c99bdbb`。`node -e` で `split(語).length-1` を数える＝1行に複数あっても数えられる） | `両方またはいずれか`: beatrice **4→0**・veltech **1→0**・stoke **4→0**・contrapasso **1→0**／`および／または`: ignitive **4→0**／新しい形: beatrice・stoke の `手札またはメモリーから` **0→3**（meta 説明文。本文は `メモリー` がハイライトされるので別の字面）・veltech の `手札または<span class="term-hl">メモリー</span>から` **0→1**・contrapasso の `オートマトンまたは<span class="subtype-hl">プログラム</span>のオブジェクト1つにつき` **0→1**・ignitive の `ハーモニーまたはメロディの発生源` **0→4** |
| **V28** | 取り残し（全数） | `data/tl/*.js` 全体で `両方またはいずれか` **0**・`および／または` **1**（`prd.js` の `zena-echo-weaver` だけ＝D21）／`cards/` 全体で `両方またはいずれか` **10→0**・`および／または` **8→4**（残る4は `zena-echo-weaver` のページだけ）／`data/tl-effects.json` で `手札またはメモリー` **26→29**・`ハーモニーまたはメロディ` **22→23** |
| **V29** | 不変の指標 | `validate` **exit 0**・`和訳あり2734`・`en effect baseline in sync — 2739件（訳 2739 / 基準 2739）／行動フィクスチャ 5組`・`card term highlights up to date — 2791 ページ / 2813 節` |

- 破壊試験は置かない（1B′・2A′・2B′ と同じ。文字列の置き換えだけで、検査に関わる構造を変えない）
- ⭐ beatrice を含めない場合（リードが D20 を覆したとき）は **6件**（beatrice のページが外れる）

### 9-8. ⭐ 追補 3B′（1.10・バッチ3のレビュー M1-1〜M1-3 の修正と C1。⭐ **1コミット**）

**やること**: 次の **4エントリ・6箇所**を置き換える → §7-1 の (d) 生成器5本（`export GA_SNAPSHOT_MAX_AGE_MIN=0`）→ `updatedAt` 1行だけを確かめて戻す → `validate` → 1コミット → 報告 → `レビュー待ち`

| ファイル | slug（サブバッチ） | 置き換える前 | 置き換えた後 | 箇所数 |
|---|---|---|---|---|
| `data/tl/rec-mst.js` | `machine-replicator`（3B・M1-1/M1-2） | `対象のトークンのオートマトン・アライのトークン・コピーを1体` | `対象のトークンのオートマトンのアライのトークンコピーを1体` | 1 |
| `data/tl/rec-mst.js` | `protocol-duplication`（3B・M1-1） | `リンクしているアライのトークン・コピーを1体` | `リンクしているアライのトークンコピーを1体` | 1 |
| `data/tl/cblp.js` | `greater-boon-of-pyric-renewal`（3A・M1-3） | `トークンでないファンタジア` | `非トークンのファンタジア` | **2**（「…コントロールする◯◯は」と「…コントロールする◯◯の数」） |
| `data/tl/cbl-1st.js` | `master-cerebral-equalizer`（3A・C1＝D22） | `自分の手札とメモリーを合わせて7枚になるまでカードを選び、` | `自分の手札とメモリーを合わせたカードのうち、7枚を除くすべてを選び、` | 1 |

- ⚠️ **これ以外の文字列は触らない**。とくに `enthusiastic-concertgoers`（2C）の「『熱心な観客』が**トークンでない**なら」は英語が `isn't a token`（述語）で **M1-3 の `non-token`（修飾語）とは別の型**＝直さない／`contrapasso-sequence`（2B）の「オートマトンでないアライ」は英語が `non-Automaton`（`non-token` ではない・既訳の前例なし）＝直さない
- ⚠️ `aenean-repudiation`（`prd.js`・公開済み）は**直さない**（D22。「捨てる」なので曖昧さが無い）
- ⭐ 機械的に置き換えるなら「置き換える前」の文字列の出現数が上の箇所数と一致することを先に確かめる（`split(語).length-1`）

**期待値**（⭐ 設計担当が `817fc3b0`（3B 済み＝HEAD）を `git archive` で展開し、12-05 のスナップショット（`2026-12-05T11:31:50.666Z`）＋ featured-sets をコピー、`GA_SNAPSHOT_MAX_AGE_MIN=0` で手順0（差分 `updatedAt` 1行だけ＝0件）→ 上の置き換え → 生成器5本で実測した）:

| # | 項目 | 期待値 |
|---|---|---|
| **V30** | 変わったファイル | **8件ちょうど**: `data/tl/rec-mst.js`・`data/tl/cblp.js`・`data/tl/cbl-1st.js`・`data/tl-effects.json`・`cards/machine-replicator/index.html`・`cards/protocol-duplication/index.html`・`cards/greater-boon-of-pyric-renewal/index.html`・`cards/master-cerebral-equalizer/index.html`（`git diff --stat` で **19 insertions / 19 deletions**）。⚠️ `tl-names.json`・`en-effect-baseline.json`（`--sync` は「追加 0 / 削除 0」）・`card-meta-index.json`・`translations.js`・セットページ・大会・`index.html`・`sitemap.xml` は**変わらない** |
| **V31** | 判別子（⭐ 基準は `817fc3b0`。カードページで `grep -o <語> \| wc -l`） | `machine-replicator`: `トークン・コピー` **4→0**・`トークンコピー` **0→4**・`オートマトン・アライ` **4→0**・`オートマトンのアライ` **0→4**／`protocol-duplication`: `トークン・コピー` **4→0**・`トークンコピー` **0→4**／`greater-boon-of-pyric-renewal`: `トークンでない` **5→0**・`非トークンのファンタジア` **0→5**／`master-cerebral-equalizer`: `7枚になるまで` **1→0**・`7枚を除くすべて` **0→1** |
| **V32** | 取り残し（全数・`data/tl/*.js`） | `トークン・コピー` **6→4**（残る4は rec-brv・dtr・mrc・dtr-1st＝本件の範囲外・D23）／`オートマトン・アライ` **6→5**（残る5は mrc-alter 4・prd 1＝範囲外・D23）／`トークンでない` **5→3**（残る3は rec-brv・prxy＝範囲外、cbl の `enthusiastic-concertgoers`＝述語で別の型）／`非トークン` **5→7**／⭐ **本件の256枚の中**では `トークン・コピー`・`オートマトン・アライ`・修飾語の `トークンでない` が **0** |
| **V33** | 不変の指標 | `validate` **exit 0**・`和訳あり2791`・`en effect baseline in sync — 2796件（訳 2796 / 基準 2796）／行動フィクスチャ 5組`・`meta.subtypes covers all subtypes — 161種`・`card term highlights up to date — 2791 ページ / 2813 節` |

- 破壊試験は置かない（1B′・2A′・2B′・2D′ と同じ。文字列の置き換えだけ）

## 10. 判断済み事項（design）

| # | 判断 | 理由 |
|---|---|---|
| D1 | **バッチ1＝チャンピオン＋新キーワードを英語に含むカード（58枚）**。44枚を超えるので **1A / 1B に分ける** | 起票案の方針。⭐ **9語とも英語に当たるカードは全部バッチ1**＝terms が後続バッチのページを動かさない |
| D2 | 8ファイル・主 prefix の優先順は `meta.sets` の並び | #73 §2-5 の流儀。#153 で決めた並びと揃う |
| D3 | terms のキー9つ（`aria` は基語・`devoted` は `devoted to …` を含む・`unlockable`） | 既存の `omen` / `charge` / `sheen` と同じ「基語キー＋`jp` にカウンター名」の型。`unlock` ではなく `unlockable` にしたのは、`unlocks the Song deck`（Casella Lv1）を用語として拾わないため（そちらは `song deck` で拾える） |
| D4 | `Lineage` 系・`Aenean Progression` は terms に足さない | 既存 `lineage` が拾う／#73 §2-2 で形容詞は入れないと決定済み |
| D5 | フィナーレの区切り記号は `**フィナーレ**——` | 同じ能力語ハーモナイズの既訳多数派 |
| D6 | バッチ1 は 12-05 のスナップショットのまま回す（取り直さない） | HEAD がこのスナップショットから作られていることを実測した＝手順0が0件で始められる。発売前の英文の直しは #146 の cron が拾う |
| ~~D7~~ | ~~バッチ2の着手は 12-11 の cron を取り込んでから~~ ⚠️ **1.5 で取り消し → D13** | （旧理由）新規カードのページを cron（解禁）と和訳の両方が書き換えるので、先に取り込まないと rebase で衝突する |
| D8 | `meta.subtypes` / `meta.types` の訳語（#153）は変えない | 訳文と一致させられる（ソングカード・プログラムカード）。ユーザー了承は「直してよい」であって「直す」ではない |
| D9 | MELODY の訳文は「メロディ」（既訳多数派）。`meta.subtypes.MELODY`（旋律）は触らない | 既訳の実績優先（§6-1）。辞書との不一致は既存の状態で、本件の範囲外（§12） |
| D10 | ⭐ **1.3**: `the copied card` は「**コピー元のカード**」に揃え、**バッチ1の公開前**に直す（追補 1B′） | 英語は `copy a Song card … activate that copy … turn the copied card face up`＝**コピーされた（元の）カード**。表向きになるのはソングデッキに残る元のカードで、`face up … in your Song deck` を数える効果が**少なくとも9枚**（`amped-bandmate` `angel-in-disguise` `coruscant-iem` `half-angels-echo` `let-my-thunder-be-heard` `shockbreaker-escort` `thunderbolt-oratorio` `vitrifying-ballad` `voxilis-finale-ultimo`）＝**読み違えるとソングデッキの仕組みを取り違える**。terms の desc（18ページに出る）は既に「コピー元の」なので、**訳文5箇所を直すほうが波及が小さい**（desc を直すと18ページ＋`translations.js`）。公開後に直すと、12-11 前の公開版で同じページに2通りの表現が並んだまま残る。⭐ **該当は12-05 のスナップショットで5枚・全部バッチ1**（後続バッチには無い） |
| D11 | **1.3**: 参考1（`beatrice-master-directive` のコスト句のコロンの後の空白）も 1B′ で直す | 画面上の害は無い（`</strong>` で閉じて描画される）が、既訳の多数派 `：** ` 827件に揃う。1B′ で `cbl.js` を触るので**追加の波及は1ページだけ**。バッチ1の新規訳で空白なしはこの1件だけ（`git diff 6514d06f^ 9f7ef706 -- data/tl/` で確認） |
| D13 | ⭐ **1.5**: **バッチ2・3 は 12-05 の固定スナップショットのまま今から着手**（ユーザー決定 2026-12-06）。12-10 までに公開できればバッチ1と同条件。**12-11 以降の公開は push 前に §7-4**（取り直し→再生成→宣言→隔離ツリー2本で測り直し）。**バッチの途中では取り直さない** | 訳文はスナップショットに依存しない。旧 D7 が避けたかった rebase の衝突は、**push 前に1回だけ cron 側を取って再生成する**（§7-4）ことで、訳文を失わずに解消できる。⭐ いまの HEAD と 12-05 のスナップショットの整合は 1.5 で実測（§8-4・手順0＝0件） |
| D14 | ⭐ **1.5**: **公開の判断は「レビュー合格＋設計確認で問題なし」ならリードが承認・push**（ユーザーの事前指示 2026-12-06）。**設計担当は承認しない** | issue #154 のリードのコメント（2026-12-06）。バッチ1もこの形で公開した |
| D12 | **1.3**: Q4（`voxilis-finale-ultimo` の訳名が中核語「フィナーレ」を含む）は**対応不要** | 自ページは名前を潰してから判定するので誤爆しない（レビューが `jpOnly []` を再現）。訳名は §5-4・U4 案A どおり。⭐ **後続サブバッチの V6-b（jpOnly）で見続ける**——この名前を「」で引用する訳文が出て `finale` の jpOnly に載ったら、そのサブバッチの確認事項として上げる |
| D15 | ⭐ **1.6**: 2A の確認事項1〜4・レビューの参考1〜3は §5-4・§6-5 の規則として確定。**ユーザー確認は要らない** | いずれも**既訳の実測（多数派・PRD）で機械的に決まる**か、**1枚にしか出ない名前の創作的な訳出**（§4-3 の委任範囲）。新しい用語・固有名詞の定訳を決めたものは無い |
| D16 | ⭐ **1.6**: 2A の3箇所（参考1〜3）は **2B の前の別コミット「追補 2A′」で直し、2A′〜2D をまとめてレビュー**する（2B のコミットに混ぜない） | ①2A は未公開なので**バッチ2の公開前に直れば足りる** ②別コミットにすると **2B の期待値（57）が変わらず**、2A′ の5ファイルも独立に検証できる（混ぜると 2B が 58 になり §8 を書き換えることになる） ③1B′ と同じ形＝手順がもう確立している |
| D18 | ⭐ **1.7**: 2B の Q2（`auxiliary-power`＝補助電力・`cafe-host`＝カフェの案内係）と Q3（`charon-limbus-operator`＝カロン、リンボの渡し守・`bianca-opulent-portress`＝ビアンカ、豪奢なる門番・カスケード `*Disabling consciousness...*`＝「*意識を無効化中……*」）は**そのまま** | Q2: §5-4 ①（同じ英単語の既訳に揃える）は**同じ意味で使われている場合**の規則。既訳の Power（見出した力・圧倒的な力）は能力の意味、Host（三月ウサギ、まだらの宿主）は茶会の主の意味で、本件の電源・接客とは意味が違う＝揃えると誤訳になる。Q3: いずれも1枚にしか出ない名前・文言で §4-3 の委任範囲。カロンは神曲でアケローンの渡し守で、`Operator` の「（渡し舟の）運航者」の意味とも合う。`Portress` は女性の門番。カスケードの文言は進行表示の体裁（`...`＝「……」）で意味も合う（`Disable` の既訳は無い。既訳の「無効化の鏡／ランタン」は `Nullifying` の訳で、衝突はしない） |
| D17 | ⭐ **1.6**: 2A の確認事項3（`wake up`＝ウェイクアップする／`can't wake up`＝アウェイクにならない）は**そのまま** | `wake up` は全体では「アウェイクにする」と割れているが、**PRD 系は 8 対 0 でウェイクアップ**（§6-1）。`can't wake up` は 7/11 で多数派 |
| D19 | ⭐ **1.8**: `ignitive-synthwright` の「ハーモニーおよび／またはメロディ」は「**ハーモニーまたはメロディ**」に揃える（レビューの確認事項2） | §6-5 の「同じ英文」で見ると `Harmony and/or Melody` の既訳は `zena-echo-weaver` の1件（および／または）だが、⭐ **訳し分けを決めているのは接続の `and/or` であって名詞ではない**。接続の型で見ると「または」**37 対 2**、名詞の対で見ても「ハーモニーまたはメロディ」**22 対 1**（`Harmony or Melody` の既訳）。1件の前例に合わせると本件の訳だけが少数派に寄る。既訳の実測で機械的に決まる＝**ユーザー確認不要**（D15） |
| D20 | ⭐ **1.8**: 公開済みの 1A `beatrice-program-architect` も**追補 2D′ の同じコミットで直す**（レビューの確認事項1） | ①直さないと、`and/or` を「両方またはいずれか」と訳す既訳が**本件の公開済み1枚だけ**残る（M1-1 で揃えた3枚と同じ英文 `from your hand and/or memory`） ②同じ `cbl.js`・波及はカードページ1枚＝**V26 で7件**（含めないと6件）③意味は同じで文面だけの揃え＝**公開済みでも直してよい種類**（D16 の「公開前に直れば足りる」は未公開分の話で、公開済みを残せという意味ではない）④バッチ2の公開と同じ push で出るので、**利用者からは「バッチ2の公開で揃った」1回の変化**に見える |
| D21 | ⭐ **1.8**: `zena-echo-weaver`（PRD・`prd.js`）の「および／または」は**本件では直さない** | 本件（cantabile の和訳）の範囲外のファイル＝M7。意味は正しく、利用者の害は「1枚だけ言い回しが違う」に留まる。⭐ **単独では起票しない**——**次に `prd.js` を触るタスク**で §6-5 の表に合わせる（§12 に記録） |
| D22 | ⭐ **1.10**: `master-cerebral-equalizer` を「手札とメモリーを合わせた**カードのうち、7枚を除くすべてを選び**」に直す（バッチ3レビューの C1）。`aenean-repudiation`（`prd.js`・公開済み）は**揃えない** | ①英語 `chooses all but seven` は「7枚を**残して**残りを全部選ぶ」。1.8 の §6-5 が指示した「7枚になるまでカードを選び」は、**選んでも手札の枚数が減らない**ので「7枚選ぶ」とも読め、**意味が逆になりうる**（利用者が対戦で取り違える種類） ②「N を除くすべて」は `all but N` の既訳の型（`fated-keepsake` `water-barrier` ほか計5件が「N点を除く(いて)すべて」）＝**新しい訳語の決定ではなく既訳の型の適用**＝ユーザー確認不要（D15） ③`aenean-repudiation` は動詞が「捨てる」で、捨てるたびに枚数が減るので「7枚になるまで捨てる」に曖昧さが無い。範囲外のファイル（M7）でもあり、直す理由が無い ④§6-5 の例外行は動詞で2つに分けた（1.8 の指示が原因＝設計担当の書き誤り） |
| D23 | ⭐ **1.10**: M1-1〜M1-3 は本件の256枚の中だけ直す。範囲外の少数派（`トークン・コピー` rec-brv・dtr・mrc・dtr-1st の4／`オートマトン・アライ` mrc-alter 4・prd 1／`トークンでない` rec-brv・prxy の2）は**直さない** | D21 と同じ（範囲外のファイル＝M7・意味は同じ）。⭐ 単独では起票しない。§12 に記録 |

## 11. ユーザーの確認結果（✅ 1.1・2026-12-05）

⭐ **下表の「既定」列は 1.0 の案。結果は「決定」列が正。**

| # | 問い | 既定（1.0 の案） |
|---|---|---|
| **U1** | **terms 9語の中核語**（§5-1 の表）。⚠️ **中核語は訳文のゲートなので、公開後に変えると全訳文の字面を直すことになる** | 表のとおり。とくに迷う2つ: **K6 `devoted`** = 案 **ディヴォーテッド**（既訳の状態語 `ディスタント` `ハインダード` `エフェメラル` と同じカタカナ）／代案 **帰依**（「あなたがファウストに帰依しているなら」と読みやすい）。**K4 `on premiere`** = 案 **初演時**（`登場時` と同じ形）／代案 プレミア時 |
| **U2** | **Casella の読み** | ✅ **カセラ**（1.0 の既定「カゼッラ」は不採用） |
| **U3** | **Kizuna AI ほか固有名詞**（§5-3） | **キズナアイ**（公式表記）・ファウスト・ガニエダ・エレクトラ・ヴォクシリス |
| **U4** | **SONG の曲名7枚の訳し方**（§5-4） | **案A: 意味のある句は和訳・造語と音楽用語はカタカナ** |
| **U5** | **`Protocol/…` 19枚の訳し方**（§5-4） | **案A: 「プロトコル／アウェイクン」（カタカナ音写）** |
| **U6** | チャンピオン10枚の名前（§5-2） | 表のとおり |

| # | ✅ 決定 |
|---|---|
| U1 | **既定案のまま**。ただし `casella sings` だけは U2 に従い **「カセラが歌う」**。K6 は **ディヴォーテッド**・K4 は **初演時** |
| U2 | **カセラ** |
| U3 | 既定案のまま（キズナアイ・ファウスト・ガニエダ・エレクトラ・ヴォクシリス） |
| U4 | **案A**（意味のある句は和訳・造語と音楽用語はカタカナ） |
| U5 | **案A**（「プロトコル／アウェイクン」＝すべてカタカナ・全角スラッシュ） |
| U6 | 既定案のまま（ただしカセラ3枚は U2 に従う） |

#### ⏳ 1.2 で追加したユーザー確認（1A の確認事項から）

| # | 問い | 設計担当の推奨 | 影響 |
|---|---|---|---|
| **U7** | **`Active Memory` を terms の10語目に足すか**（中核語「アクティブメモリー」） | ⭐ **足す・サブバッチ 1B で**。理由: ①リマインダー文つきのキーワードで新規13枚に出る（K1〜K9 と同じ条件）②同系の既存 `floating memory`（フローティングメモリー）が terms にある ③**1B で足せば、公開されるバッチ1の中で `cpu-bot` と `casellas-poise` の用語解説が初めからそろう**（2A で足すと、バッチ1の公開から2A の公開まで2枚だけ用語解説が欠ける）④後続サブバッチの期待値は変わらない（§8-1 で実測） | **1B のファイル集合が 45 → 58**（§8-1）。足さない場合は 1B は 45 のまま |
| **U8** | **`Virgilian Prime` の訳** | ⭐ **ウェルギリウス・プライム**（`Virgil` の既訳「ウェルギリウス」＋同じ製品名の型「プログラマティカ・プライム」。読んで Virgil の名だと分かる）／代案 **ウェルギリアン・プライム**（`Aenean`→「アエネアン」型の形容詞音写） | **1B に影響しない**。3B までに決まればよい（代案なら 3B で `protocol-virus` の引用も直す） |

#### ⏳ 1.7 で追加したユーザー確認（2B の確認事項 Q1 から）

| # | 確認すること | 推奨（設計担当） | 影響 |
|---|---|---|---|
| **U9** | **`Exalted Resonance` の訳語と、terms の11語目に足すか** | ⭐ **訳語「エグザルテッド・レゾナンス」・terms に足す**。理由: ①**キーワードはカタカナ音写が既訳の型**（`Advanced Imbue`＝アドバンスド・インビュー（`rdo.js` 5件）・`Spirit Dissonance`＝スピリット・ディソナンス（U1）・`Aenean Progression`＝アエネアン・プログレッション）。「共鳴」は既訳でカード名（共鳴のフーガ・共鳴宝珠 ほか）に使われており、キーワードと区別できなくなる ②中黒は「エレメント名＋名詞」の `アドバンスド・インビュー` に倣う ③**足さないと画面が誤解を招く**: いま（2B 後）の `divergent-horizon` は本文の「**エグザルテッド**・レゾナンス」の前半だけがハイライトされ、用語解説には**エレメントの「エグザルテッド（Exalted）」しか出ない**＝キーワード名が「エグザルテッド」であるかのように見える（実測）。足すと長い中核語が優先され「エグザルテッド・レゾナンス」全体がハイライトされ、用語解説に2行（レゾナンスとエレメント）が並ぶ ④K10 と同じ条件（リマインダー文つきの新キーワード・新規カードだけに出る） ⑤波及が小さい（4ファイル・後続の期待値は不変＝§9-6）。代案: **(b) 足さない**（訳文は「エグザルテッド・レゾナンス」のまま・3枚のリマインダーで意味は読める）／**(c) 訳語を「エグザルテッドレゾナンス」（中黒なし）**——既訳の中黒の有無は割れている（`アドバンスドエレメント` は無し）が、キーワード2語の型は上の3例とも中黒あり | **足す**: 追補 2B′ で4ファイル（§9-6）。訳語が推奨と違えば `divergent-horizon` の訳文も直す（＋`data/tl/cbl.js` `data/tl-effects.json` の2ファイル＝6ファイルの見込み。そのときは開発担当が `expect` で測る）／**足さない**: 何も変わらない。⭐ **どちらでも 2C は待たずに進めてよい**（3枚とも 2C に無い）。2D（`salvation-in-ruin`）・3A（`statius-absolving-keeper`）は決まった訳語で書く（未決なら仮の「エグザルテッド・レゾナンス」で書き、決まったら直す） |

### 未決事項（実装には影響しない）

- バッチ2・3 の公開日（⭐ 1.5: できれば 12-10 まで。公開の判断はリード＝D14）
- ~~12-11 の cron が遅れ・欠けた場合のバッチ2の着手~~（1.5 で不要。§7-4 は cron の有無ではなく push の日付で適用する）

## 12. このバッチに混ぜないもの・派生候補

| 項目 | 扱い |
|---|---|
| `terms.marked` の `desc` が「そのユニットの状態」と書いている（今回の `devotions-guidance` は `Target object becomes marked. (Objects stay marked …)`） | ⚠️ **本件では直さない**（既存の terms を言い換えない）。訳文は英語どおり「オブジェクト」と書く。⭐ **派生候補**（#140 のトゥルーサイトと同型）——起票は承認時に判断 |
| `meta.subtypes.MELODY`＝「旋律」と訳文の「メロディ」31件の不一致 | 本件では直さない（D9）。⭐ **派生候補** |
| ⭐ 1.8: `zena-echo-weaver`（PRD）の「ハーモニー**および／または**メロディ」——§6-5 の `and/or` 行（「または」37）の唯一の取り残し | ⚠️ **本件では直さない**（D21）。**次に `prd.js` を触るタスクで揃える**（1文字列・カードページ1枚＋`tl-effects.json`＋`prd.js`） |
| ⭐ 1.10: 範囲外の少数派の文面（`トークン・コピー` 4・`オートマトン・アライ` 5・修飾語の `トークンでない` 2。ファイルは D23） | ⚠️ **本件では直さない**（D23）。それぞれのファイルを次に触るタスクで §6-5 の表に合わせる |
| #149（区切り記号）・#145（TRANSLATION.md） | 本件では統一しない（§6-1・§6-3） |
| 英語効果文の変化（`英文変化` issue） | 本件のバッチとは別コミットで扱う（§7-3） |

⭐ **1.11: 起票の要否の推奨は §13-7-d**（marked の解説文と MELODY の訳語は**新規起票を推奨**／範囲外の少数派と `zena-echo-weaver` は**新規起票せず #149 に追記を推奨**）。

---

## 13. バッチ1 の設計確認（1.3・2026-12-06・設計担当）

| 観点 | 結果 | 根拠 |
|---|---|---|
| 範囲（付録A の58 slug・§8-1 の 1A 76／1B 58） | ✅ | レビューの V2・V8（集合一致）。U7＝足す の行を採った |
| ユーザー確認済みの訳語 U1〜U8 | ✅ | terms 10語の `jp` が §5-1 の表と一致（`data/translations.js`）。カセラ・ウェルギリウス・プライムほかはレビューの全58枚照合 |
| 中核語のゲート（§5-1-c） | ✅ | V6-a（訳のあるページの本文ハイライト0が無い）・V6-b（10語とも jpOnly 空・注入で検出できることも確認） |
| 生成物の同期・ドリフト | ✅ | レビューの M4（3ツリーで再生成し差分は `updatedAt` だけ） |
| 参考2（コピーした／コピー元の） | ⚠️ **公開前に直す**（D10・追補 1B′） | 意味の取り違えがありうる（D10） |
| 参考1（コロン後の空白） | 1B′ で直す（D11） | 表記の統一のみ |
| Q4（ヴォクシリス・フィナーレ・ウルティモ） | 対応不要（D12） | 後続の V6-b で監視 |

⭐ **バッチ1の公開は 1B′ のレビュー合格・ユーザー承認の後**（12-11 より前という §7-3 の条件は変わらない）。

### 13-1. 追補 1B′ の設計確認（1.4・2026-12-06・設計担当）

| 観点 | 結果 | 根拠 |
|---|---|---|
| D10（「コピー元のカード」に揃える・5箇所） | ✅ | レビューの V13・V14・D10 照合（`copied card` を持つ英文はちょうど5枚・すべて置換済み・波及なし）。設計担当も `data/tl/` のバッチ1の7ファイルで `コピーした` **0件**を確認 |
| D11（コスト句のコロン後の空白） | ✅ | V14（beatrice 1件）。設計担当も同7ファイルで `：**` の直後が空白・引用符・改行以外の箇所 **0件**を確認＝同型の取り残しなし |
| 範囲・ドリフト | ✅ | V12（10件で集合一致）・M4（親/HEAD の隔離ツリー2本とも `updatedAt` 1行だけ） |
| 指標の不変 | ✅ | V15。設計担当も作業ツリー（＝HEAD・未コミット0）で `validate` exit 0 |

⭐ **公開前に直す点は無い**。**最終承認はユーザー**（設計担当は承認していない）。

**push の段取り（§7-2 の補足・2026-12-06 実測）**: origin は cron の `5c71f453`（大会データ自動更新 2026-12-06・7ファイル）が1つ先行している。⭐ **バッチ1側の変更ファイルとの交わりは0**、⭐ **新規大会 72875 のデッキに58 slug は1枚も無い**（大会ページの訳の焼き込みに影響しない）ので、`git pull --rebase origin main` は**衝突しない見込みで、再生成も要らない**。⚠️ rebase 後に `npm run validate` exit 0 を確かめてから push する。到達確認の判別子は**公開前のコミットとの差で選ぶ**。⚠️ **新規カードのページは cron が英語のまま既に公開している**（`cards/casellas-prelude/index.html` は origin に在る）ので **404→200 は使えない**。⭐ 例: 同ページの `grep -o 'カセラのプレリュード' | wc -l` が **origin 0 → ローカル 10**、`コピー元のカード` が **0 → 2**（2026-12-06 実測・基準は `origin/main`＝`5c71f453`）。素のURLとキャッシュ回避クエリを並べて全数一致まで反復する。

**バッチ2の着手**: ⚠️ **1.5 で改訂**——12-11 を待たず、12-05 固定のまま §7-3 の「各バッチの着手前の手順」で 2A から（下の旧記述は取り消し）。~~12-11 の cron（遅れうる）が main に push したのを `gh run list` で確かめてから pull → スナップショットを取り直す → 固定 → 手順0。~~⚠️ 12-11 以降に `英文変化` の issue が来たら、バッチ1の58枚の和訳を見直す（本 issue とは別コミット・§7-3）。

---

### 13-2. サブバッチ 2A の設計確認（1.6・2026-12-06・設計担当）

| 観点 | 結果 | 根拠 |
|---|---|---|
| 範囲・期待値（付録A A-2A の35・§8-1 の47） | ✅ | レビューの V2・V8（47/47 で集合一致）・M4（親/HEAD の隔離ツリー2本とも `updatedAt` 1行だけ） |
| §5-4 の語族（Protocol・コグノイド・イーヴィルクロウ・Droid 系・サーヴィター・ネオス・エッセンス・オートマトンアライリンク） | ✅ | レビューの全35枚照合。Protocol は バッチ1の2枚と並んで「プロトコル／」13件 |
| 確認事項1（一般語のカード名） | ✅ そのまま | §5-4 に基準を明文化。2A の名前は既訳の幅の中で、同じ英単語の既訳（バードロイド・焼却の・徘徊者・監督者・ボット・スライム）とも揃っている（B-3 で確認） |
| 確認事項2（エッセンス蓄積機／収穫機） | ✅ そのまま | Essence＝エッセンスは既訳の多数派。Harvester の既訳は型番の機械名（ハーヴェスターMk II）と人（血の収穫者）で、一般名の機械「収穫機」と衝突しない |
| 確認事項3（wake up / can't wake up） | ✅ そのまま（D17） | §6-5 の表 |
| 確認事項4・参考3（タウントのリマインダー） | ⚠️ **直す**（2A′） | 同じ英文の既訳4件の形（主語なし）に揃える |
| 参考1（`rocketflare-drone`） | ⚠️ **直す**（2A′） | 34 対 1 |
| 参考2（`essence-harvester`） | ⚠️ **直す**（2A′） | 7 対 0 |
| 所見「同じ英単語の既訳に揃える」の明文化 | ✅ | §6-5・§5-4 |

⭐ **2A は公開しない**（§4-2）。**2A′ → 2B → 2C → 2D** を `実装待ち` で進め、2A′〜2D をまとめてレビューする。⚠️ 承認・公開は 2D の後にリード（D14）。

### 13-3. 2A′・2B の進捗の確認事項への回答（1.7・2026-12-06・設計担当）

⚠️ **2A′・2B はまだレビューを通っていない**（2D の後にまとめてレビュー＝D16）。ここは**開発担当の確認事項への回答だけ**で、設計確認ではない。

| 確認事項 | 回答 |
|---|---|
| **Q1** `Exalted Resonance` | ⏳ **U9 としてユーザーに確認**（§11）。推奨は「エグザルテッド・レゾナンス」・terms に足す。⭐ **漏れた理由と全256枚の洗い直し**は §2-3-a（新規の漏れはこの1語だけ）。⭐ **2C は待たずに進めてよい**。足すと決まったら**追補 2B′（§9-6・4ファイル）**を次のサブバッチの前に別コミットで |
| Q2（補助電力・カフェの案内係） | ✅ **そのまま**（D18） |
| Q3（カロン、リンボの渡し守・ビアンカ、豪奢なる門番・意識を無効化中……） | ✅ **そのまま**（D18） |
| 仮の訳文（`divergent-horizon`） | ✅ キーワード名は推奨と同じ。リマインダー「他のプレイヤーがエグザルテッドエレメントを有効にしている限り、このカードのエグザルテッドのエレメント条件を無視してプレイしてよい。」は、既訳の「エレメント条件を無視してプレイしてよい」（2件）・「〜エレメントを有効にしている限り」に揃っている＝**2D・3A もこの形で書く**（`statius-absolving-keeper` はキーワード行なのでリマインダーは付けない＝英語どおり） |

### 13-4. 2A′〜2D のレビュー不合格（M1-1）の確認事項への回答（1.8・2026-12-06・設計担当）

⚠️ **承認ではない**（再レビューの前）。レビューの判定（2026-12-06・M1-1 のほかは全項目合格）を受けて、**確認事項2つに回答し、修正の範囲を確定した**。

| 確認事項・参考 | 回答 |
|---|---|
| **確認事項1**（M1-1 を直すと公開済みの 1A `beatrice-program-architect` だけが「両方またはいずれか」で残る） | ⭐ **直す。追補 2D′ の同じコミットに含める**（D20・§9-7） |
| **確認事項2**（参考1 `ignitive-synthwright` の「および／または」） | ⭐ **「または」に揃える**（D19）。同じコミット |
| 全数の確認（依頼） | ⭐ 訳済み全カードの英文から `and/or` を全部拾った（**45箇所**）。「両方またはいずれか」は **4箇所＝M1-1 の3＋beatrice**、「および／または」は **2箇所＝ignitive＋`zena-echo-weaver`（PRD・範囲外＝D21）**。**バッチ1・バッチ2の中にほかの取り残しは無い**。未訳（バッチ3）の `and/or` は **5箇所／4枚**で、§6-5 の表に行き先を書いた（3A `avatar-of-harmonia` ×2・`lesser-boon-of-suited`・`master-cerebral-equalizer`（合わせて型）／3B `virgilian-prime`（3つの列挙）） |
| 参考2（`any amount of … cards`＝「任意の枚数」と「好きな枚数」） | **直さない**。既訳が「好きな数」14／「任意の枚数」7／「任意の数」7／「好きな枚数」1 と割れ（レビューの実測）、**定型句の多数派が決まらない**（§6-5 の「割れている」）。どれも意味は同じ |
| 参考3（`aenean-immolation`「1つ」・`veltech-technician`「あなたは」） | **直さない**。件数が小さく（3 対 1）意味も同じ |
| 参考4（`windswept-slash` の英文の誤植らしき語順） | **そのまま**。英文が直れば `英文変化` の cron で分かる |
| 設計書の細部（§5-4 の表の `Pocket Incinerator` が「3B」） | 付録A（2D）が正。表の注記は実装に影響しない（訂正は次の改版で拾う） |
| 開発担当の Q1〜Q8（委任範囲の仮訳） | ✅ **そのまま**（レビューの所見どおり。いずれも既訳の幅の中） |

- ⭐ **新しい訳語の決定は無い**（「または」「合わせて」「・列挙」はどれも既訳の多数派・前例）＝**ユーザー確認は要らない**
- ⭐ 再レビューで見るのは **§9-7 の V26〜V29 と、2A′〜2D の判定から変わっていないこと**（修正は5文字列だけ）

### 13-5. バッチ2全体の設計確認（1.9・2026-12-06・設計担当）

⚠️ **最終承認ではない**（D14: 承認・push・ラベルの片付けはリード）。ラベルは `設計確認待ち` のまま返す。

| 観点 | 結果 | 根拠 |
|---|---|---|
| 範囲（付録A A-2A〜A-2D の141 slug） | ✅ | `git diff --name-only origin/main..HEAD -- cards` の slug から付録Aの141を引くと **追加6枚だけ**（`beatrice-master-directive` `powercell` `protocol-refactor` `delicious-pastry` `statius-absolving-keeper` `beatrice-program-architect`）＝§8-1 の 2A〜2D の「追加」・§9-6（2B′）・§9-7（2D′）の和と一致。141 のうち欠けは **0** |
| 配信物の集合 | ✅ | `docs/` 以外 **158ファイル**＝カード147・セット5（cbl cbl-1st pd-hmo pd-sky rec-mst）・data 6（`tl/cbl.js` `tl-names.json` `tl-effects.json` `en-effect-baseline.json` `card-meta-index.json` `translations.js`）。大会・`index.html`・`sitemap.xml` は **0**（§8-1「発売前は 0 が正」） |
| 指標（§8-2 の「バッチ2 後」） | ✅ | 作業ツリー（＝HEAD・未コミット0）で `validate` exit 0・`en effect baseline in sync — 2739件（訳 2739 / 基準 2739）`・`meta.subtypes covers all subtypes — 161種`・`card term highlights up to date — 2791 ページ / 2813 節`（不変）。🚫 は origin・HEAD とも **262**（発売前・V9） |
| U1〜U9 | ✅ | U9: terms の `exalted resonance` は「エグザルテッド・レゾナンス（Exalted Resonance）」・`divergent-horizon` `salvation-in-ruin` の訳文が中核語の字面とリマインダーを §13-3 の形で持つ。レビューの全141枚照合（2A・2A′〜2D の2回）を採る |
| §6-5（同じ英文・同じ英単語の既訳の多数派） | ✅ | 設計担当が `tl-effects.json` で後続該当を直接確認: 起動コスト軽減＝`twirling-performer`「起動コストが(3)少なくなる」／`wake up`＝`condense-aura` `leviathan-irruption` `mechanized-showdown`「ウェイクアップする」／`can't wake up`＝`aenean-frostbite` `twinsicle`「アウェイクにならない」／タウント＝`veltech-salesperson`（主語なしの4件の形）／`and/or`＝`cbl.js` に「両方またはいずれか」「および／または」**0**（2D′）。（`wavelength-projector` `breezy-consonance` はバッチ3） |
| §6-2 フレーバー・§6-3 括弧 | ✅ | `data/tl/cbl.js` に `flavor` **0**・全角 `［` **0**・`カゼッラ` `コピーした` **0** |
| 開発担当の Q1〜Q8（委任範囲の仮訳） | ✅ **そのまま**（§13-4） | レビューの所見どおり既訳の幅の中 |
| レビューの参考2〜4 | **直さない**（§13-4） | 変更なし。2D′ の再判定でも手が付いていないことをレビューが確認 |

⭐ **公開前に直す点は無い**。

#### 13-5-a. push 時の注意（リード向け・2026-12-06 実測）

- ⭐ **§7-4 は不要（12-10 JST までに push する限り）**。今日は 2026-12-06。⚠️ **push が 12-11（JST）以降にずれたら §7-4 を挟む**（cron の有無ではなく push の日付で判断）
- ⭐ **cron の先行は無い**: `git fetch origin` 後 `HEAD..origin/main` **0件**（origin/main は `3fafbb24`＝バッチ1の公開時のまま。12-06 00:29Z の cron run は緑だが、新規大会が無くコミットしていない＝#147 W1）。⚠️ **push 直前にもう一度 `git fetch origin`** し、先行していれば `git pull --rebase origin main`。⭐ **cron が触るのは大会データだけの見込み**（発売前・12-05 固定のまま）で、本件の変更ファイル（カード・セット・`data/tl*`・索引・`translations.js`）と交われば止めて開発担当に §7-2 の手順で解かせる。rebase したら `npm run validate` exit 0 を確かめてから push
- ⭐ **一緒に出るもの**（`git diff --stat origin/main..HEAD -- . ':(exclude)docs/*'` ＝ **158 files**）: バッチ2の7コミット（2A・2A′・2B・2B′・2C・2D・2D′）だけ。⚠️ **公開済み 1A の `beatrice-program-architect` の文面修正（「手札とメモリーの両方またはいずれかから」→「手札またはメモリーから」）を含む**（D20。意味は同じ・文面だけ）／⚠️ **未訳のバッチ3のカード `statius-absolving-keeper` のページも変わる**（terms `exalted resonance` の用語解説が英語ページに出る＝2B′・§9-6 どおり）。ほかは設計書（`docs/`・非配信）
- ⭐ **到達確認の判別子**（⚠️ **新規カードのページは origin に英語版が既に在るので 404→200 は使えない**。⭐ 値は `git show origin/main:<path>` と `git show HEAD:<path>` を `grep -o <語> | wc -l` で数えた。本番は末尾スラッシュの URL で測り、**ローカル（HEAD）の値と一致**で判定する）:

| ファイル（本番 URL） | 語 | origin/main（公開前） | HEAD（期待） |
|---|---|---:|---:|
| `cards/twinsicle/index.html`（`/cards/twinsicle/`） | `ツインシクル` | 0 | **24** |
| `cards/veltech-salesperson/index.html`（`/cards/veltech-salesperson/`） | `ヴェルテック` | 0 | **12** |
| `cards/beatrice-program-architect/index.html`（`/cards/beatrice-program-architect/`） | `両方またはいずれか` ／ `手札またはメモリーから` | 4 ／ 0 | **0 ／ 3** |
| `sets/cbl/index.html`（`/sets/cbl/`） | `cp-en-inline` | 37 | **178** |
| `data/translations.js`（`/data/translations.js`） | `エグザルテッド・レゾナンス` | 0 | **1** |
| `cards/statius-absolving-keeper/index.html`（`/cards/statius-absolving-keeper/`） | `エグザルテッド・レゾナンス` | 0 | **1** |

  - ⚠️ **素の URL とキャッシュ回避クエリ付きを並べ、全数一致するまで反復**（1回目の旧版は未反映の証拠にならない）

#### 13-5-b. バッチ3（3A・3B）への段取り

1. push・本番到達の確認の後、**リードが `設計確認待ち` を外して `実装待ち` を付ける**（⚠️ issue はクローズしない。`push待ち` を付けたならそれも外す）
2. 開発担当は §7-3 の「各バッチの着手前の手順」から（`push待ち` 空・`git fetch`・cron が `cards/` 等を動かしていないか・スナップショットは **12-05 固定 `2026-12-05T11:31:50.666Z`**（§7-4 を経ていればその値）・手順0＝0件）→ **3A → 3B を各1コミット**→ まとめて `レビュー待ち`（§4-2）
3. ⭐ **§6-5 の表の後続該当を守る**: 起動コスト軽減＝`wavelength-projector`／`wake up`＝`breezy-consonance` `emboldened-cadet`（タウントは「骨格＋差分」）／`and/or`＝3A `lesser-boon-of-suited`・`avatar-of-harmonia`（「または」）・`master-cerebral-equalizer`（**「手札とメモリーを合わせて」**）・3B `virgilian-prime`（**「手札・メモリー・墓地から」**）／`statius-absolving-keeper` はキーワード行なのでリマインダーを付けない（§13-3）／`Virgilian Prime`＝ウェルギリウス・プライム（U8）
4. ⚠️ **バッチ3 の実装中に 12-11 を越えても途中で取り直さない**（§7-3）。**push が 12-11 以降なら §7-4**（発売日を越えるので 🚫 の解除と大会ページの増加を宣言する）。完了条件は `和訳あり2791`（§8-2）

### 13-6. バッチ3 のレビュー不合格（M1-1〜M1-3）と C1 への回答（1.10・2026-12-06・設計担当）

⚠️ **承認ではない**。ラベルは `実装待ち` のまま（差し戻し1往復目）。

| 項目 | 判断 | 根拠（設計担当の実測・12-05 スナップショット・HEAD `817fc3b0`） |
|---|---|---|
| **C1** `master-cerebral-equalizer` | ⭐ **直す**: 「自分の手札とメモリーを合わせた**カードのうち、7枚を除くすべてを選び**、それらを好きな順番で自分のデッキの一番下に置く」（D22） | 英語は `Each player chooses all but seven cards from their hand and/or memory and puts them on the bottom of their deck in any order.`。「7枚になるまで選ぶ」は「7枚選ぶ」と読める（**指示した 1.8 の §6-5 の誤り**）。`all but N` の既訳は5件すべて「N を除く(いて)すべて」の型＝その型を当てるだけで**新しい訳語の決定ではない**。レビュー案「7枚を残して残りすべてを選び」も意味は正しいが、既訳の型に寄せた |
| C1 の前例 `aenean-repudiation`（`prd.js`・公開済み） | **揃えない**（D22） | 英語は `discards all but seven …`、既訳は「…合わせて7枚になるまでカードを**捨てる**」。捨てるたびに枚数が減るので曖昧さが無い。§6-5 の例外行を動詞で2つに分けた |
| **M1-1** `token copy` | ✅ 指摘どおり「トークンコピー」 | 本件256枚で `トークン・コピー` は `machine-replicator` `protocol-duplication` の**2枚だけ**（他は `enthusiastic-concertgoers` `twinsicle` が「トークンコピー」） |
| **M1-2** `Automaton ally` | ✅ 指摘どおり「オートマトンのアライ」 | 本件256枚で `<カタカナ>・アライ` は `machine-replicator` の**1箇所だけ**（「〜のアライ」は17枚）。`トークン・<カタカナ>` も上の2枚だけ |
| **M1-3** `non-token` | ✅ 指摘どおり「非トークンの」 | 本件256枚で英語に `non-token` を持つのは `greater-boon-of-pyric-renewal` の**1枚だけ**（2箇所）。`トークンでない` を含むもう1枚 `enthusiastic-concertgoers` は英語が `isn't a token`（述語）＝**別の型で正しい**。既訳の「非トークン」5件はすべて「非トークンの◯◯」 |
| 同型の取り残し（バッチ1〜3の全256枚） | ⭐ **上の4枚以外に無い** | 付録Aの256 slug の `tl-effects.json` を `トークン・コピー` `コピー・トークン` `トークンのコピー` `<カタカナ>・アライ` `トークン・<カタカナ>` `トークンでない` `トークン以外` で全数検索。範囲外の少数派は直さない（D23） |
| 実装報告の Q1〜Q4・`sound-barrier`・参考1/2 | ✅ **レビューの所見どおり**（変更なし） | Q1（ディヴァインレリックのリマインダー）は 5 対 3 で多数派が決まっている＝§6-5 の範囲内 |

- ⭐ **ユーザー確認は要らない**（いずれも既訳の多数派・既訳の型の適用＝D15）
- ⭐ 修正は **追補 3B′ の1コミット・4エントリ6箇所**（§9-8）。変わるファイルは **8件**（V30）
- ⭐ 再レビューで見るのは **§9-8 の V30〜V33 と、3A・3B の判定から変わっていないこと**
- ⚠️ バッチ3 の公開は再レビュー合格＋設計確認の後（D14）。push が 12-11 以降なら §7-4

### 13-7. バッチ3全体の設計確認（1.11・2026-12-06・設計担当）

⚠️ **最終承認ではない**（D14: 承認・push・ラベルの片付け・クローズはリード）。ラベルは `設計確認待ち` のまま返す。

| 観点 | 結果 | 根拠（設計担当の実測・HEAD `04a0e594`・スナップショット `2026-12-05T11:31:50.666Z`） |
|---|---|---|
| 範囲（付録A A-3A・A-3B の57 slug） | ✅ | `git diff --name-only origin/main..HEAD -- cards` の61 slug から付録Aの57を引くと **追加4枚だけ**（`crowds-favor` `delicious-pastry` `powercell` `servitor`）＝§8-1 の 3A・3B の行の「追加」の和と一致。57 のうち欠けは **0**（3B′ の4枚はすべて57の内側） |
| 配信物の集合 | ✅ | `docs/` 以外 **77ファイル**（1240 insertions / 703 deletions）＝カード61・セット6（cbl-1st cblp pd-hmo pd-sky rec-mst rec-sky＝§8-1 の 3A・3B の和）・data 10（`tl/` の pd-hmo（新設）cbl-1st cblp pd-sky rec-mst rec-sky・`tl-names.json` `tl-effects.json` `en-effect-baseline.json` `card-meta-index.json`）。`translations.js`・大会・`index.html`・`sitemap.xml` は **0**（発売前は 0 が正） |
| 完了条件（§8-2 の「バッチ3 後」） | ✅ | スナップショット 2,791枚のうち `tl-names.json` に無い slug **0**。`validate` exit 0・`en effect baseline in sync — 2796件（訳 2796 / 基準 2796）／行動フィクスチャ 5組`・`meta.subtypes covers all subtypes — 161種`・`card term highlights up to date — 2791 ページ / 2813 節`。🚫 は origin・HEAD とも **262**（V9） |
| U1〜U9 | ✅ | U8: `virgilian-prime` は「ウェルギリウス・プライム」・U9: `statius-absolving-keeper` は「**エグザルテッド・レゾナンス**、**ファスト・アクティベーション**、**キンドル2**」（キーワード行なのでリマインダーなし＝§13-3）。レビューの全57枚照合（3A・3B と 3B′ の2回）を採る |
| §6-5（同じ英文・同じ英単語の既訳の多数派） | ✅ | §13-5-b の後続該当を `tl-effects.json` で直接確認: 起動コスト軽減＝`wavelength-projector`「起動コストが(2)少なくなる」／`wake up`＝`breezy-consonance`「ウェイクアップする」・`emboldened-cadet`（タウントの骨格＋ヴィガーの差分）／`and/or`＝`avatar-of-harmonia`「ハーモニーまたはメロディ」・`lesser-boon-of-suited`「手札またはメモリー」・`master-cerebral-equalizer`「合わせたカードのうち、7枚を除くすべてを選び」（D22）・`virgilian-prime`「手札・メモリー・墓地から」。3B′ の3行（トークンコピー／オートマトンのアライ／非トークンの）は、本件256枚の取り残し 0（レビューの V32） |
| §6-2 フレーバー・§6-3 括弧・既定の取り残し | ✅ | バッチ3 の6ファイルに `flavor` **0**・全角 `［` **0**・`カゼッラ` **0**・`コピーした` **0**・`両方またはいずれか` **0**・`および／または` **0**・`トークン・コピー` **0** |
| 開発担当の Q1〜Q4・`sound-barrier`・レビューの参考1/2 | ✅ **そのまま**（下の 13-7-a） | — |

⭐ **公開前に直す点は無い**。

#### 13-7-a. 確認事項・逸脱・参考の確定

| 項目 | 確定 | 根拠 |
|---|---|---|
| **Q1** `master-cerebral-equalizer` のディヴァインレリックのリマインダーを補った | ✅ **補ったまま** | 英語がキーワードだけの段落の既訳は **補う 5 対 補わない 3**（レビュー実測）＝多数派が決まっているので §6-5 の「割れたら PRD」には当たらない |
| **Q2** `Cinderplanning`＝「残り火の策謀」（ペア2枚） | ✅ **そのまま** | U4 の案A（意味の取れる複合語は和訳）の範囲。ペア2枚が同じ訳＝整合 |
| **Q3** 創作的な訳名（`debrided-emanation` ほか） | ✅ **そのまま**（委任範囲・§4-3） | レビューが既訳と矛盾なしを確認。製品名のカタカナはヴェルテック・プレジデンシャルカードの型 |
| **Q4** 「観衆の支持」ステータス | ✅ **そのまま** | 既訳 15/15 と同じ形 |
| 逸脱 `sound-barrier` | ✅ **同意**（逸脱ではなく §6-5 の「骨格＋差分」） | インターディクションの既訳は1件（`feu-awakening`・英語 `can't gain`＝「得られない」）。本件は `can't have` なので「持てない」が英語の差分どおり。⭐ 同じカードの `This card costs 2 less to activate.`（括弧なし）の「このカードは起動コストが2少なくなる。」も、同じ英文の既訳 **93 対 0** の形（§6-5 の表の `(N)` は括弧つきの英文の行） |
| 参考1 `stifling-refutation`「登場時誘発」 | **直さない** | `on enter triggers` の既訳は「トリガー」2 対「誘発」1 と少数で割れており、全体では「誘発」48 対「トリガー」16。同じ Stifling 系の `stifling-aethercharge` と同じ。§6-5 で一方に決められる件数ではない |
| 参考2 `lesser-boon-of-suited`「非アドバンスドエレメントの」 | **直さない** | §6-5 は「同じ英文の既訳」を「同じ英単語」より優先する。同じ英文 `Ignore the elemental requirements of non-advanced element X cards` の既訳は「非アドバンスドエレメント」**4 対 1**＝現行の形が §6-5 どおり（2D の「アドバンスドエレメントでない」は別の英文） |

#### 13-7-b. push 時の注意（リード向け・2026-12-06 実測）

- ⭐ **§7-4 は不要（12-10 JST までに push する限り）**。今日は 2026-12-06。⚠️ **12-11（JST）以降にずれたら §7-4 を挟む**（push の日付で判断。発売日を越えるので 🚫 の解除と大会ページの増加を宣言する）
- ⭐ **cron の先行は無い**: `git fetch origin` 後 `HEAD..origin/main` **0件**・`origin/main..HEAD` **4件**（3A・3B・設計書1.10・3B′。＋本設計確認のコミット）。origin/main は `623485eb`（バッチ2の公開時のまま）。12-06 00:29Z の cron run は緑だがコミットなし（#147 W1）。⚠️ **push 直前にもう一度 `git fetch origin`**、先行していれば `git pull --rebase origin main`。cron が触るのは大会データだけの見込みで、本件の変更ファイルと交われば止めて開発担当に §7-2 の手順で解かせる。rebase したら `npm run validate` exit 0 を確かめてから push
- ⭐ **一緒に出るもの**（`git diff --stat origin/main..HEAD -- . ':(exclude)docs/*'` ＝ **77 files**）: バッチ3の3コミット（3A・3B・3B′）だけ。⚠️ **未訳ではない既存カード4枚（`crowds-favor` `delicious-pastry` `powercell` `servitor`）のページも変わる**（関連カードに訳名が出る＝§8-1 どおり）。ほかは設計書（`docs/`・非配信）
- ⭐ **到達確認の判別子**（値は `git show origin/main:<path>` と `git show HEAD:<path>` を `grep -o <語> \| wc -l` で数えた。本番は末尾スラッシュの URL・`data/` はそのままの URL で測り、**HEAD の値と一致**で判定する）:

| ファイル（本番 URL） | 語 | origin/main（公開前） | HEAD（期待） |
|---|---|---:|---:|
| ⭐ `data/tl/pd-hmo.js`（`/data/tl/pd-hmo.js`） | （ファイルの有無） | **404**（origin に無い＝新規） | **200** |
| `cards/virgilian-prime/index.html`（`/cards/virgilian-prime/`） | `ウェルギリウス・プライム` | 0 | **13** |
| `cards/master-cerebral-equalizer/index.html`（`/cards/master-cerebral-equalizer/`） | `7枚を除くすべて` | 0 | **1** |
| `cards/machine-replicator/index.html`（`/cards/machine-replicator/`） | `トークンコピー` | 0 | **4** |
| `cards/statius-absolving-keeper/index.html`（`/cards/statius-absolving-keeper/`） | `エグザルテッド・レゾナンス` | 1 | **5** |
| `sets/rec-mst/index.html`（`/sets/rec-mst/`） | `cp-en-inline` | 17 | **34** |
| `sets/cblp/index.html`（`/sets/cblp/`） | `cp-en-inline` | 5 | **19** |
| `data/tl-names.json`（`/data/tl-names.json`） | `ウェルギリウス・プライム` | 0 | **1** |

  - ⭐ **新規ファイル `data/tl/pd-hmo.js` があるので 404→200 で到達を即確定できる**（エッジに古いコピーが無い）。ほかは素の URL とキャッシュ回避クエリ付きを並べ、全数一致するまで反復（1回目の旧版は未反映の証拠にならない）
  - ⚠️ `statius-absolving-keeper` は origin でも 1（2B′ の用語解説）＝**「1以上」では判定しない**。値の一致で見る
  - ⚠️ これらの値の基準は **origin/main `623485eb`**。push 後の次のタスクでは HEAD の値が既に公開済みになる

#### 13-7-c. #154 を完了させるための残り

1. ⏳ **リード**: バッチ3の承認・push（12-10 まで）→ 本番到達確認（13-7-b）→ `設計確認待ち` を外して **#154 をクローズ**（⭐ **期限つきの残作業は #154 に残さない**——下の2つはどちらも別の経路で辿れる）
2. ⭐ **12-11 以降の `英文変化` issue**: 発売時に公式が新カードの英文を差し替えると、日次 cron の `en-effect-drift.mjs --issue` が **ラベル `英文変化`・`検討中`・`設計確認待ち` の issue を自動で立てる**（基準＝和訳を入れた時点の 12-05 の英文。256枚すべてが基準に入っている）。⭐ **#154 は再オープンしない**——その issue を起点に、設計担当が変化ごとに「和訳を直す」か「無害（大文字小文字・太字・誤植修正）」かを判断し、直すなら `data/tl/*.js` を修正して `node scripts/en-effect-baseline.mjs --accept <slug>…`、無害なら `--accept` だけ（いずれも開発担当がその issue で1コミット）。⚠️ **件数が多い（新セットの公式テキスト確定で数十枚）ときは、その issue を大規模にしてサブバッチに分ける**
3. ⭐ **12-11 以降の「未訳 0 のまま」の確認は #152 の R3（12-11 朝の cron 確認）に寄せる**: 発売時に API へ**新しい slug**（プロモ・追加収録）が増えると未訳が出るが、⚠️ **`validate` も cron も未訳を報告しない**（#142）。R3 で cron の run ログの `build:cards` の完走サマリ `和訳あり N` が **カード総数と一致**するか（`2791/2791` なら 0）を見て、増えていれば新規 issue を起票する（⭐ リードから #152 に1行追記してもらう）

#### 13-7-d. 派生候補（§12）の起票の推奨

| 候補 | 推奨 | 理由 |
|---|---|---|
| **`meta.subtypes.MELODY`＝「旋律」** と訳文「メロディ」の不一致 | ⭐ **起票を推奨**（`enhancement` `検討中` `小タスク`） | 対の `HARMONY` は「ハーモニー」なのに `MELODY` だけ「旋律」。本件で「ハーモニーまたはメロディ」が大量に入り（`tl-effects.json` の「メロディ」**48**／「旋律」**1**）、**サブタイプ行・絞り込みチップの「旋律」と効果文の「メロディ」が同じ画面に並ぶ**。直すのは辞書1値＋`build:cards`（MELODY を持つカードページが動く）。⚠️ 辞書の値の変更はユーザー確認（訳語の決定）が要る |
| **`terms.marked` の解説文**（「そのユニットの状態」） | ⭐ **起票を推奨**（`enhancement` `検討中` `小タスク`） | `devotions-guidance` は `Target object becomes marked.`＝オブジェクトにも付く。解説文が「ユニット」に限るのは #140（トゥルーサイトの対象範囲）と同型の誤り。直すのは `terms` の `desc` 1行＋`build:cards`（marked を持つ全カードの用語解説が動く）。⚠️ 中核語 `マーク状態` は変えないこと（訳文ゲート・§5-1-c） |
| 範囲外の少数派（`トークン・コピー` 4・`オートマトン・アライ` 5・修飾の `トークンでない` 2）と `zena-echo-weaver` の「および／または」 | **新規起票しない**。⭐ **#149 に追記を推奨** | #149 は既に「『○○・アライカード』の中黒が割れている」を扱う和訳の表記揺れの issue＝同じ種類。「次にそのファイルを触るタスクで揃える」（D21・D23）は追跡する場所が無いと消えるので、**#149 に対象（ファイル・slug・§6-5 の揃える形）を1コメントで残す**のが安い |
| #149（区切り記号）・#145（TRANSLATION.md） | 既存 issue のまま | 本件で新たに分かったことは無い |

---

## 付録A. サブバッチごとの slug 一覧（⭐ **これが正**）

（2026-12-05 のスナップショットから §4-1 の規則で機械的に作った。「置き場」は §3 の優先順で決めたファイル）

### A-1A. サブバッチ 1A（27枚）

| slug | 英語名 | 置き場 | タイプ |
|---|---|---|---|
| `beatrice-cybernetic-catalyst` | Beatrice, Cybernetic Catalyst | `cbl.js` | CHAMPION |
| `beatrice-master-directive` | Beatrice, Master Directive | `cbl.js` | CHAMPION |
| `beatrice-program-architect` | Beatrice, Program Architect | `cbl.js` | CHAMPION |
| `casella-skys-cantatrice` | Casella, Sky's Cantatrice | `cbl.js` | CHAMPION |
| `casella-volant-songstress` | Casella, Volant Songstress | `cbl.js` | CHAMPION |
| `casella-wistful-refrain` | Casella, Wistful Refrain | `cbl.js` | CHAMPION |
| `corrupted-farmhand` | Corrupted Farmhand | `cblp.js` | ALLY |
| `cpu-bot` | CPU Bot | `cbl.js` | ALLY |
| `decompile-program` | Decompile Program | `cbl.js` | ACTION |
| `devotions-guidance` | Devotion's Guidance | `cblp.js` | ACTION |
| `directors-terminal` | Director's Terminal | `rec-mst.js` | REGALIA/ITEM |
| `extract-consciousness` | Extract Consciousness | `cblp.js` | ACTION |
| `ganiedas-memories` | Ganieda's Memories | `cblp.js` | UNIQUE/PHANTASIA |
| `hiemal-droid` | Hiemal Droid | `rec-mst.js` | ALLY |
| `instantiation` | Instantiation | `cbl.js` | ACTION |
| `machine-assembler` | Machine Assembler | `rec-mst.js` | REGALIA/ITEM |
| `override-access` | Override Access | `rec-mst.js` | ACTION |
| `pious-devotee` | Pious Devotee | `pd-sky.js` | ALLY |
| `programmatica-prime` | Programmatica Prime | `cbl-1st.js` | REGALIA/ITEM |
| `protocol-recursion` | Protocol/RECURSION | `rec-mst.js` | PHANTASIA |
| `protocol-virus` | Protocol/VIRUS | `rec-mst.js` | PHANTASIA |
| `show-devotion` | Show Devotion | `cblp.js` | ACTION |
| `singularity-directive` | Singularity Directive | `cbl-1st.js` | UNIQUE/PHANTASIA |
| `spirit-of-dissonant-fire` | Spirit of Dissonant Fire | `cbl.js` | CHAMPION |
| `spirit-of-dissonant-water` | Spirit of Dissonant Water | `cbl.js` | CHAMPION |
| `spirit-of-dissonant-wind` | Spirit of Dissonant Wind | `cbl.js` | CHAMPION |
| `spirit-of-trials` | Spirit of Trials | `cbl.js` | CHAMPION |

### A-1B. サブバッチ 1B（31枚）

| slug | 英語名 | 置き場 | タイプ |
|---|---|---|---|
| `aiss-yustera` | Aiss Yustera | `cblos.js` | UNLOCKABLE/ACTION |
| `amped-bandmate` | Amped Bandmate | `cbl.js` | ALLY |
| `angel-in-disguise` | Angel in Disguise | `cbl.js` | UNLOCKABLE/ACTION |
| `angelic-barrette` | Angelic Barrette | `pd-sky.js` | REGALIA/ITEM |
| `casellas-encore` | Casella's Encore | `cbl.js` | ACTION |
| `casellas-indomitable-hymn` | Casella's Indomitable Hymn | `rec-sky.js` | ACTION |
| `casellas-poise` | Casella's Poise | `cbl.js` | PHANTASIA |
| `casellas-prelude` | Casella's Prelude | `cbl.js` | ACTION |
| `chromatic` | Chromatic | `cblos.js` | UNLOCKABLE/ACTION |
| `coruscant-iem` | Coruscant IEM | `cbl.js` | REGALIA/ITEM |
| `electra-stormlight-beacon` | Electra, Stormlight Beacon | `cbl-1st.js` | REGALIA/ITEM |
| `final-refrain` | Final Refrain | `rec-sky.js` | UNIQUE/PHANTASIA |
| `flaring-cadenza` | Flaring Cadenza | `cbl.js` | ACTION |
| `foreses-confession` | Forese's Confession | `cbl.js` | ACTION |
| `half-angels-echo` | Half Angel's Echo | `cbl.js` | REGALIA/ITEM |
| `kizuna-ai-virtual-artist` | Kizuna AI, Virtual Artist | `cbl.js` | UNIQUE/PHANTASIA/ALLY |
| `let-my-thunder-be-heard` | Let My Thunder Be Heard | `cblos.js` | UNLOCKABLE/ACTION |
| `opening-refrain` | Opening Refrain | `pd-sky.js` | ACTION |
| `re-spark` | Re:Spark | `cbl.js` | UNLOCKABLE/ACTION |
| `scherzo-con-brio` | Scherzo Con Brio | `cbl.js` | ACTION |
| `shockbreaker-escort` | Shockbreaker Escort | `cbl.js` | ALLY |
| `skyward-requiem` | Skyward Requiem | `cblos.js` | UNLOCKABLE/ACTION |
| `songstress-incantation` | Songstress' Incantation | `cbl.js` | ACTION |
| `sweet-pink-parfait` | Sweet Pink Parfait | `cbl.js` | UNLOCKABLE/ACTION |
| `the-cantatrices-vivace` | The Cantatrice's Vivace | `rec-sky.js` | ACTION |
| `thunderbolt-oratorio` | Thunderbolt Oratorio | `cbl.js` | ACTION |
| `vitrifying-ballad` | Vitrifying Ballad | `cbl.js` | ACTION |
| `volant-songs-call` | Volant Song's Call | `rec-sky.js` | ACTION |
| `voxilis-finale-ultimo` | Voxilis Finale Ultimo | `cbl-1st.js` | ACTION |
| `voxilis-progression` | Voxilis Progression | `pd-sky.js` | ACTION |
| `waveform-barrier` | Waveform Barrier | `cbl.js` | ACTION |

### A-2A. サブバッチ 2A（35枚）

| slug | 英語名 | 置き場 | タイプ |
|---|---|---|---|
| `ciriatto-turbine-overdroid` | Ciriatto, Turbine Overdroid | `cbl.js` | UNIQUE/ALLY |
| `cognoid-cycler` | Cognoid Cycler | `cbl.js` | REGALIA/ALLY |
| `cognoid-energizer` | Cognoid Energizer | `cbl.js` | REGALIA/ALLY |
| `cognoid-revitalizer` | Cognoid Revitalizer | `cbl.js` | REGALIA/ALLY |
| `construct-slime` | Construct Slime | `cbl.js` | ALLY |
| `electech-slime` | ElecTech Slime | `cbl.js` | ALLY |
| `essence-accumulator` | Essence Accumulator | `cbl.js` | ALLY |
| `essence-harvester` | Essence Harvester | `cbl.js` | ALLY |
| `evil-claw-calcabrina` | Evil Claw-Calcabrina | `cbl.js` | ALLY |
| `evil-claw-malacoda` | Evil Claw-Malacoda | `cbl.js` | ALLY |
| `gustfront-birdroid` | Gustfront Birdroid | `cbl.js` | ALLY |
| `hydrocycler-droid` | Hydrocycler Droid | `cbl.js` | ALLY |
| `hydrofilter-biroid` | Hydrofilter Biroid | `cbl.js` | ALLY |
| `hyperram-hydroid` | HyperRAM Hydroid | `cbl.js` | ALLY |
| `incinerator-drone` | Incinerator Drone | `cbl.js` | ALLY |
| `progenerator-overseer` | Progenerator Overseer | `cbl.js` | ALLY |
| `protocol-awaken` | Protocol/AWAKEN | `cbl.js` | PHANTASIA |
| `protocol-blitz` | Protocol/BLITZ | `cbl.js` | PHANTASIA |
| `protocol-force` | Protocol/FORCE | `cbl.js` | PHANTASIA |
| `protocol-freeze` | Protocol/FREEZE | `cbl.js` | PHANTASIA |
| `protocol-immune` | Protocol/IMMUNE | `cbl.js` | PHANTASIA |
| `protocol-memory` | Protocol/MEMORY | `cbl.js` | PHANTASIA |
| `protocol-overheat` | Protocol/OVERHEAT | `cbl.js` | PHANTASIA |
| `protocol-scale` | Protocol/SCALE | `cbl.js` | PHANTASIA |
| `protocol-selfdestruct` | Protocol/SELFDESTRUCT | `cbl.js` | PHANTASIA |
| `protocol-upgrade` | Protocol/UPGRADE | `cbl.js` | PHANTASIA |
| `protocol-vigor` | Protocol/VIGOR | `cbl.js` | PHANTASIA |
| `pyroshot-rover` | Pyroshot Rover | `cbl.js` | ALLY |
| `ram-droid` | RAM Droid | `cbl.js` | ALLY |
| `rocketflare-drone` | Rocketflare Drone | `cbl.js` | ALLY |
| `servitor` | Servitor | `cbl.js` | TOKEN/ALLY |
| `sting-prowler` | Sting Prowler | `cbl.js` | ALLY |
| `torchlock-drone` | Torchlock Drone | `cbl.js` | ALLY |
| `unstable-bot` | Unstable Bot | `cbl.js` | ALLY |
| `windshield-crawler` | Windshield Crawler | `cbl.js` | ALLY |

### A-2B. サブバッチ 2B（44枚）

| slug | 英語名 | 置き場 | タイプ |
|---|---|---|---|
| `aenean-frostbite` | Aenean Frostbite | `cbl.js` | ACTION |
| `aenean-guiding-breeze` | Aenean Guiding Breeze | `cbl.js` | ACTION |
| `aenean-immolation` | Aenean Immolation | `cbl.js` | ACTION |
| `aenean-splintering-rime` | Aenean Splintering Rime | `cbl.js` | ACTION |
| `aenean-whirled-ward` | Aenean Whirled Ward | `cbl.js` | ACTION |
| `aerodrift` | Aerodrift | `cbl.js` | ACTION |
| `amped-striker` | Amped Striker | `cbl.js` | ALLY |
| `automaton-processor` | Automaton Processor | `cbl.js` | ITEM |
| `auxiliary-power` | Auxiliary Power | `cbl.js` | ACTION |
| `avaritas-mire` | Avarita’s Mire | `cbl.js` | UNIQUE/DOMAIN |
| `bianca-opulent-portress` | Bianca, Opulent Portress | `cbl.js` | UNIQUE/ALLY |
| `bitter-union` | Bitter Union | `cbl.js` | ACTION |
| `blighthearted-sojourn` | Blighthearted Sojourn | `cbl.js` | UNIQUE/PHANTASIA |
| `blistering-haze` | Blistering Haze | `cbl.js` | ACTION |
| `blistering-insight` | Blistering Insight | `cbl.js` | ACTION |
| `blood-offering` | Blood Offering | `cbl.js` | ACTION |
| `cafe-host` | Cafe Host | `cbl.js` | ALLY |
| `capacitor-core` | Capacitor Core | `cbl.js` | ITEM |
| `charon-limbus-operator` | Charon, Limbus Operator | `cbl.js` | UNIQUE/ALLY |
| `charred-reminder` | Charred Reminder | `cbl.js` | PHANTASIA |
| `ciacco-cerberus-butcher` | Ciacco, Cerberus Butcher | `cbl.js` | UNIQUE/ALLY |
| `cinders-of-conflict` | Cinders of Conflict | `cbl.js` | ACTION |
| `cocytean-relic` | Cocytean Relic | `cbl.js` | REGALIA/ITEM |
| `condense-aura` | Condense Aura | `cbl.js` | ACTION |
| `contrapasso-sequence` | Contrapasso Sequence | `cbl.js` | UNIQUE/PHANTASIA |
| `cremate` | Cremate | `cbl.js` | ACTION |
| `curious-prodigy` | Curious Prodigy | `cbl.js` | ALLY |
| `curious-synthesizer` | Curious Synthesizer | `cbl.js` | ALLY |
| `deflect-projectiles` | Deflect Projectiles | `cbl.js` | ACTION |
| `deploy-the-future` | Deploy the Future | `cbl.js` | ACTION |
| `divergent-horizon` | Divergent Horizon | `cbl.js` | ACTION |
| `essence-cultivation` | Essence Cultivation | `cbl.js` | ACTION |
| `filmtech-s` | FilmTech S | `cbl.js` | ITEM |
| `geryon-paradox-synthesis` | Geryon, Paradox Synthesis | `cbl.js` | UNIQUE/ALLY |
| `lapith-of-higher-ground` | Lapith, Of Higher Ground | `cbl.js` | UNIQUE/ALLY |
| `limbus-district-outskirts` | Limbus, District Outskirts | `cbl.js` | UNIQUE/DOMAIN |
| `lucan-reactive-generator` | Lucan, Reactive Generator | `cbl.js` | UNIQUE/DOMAIN |
| `maundy-veltech-chief` | Maundy, VelTech Chief | `cbl.js` | UNIQUE/ALLY |
| `neos-essence` | Neos Essence | `cbl.js` | TOKEN/PHANTASIA |
| `plasmatech-pistol` | PlasmaTech Pistol | `cbl.js` | ITEM |
| `stratum-affluent-heights` | Stratum, Affluent Heights | `cbl.js` | UNIQUE/DOMAIN |
| `veltech-deadeye` | VelTech Deadeye | `cbl.js` | ALLY |
| `veltech-salesperson` | VelTech Salesperson | `cbl.js` | ALLY |
| `veltech-technician` | VelTech Technician | `cbl.js` | ALLY |

### A-2C. サブバッチ 2C（31枚）

| slug | 英語名 | 置き場 | タイプ |
|---|---|---|---|
| `elysian-vector-manifestor` | Elysian Vector Manifestor | `cbl.js` | ALLY |
| `embertrail-executioner` | Embertrail Executioner | `cbl.js` | ALLY |
| `empowering-vortex` | Empowering Vortex | `cbl.js` | ACTION |
| `enhancing-bubble` | Enhancing Bubble | `cbl.js` | ACTION |
| `enthusiastic-concertgoers` | Enthusiastic Concertgoers | `cbl.js` | ALLY |
| `exia-elemental` | Exia Elemental | `cbl.js` | ALLY |
| `first-mistake` | First Mistake | `cbl.js` | ACTION |
| `galvanic-necklace` | Galvanic Necklace | `cbl.js` | ITEM |
| `harmonious-fractal` | Harmonious Fractal | `cbl.js` | PHANTASIA |
| `heated-ravager` | Heated Ravager | `cbl.js` | ALLY |
| `hydromantic-clarity` | Hydromantic Clarity | `cbl.js` | ACTION |
| `ice-cream-sundae` | Ice Cream Sundae | `cbl.js` | ITEM |
| `idyll-quarter` | Idyll Quarter | `cbl.js` | DOMAIN |
| `ignitive-synthwright` | Ignitive Synthwright | `cbl.js` | ALLY |
| `in-vitro-nostalgia` | In Vitro Nostalgia | `cbl.js` | ACTION |
| `klutzy-waiter` | Klutzy Waiter | `cbl.js` | ALLY |
| `leviathan-irruption` | Leviathan Irruption | `cbl.js` | ATTACK |
| `libero-shredder` | Libero Shredder | `cbl.js` | ALLY |
| `lightnings-premonition` | Lightning's Premonition | `cbl.js` | ACTION |
| `limpid-bladehand` | Limpid Bladehand | `cbl.js` | ALLY |
| `machinists-ward` | Machinist's Ward | `cbl.js` | ACTION |
| `mechanized-showdown` | Mechanized Showdown | `cbl.js` | ACTION |
| `memory-extraction` | Memory Extraction | `cbl.js` | ACTION |
| `mindfrost` | Mindfrost | `cbl.js` | ACTION |
| `moles-mark` | Mole's Mark | `cbl.js` | PHANTASIA |
| `morbid-curiosity` | Morbid Curiosity | `cbl.js` | ACTION |
| `multistroke-flash` | Multistroke Flash | `cbl.js` | ATTACK |
| `orphanage-caretaker` | Orphanage Caretaker | `cbl.js` | ALLY |
| `parallelization-barrier` | Parallelization Barrier | `cbl.js` | ACTION |
| `pericardium-fractal` | Pericardium Fractal | `cbl.js` | PHANTASIA |
| `phlebotomize` | Phlebotomize | `cbl.js` | ACTION |

### A-2D. サブバッチ 2D（31枚）

| slug | 英語名 | 置き場 | タイプ |
|---|---|---|---|
| `pocket-incinerator` | Pocket Incinerator | `cbl.js` | REGALIA/ITEM |
| `preemptive-ward` | Preemptive Ward | `cbl.js` | ACTION |
| `prismatic-bolt` | Prismatic Bolt | `cbl.js` | ACTION |
| `purging-interference` | Purging Interference | `cbl.js` | UNIQUE/PHANTASIA |
| `request-refund` | Request Refund | `cbl.js` | ACTION |
| `rippling-songwarden` | Rippling Songwarden | `cbl.js` | ALLY |
| `rising-amplitude` | Rising Amplitude | `cbl.js` | ACTION |
| `salvation-in-ruin` | Salvation in Ruin | `cbl.js` | ACTION |
| `salvations-dominion` | Salvation's Dominion | `cbl.js` | PHANTASIA/DOMAIN |
| `scherzo-prestissimo` | Scherzo Prestissimo | `cbl.js` | ACTION |
| `sinister-divulgence` | Sinister Divulgence | `cbl.js` | ACTION |
| `sordelles-optimization` | Sordelle's Optimization | `cbl.js` | UNIQUE/PHANTASIA |
| `spellbreaking-clash` | Spellbreaking Clash | `cbl.js` | ACTION |
| `spellshield-double` | Spellshield: Double | `cbl.js` | ACTION |
| `spellweaver-mentor` | Spellweaver Mentor | `cbl.js` | ALLY |
| `stirred-sentiments` | Stirred Sentiments | `cbl.js` | PHANTASIA |
| `stoke-the-flames` | Stoke the Flames | `cbl.js` | ACTION |
| `stratus-deflector` | Stratus Deflector | `cbl.js` | REGALIA/ITEM |
| `system-recovery` | System Recovery | `cbl.js` | ACTION |
| `transient-surgeblade` | Transient Surgeblade | `cbl.js` | ALLY |
| `trial-wayfinder` | Trial Wayfinder | `cbl.js` | REGALIA/ITEM |
| `tributary-stifle` | Tributary Stifle | `cbl.js` | ACTION |
| `twinsicle` | Twinsicle | `cbl.js` | ITEM |
| `twirling-performer` | Twirling Performer | `cbl.js` | ALLY |
| `unbidden-transfusion` | Unbidden Transfusion | `cbl.js` | ACTION |
| `unfettered-optimism` | Unfettered Optimism | `cbl.js` | ACTION |
| `urgent-evacuation` | Urgent Evacuation | `cbl.js` | ACTION |
| `vaporwave-anointer` | Vaporwave Anointer | `cbl.js` | ALLY |
| `vocal-warm-up` | Vocal Warm Up | `cbl.js` | PHANTASIA |
| `voracious-trainee` | Voracious Trainee | `cbl.js` | ALLY |
| `windswept-slash` | Windswept Slash | `cbl.js` | ATTACK |

### A-3A. サブバッチ 3A（31枚）

| slug | 英語名 | 置き場 | タイプ |
|---|---|---|---|
| `arclight-onslaught` | Arclight Onslaught | `cbl-1st.js` | ATTACK |
| `avatar-of-harmonia` | Avatar of Harmonia | `cbl-1st.js` | UNIQUE/PHANTASIA/ALLY |
| `azraels-sacrifice` | Azrael's Sacrifice | `pd-hmo.js` | ACTION |
| `chains-of-absolution` | Chains of Absolution | `cbl-1st.js` | ACTION |
| `creepy-pie` | Creepy Pie | `cblp.js` | ITEM |
| `debrided-emanation` | Debrided Emanation | `cbl-1st.js` | UNIQUE/PHANTASIA |
| `dielectric-prelate` | Dielectric Prelate | `pd-sky.js` | ALLY |
| `electrostatic-discharge` | Electrostatic Discharge | `pd-sky.js` | ACTION |
| `elysian-role-model` | Elysian Role Model | `pd-hmo.js` | ALLY |
| `feed-the-hungry` | Feed the Hungry | `cblp.js` | ACTION |
| `greater-boon-of-cinderplanning` | Greater Boon of Cinderplanning | `cblp.js` | GREATER BOON |
| `greater-boon-of-elysian-blood` | Greater Boon of Elysian Blood | `pd-hmo.js` | GREATER BOON |
| `greater-boon-of-faust` | Greater Boon of Faust | `cblp.js` | GREATER BOON |
| `greater-boon-of-prospecting` | Greater Boon of Prospecting | `cblp.js` | GREATER BOON |
| `greater-boon-of-pyric-renewal` | Greater Boon of Pyric Renewal | `cblp.js` | GREATER BOON |
| `greater-boon-of-rakko` | Greater Boon of Rakko | `cblp.js` | GREATER BOON |
| `greater-boon-of-virelai` | Greater Boon of Virelai | `pd-sky.js` | GREATER BOON |
| `lesser-boon-of-cinderplanning` | Lesser Boon of Cinderplanning | `cblp.js` | LESSER BOON |
| `lesser-boon-of-faust` | Lesser Boon of Faust | `cblp.js` | LESSER BOON |
| `lesser-boon-of-impetus` | Lesser Boon of Impetus | `cblp.js` | LESSER BOON |
| `lesser-boon-of-incitement` | Lesser Boon of Incitement | `cblp.js` | LESSER BOON |
| `lesser-boon-of-marksmen` | Lesser Boon of Marksmen | `cblp.js` | LESSER BOON |
| `lesser-boon-of-recycling` | Lesser Boon of Recycling | `cblp.js` | LESSER BOON |
| `lesser-boon-of-suited` | Lesser Boon of Suited | `cblp.js` | LESSER BOON |
| `master-cerebral-equalizer` | Master Cerebral Equalizer | `cbl-1st.js` | REGALIA/ITEM |
| `raziels-storm` | Raziel's Storm | `pd-sky.js` | ACTION |
| `safeguard-templar` | Safeguard Templar | `pd-hmo.js` | ALLY |
| `sonic-boom-thunders-echo` | Sonic Boom, Thunder's Echo | `pd-sky.js` | REGALIA/ITEM |
| `sound-barrier` | Sound Barrier | `pd-sky.js` | ACTION |
| `statius-absolving-keeper` | Statius, Absolving Keeper | `cbl-1st.js` | UNIQUE/ALLY |
| `surging-allegro` | Surging Allegro | `pd-sky.js` | ACTION |

### A-3B. サブバッチ 3B（26枚）

| slug | 英語名 | 置き場 | タイプ |
|---|---|---|---|
| `breezy-consonance` | Breezy Consonance | `rec-sky.js` | ACTION |
| `collateral-overload` | Collateral Overload | `rec-mst.js` | ACTION |
| `cryonic-quadroid` | Cryonic Quadroid | `rec-mst.js` | ALLY |
| `discorp-administrator-card` | DisCorp Administrator Card | `rec-mst.js` | REGALIA/ITEM |
| `discorp-retainer` | DisCorp Retainer | `rec-mst.js` | ALLY |
| `emboldened-cadet` | Emboldened Cadet | `rec-sky.js` | ALLY |
| `enjoining-melody` | Enjoining Melody | `rec-sky.js` | ACTION |
| `glittering-penlight` | Glittering Penlight | `rec-sky.js` | REGALIA/ITEM |
| `gusty-fan` | Gusty Fan | `rec-sky.js` | ALLY |
| `hiemal-disruption-droid` | Hiemal Disruption Droid | `rec-mst.js` | ALLY |
| `hypothermic-biroid` | Hypothermic Biroid | `rec-mst.js` | ALLY |
| `machine-replicator` | Machine Replicator | `rec-mst.js` | REGALIA/ITEM |
| `modular-armaton` | Modular Armaton | `rec-mst.js` | ALLY |
| `protocol-aggression` | Protocol/AGGRESSION | `rec-mst.js` | PHANTASIA |
| `protocol-cloud` | Protocol/CLOUD | `rec-mst.js` | PHANTASIA |
| `protocol-duplication` | Protocol/DUPLICATION | `rec-mst.js` | PHANTASIA |
| `protocol-firewall` | Protocol/FIREWALL | `rec-mst.js` | PHANTASIA |
| `protocol-protection` | Protocol/PROTECTION | `rec-mst.js` | PHANTASIA |
| `protocol-refactor` | Protocol/REFACTOR | `rec-mst.js` | PHANTASIA |
| `sapiential-codex` | Sapiential Codex | `rec-sky.js` | REGALIA/ITEM |
| `simple-bot` | Simple Bot | `rec-mst.js` | ALLY |
| `stifling-refutation` | Stifling Refutation | `rec-sky.js` | ACTION |
| `surveillance-module` | Surveillance Module | `rec-mst.js` | REGALIA/ITEM |
| `tailwind-vestal` | Tailwind Vestal | `rec-sky.js` | ALLY |
| `virgilian-prime` | Virgilian Prime | `rec-mst.js` | UNIQUE/PHANTASIA/ALLY |
| `wavelength-projector` | Wavelength Projector | `rec-sky.js` | REGALIA/ITEM |

---

## 付録B. 計測スクリプト（⚠️ コミットしない。`tmp/dev/154/` 等に置いて実行する）

### B-1. `expect.mjs` — 変わるはずのファイルを予測する（V7・V8）

```js
// usage: node expect.mjs <root> <slugsFile>   slugsFile = 付録Aのそのサブバッチの slug を1行1つ
//   予測するのは「訳した slug」「関連カードに訳した slug が出るカード」「訳した slug を収録するセット」「訳した slug を含む大会デッキ」の4つ
//   ⚠️ 1A は terms 9語の波及で 1B の31ページが加わる（§8-1）——このスクリプトは terms の波及を見ない
import fs from "fs"; import path from "path";
const [root, listFile] = process.argv.slice(2);
const B = new Set(fs.readFileSync(listFile, "utf8").split(/\s+/).filter(Boolean));
const snap = JSON.parse(fs.readFileSync(path.join(root, "tmp/api-cache/cards-snapshot.json")));
const cards = new Set(B); const sets = new Set();
for (const c of snap.cards) {
  for (const l of [c.references || [], c.referenced_by || []]) for (const r of l) if (B.has(r.slug)) cards.add(c.slug);
  if (B.has(c.slug)) for (const e of c.editions) sets.add(e.set.prefix.toLowerCase().replace(/\s+/g, "-"));
}
const tdir = path.join(root, "tournaments"); const tour = [];
for (const id of fs.readdirSync(tdir)) { const f = path.join(tdir, id, "decks.html"); if (!fs.existsSync(f)) continue;
  const s = fs.readFileSync(f, "utf8"); if ([...B].some((x) => s.includes(`/cards/${x}/`))) tour.push(id); }
console.log(`slugs ${B.size} / cards ${cards.size}（追加: ${[...cards].filter((x) => !B.has(x)).sort().join(" ") || "なし"}） / sets ${sets.size}（${[...sets].sort().join(" ")}） / tournaments ${tour.length}`);
```

設計時の出力（2026-12-05 のスナップショット）: 1B `cards 31（追加: なし） / sets 5` ／ 2A `cards 39（追加: beatrice-master-directive neos-essence powercell protocol-refactor） / sets 3` ／ 3B `cards 28（追加: powercell servitor） / sets 2`。**tournaments は全サブバッチで 0**

### B-2. `corecheck.mjs` — 中核語の誤爆を数える（V6-b）

```js
// usage: node corecheck.mjs <root>
//   (a) en: 英語効果文にキーが当たるカード数（＝用語解説が出るはずの枚数）
//   (b) jpOnly: 和訳の効果文に中核語があるのに英語にキーが無いカード（＝訳文ゲートだけで採られる＝誤ハイライトの疑い）
import fs from "fs"; import path from "path"; import vm from "vm";
const root = process.argv[2];
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data/translations.js"), "utf8"), ctx);
const terms = ctx.window.GA_I18N.terms;
const KEYS = ["compiled", "casella sings", "aria", "on premiere", "finale", "devoted", "spirit dissonance", "song deck", "unlockable", "active memory"]; // "active memory" は U7＝足す場合だけ（足さなければ「terms に無い」と出る＝正）
const e = JSON.parse(fs.readFileSync(path.join(root, "data/tl-effects.json"), "utf8")).e;
const cards = JSON.parse(fs.readFileSync(path.join(root, "tmp/api-cache/cards-snapshot.json"), "utf8")).cards;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const out = {};
for (const k of KEYS) {
  const t = terms[k]; if (!t) { out[k] = "terms に無い"; continue; }
  const core = t.jp.split("（")[0]; const re = new RegExp("\\b" + esc(k));
  const en = cards.filter((c) => re.test(String(c.effect || "").replace(/\*/g, "").toLowerCase()));
  const enSet = new Set(en.map((c) => c.slug));
  const jpOnly = Object.entries(e).filter(([s, v]) => String(v).replace(/\*/g, "").includes(core) && !enSet.has(s)).map(([s]) => s);
  out[k] = { core, en: en.length, jpOnly };
}
console.log(JSON.stringify(out, null, 1));
```

設計時の出力（仮訳・全8サブバッチ投入後）: `en` は §2-3 の表と同じ（14 / 18 / 9 / 7 / 2 / 6 / 3 / 15 / 2）、**`jpOnly` は9語とも `[]`**。⏳ 1.2: `active memory` は（U7＝足す場合）**`en: 13, jpOnly: []`**（1B の仮訳＋K10 の隔離ツリーで実測）

### B-3. `samename.mjs` — 同じ英単語を名前に持つ既訳を引く（§5-4・§6-5。1.6）

```js
// usage: node samename.mjs <root> <slugsFile>
//   そのサブバッチの各カード名の英単語（3文字以上）について、既訳（tl-names.json にある・サブバッチ外）で同じ英単語を名前に持つカードと訳名を並べる
import fs from "fs"; import path from "path";
const [root, listFile] = process.argv.slice(2);
const B = new Set(fs.readFileSync(listFile, "utf8").split(/\s+/).filter(Boolean));
const cards = JSON.parse(fs.readFileSync(path.join(root, "tmp/api-cache/cards-snapshot.json"))).cards;
const names = JSON.parse(fs.readFileSync(path.join(root, "data/tl-names.json")));
for (const c of cards.filter((x) => B.has(x.slug))) {
  const lines = [];
  for (const w of new Set(c.name.split(/[^A-Za-z0-9]+/).filter((w) => w.length >= 3 && !/^(the|and|for|with)$/i.test(w)))) {
    const re = new RegExp(`\\b${w}\\b`, "i");
    const hits = cards.filter((x) => !B.has(x.slug) && names[x.slug] && re.test(x.name)).map((x) => `${x.name}=${names[x.slug]}`);
    if (hits.length) lines.push(`   [${w}] ${hits.length}: ${hits.slice(0, 8).join(" / ")}`);
  }
  if (lines.length) console.log(`## ${c.slug} | ${c.name} → ${names[c.slug] || "(未訳)"}\n${lines.join("\n")}`);
}
```

設計時の出力（`d76646dc`・2A の35 slug）: `gustfront-birdroid` に `[Birdroid] 1: Trained Birdroid=訓練されたバードロイド`、`incinerator-drone` に `[Incinerator] 1: Incinerator Felindroid=焼却のフェリンドロイド` ほか。⚠️ `[Slime] 39` のように多いものは型（〜スライム）だけ見ればよい

### B-4. `samephrase.mjs` — 同じ英文の既訳の文面を数える（§6-5。1.6）

```js
// usage: node samephrase.mjs <root> '<英語の正規表現>' ['<日本語の正規表現>'] [excludeSlugsFile]
//   英語効果文（太字除去）が正規表現に当たる既訳カードについて、訳文（太字除去）から日本語の正規表現の一致を数え、多い順に出す
//   excludeSlugsFile を渡すと、そのサブバッチ自身の訳を数えない
import fs from "fs"; import path from "path";
const [root, enSrc, jpSrc, ex] = process.argv.slice(2);
const X = new Set(ex ? fs.readFileSync(ex, "utf8").split(/\s+/).filter(Boolean) : []);
const cards = JSON.parse(fs.readFileSync(path.join(root, "tmp/api-cache/cards-snapshot.json"))).cards;
const eff = JSON.parse(fs.readFileSync(path.join(root, "data/tl-effects.json"))).e;
const clean = (s) => String(s || "").replace(/\*+/g, "").replace(/\s+/g, " ");
const en = new RegExp(enSrc, "i"); const jp = jpSrc ? new RegExp(jpSrc, "g") : null;
const cnt = {}; let n = 0; const untr = [];
for (const c of cards) {
  if (!en.test(clean(c.effect))) continue;
  if (!eff[c.slug] || X.has(c.slug)) { untr.push(c.slug); continue; }
  n++; if (jp) for (const m of clean(eff[c.slug]).match(jp) || ["(一致なし)"]) (cnt[m] ||= []).push(c.slug);
}
console.log(`英語一致・既訳 ${n} 枚／未訳・除外 ${untr.length} 枚: ${untr.join(" ")}`);
for (const [k, v] of Object.entries(cnt).sort((a, b) => b[1].length - a[1].length)) console.log(v.length, k, "|", v.slice(0, 6).join(" "));
```

設計時の出力（`d76646dc`・第4引数に 2A の slug 一覧）: `samephrase.mjs <root> 'costs \(\d\) less to activate for each' '(起動コストが\(\d\)少なくなる|\(\d\)少なく起動できる)' 2a.txt` → `34 起動コストが(1)少なくなる`／`1 (2)少なく起動できる`／…（未訳・除外に `rocketflare-drone`）
