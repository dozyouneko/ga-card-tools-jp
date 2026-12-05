# #153 cantabile の API 追加対応 設計書

**呼び名「cantabile の API 追加対応」**／issue #153／起票案 `起票案_2026-12-03_cantabileのAPI追加対応.md`（同フォルダ）

## 改版履歴

| 日付 | 版 | 内容 |
|---|---|---|
| 2026-12-05 | 1.0 | 初版。2026-12-05 10:16 JST の cron（run `47460251912`・`4a2af5ed`）で新弾が公式APIに入ったのを受け、スナップショットを取り直して設計担当が実測。隔離ツリー3本（辞書なし／辞書あり／辞書あり＋既存の型の抜け）で差分ファイル数と破壊試験の期待値を確定 |
| 2026-12-05 | 1.1 | **§6-1 V2 の件数の期待値を訂正**（開発担当の実装報告 §4・レビュー判定の確認事項1）。CBL 1st / CBLEVP / CBLP / ReC-MST / ReC-SKY は50件以下で1画面に収まるため、`searchStatus()` は `/ 全` を付けず **`N 件を表示`** になる（1.0 は `全 N 件` と書いていた＝CBLOS の行に自分で書いた規則を他の5件に当てていなかった）。設計担当が `vm` で本物の `searchStatus()` を読み、スナップショット（2,791枚）の prefix 別枚数を渡して9件とも独立に再現。⭐ 件数そのものは1.0から不変・実装は無変更。実装状況表を更新（§3・§4 は実装・レビュー合格済み `d86d4205`）。§10 の派生候補を起票案にした |

### 実装状況

| 項目 | 状態 |
|---|---|
| §3-1 `meta.sets` に9行を追記 | ✅ 実装済み（`d86d4205`）・レビュー合格 |
| §3-2 `meta.subtypes` に3語を追記 | ✅ 実装済み（`d86d4205`）・レビュー合格 |
| §3-3 `meta.types` に3語を追記 | ✅ 実装済み（`d86d4205`）・レビュー合格（Q2 は既定どおり同梱） |
| §4 生成物（`build:cards` ＋ `build-tournament-pages.mjs --no-scan`） | ✅ 実装済み（`d86d4205`・1,329ファイル）・レビュー合格 |
| 最終承認 | ⏳ ユーザー判断（設計担当の適合確認は済み＝`設計確認_2026-12-05.md`） |
| 本番公開（期限: 遅くとも 2026-12-11） | ⏳ ユーザー判断（承認後に `push待ち`） |
| §7 発売日の `legality` 追従（V7） | ⏳ 2026-12-11・12-12 の朝（実装・レビューの範囲外） |

---

## 1. 目的と範囲

新弾 **.asphodel/cantabile**（発売 2026-12-11）のカードが 2026-12-05 に公式APIへ入った。
同日の cron がカード 2,791 ページ・セット 73 ページ・sitemap・トップの静的リンクを自動生成・公開したが（`4a2af5ed`）、
**手で足す辞書は cron では埋まらない**ため、最後の `npm run validate` が `meta.sets` 未登録 9件で exit 1 になった。

### やること

- `data/translations.js` の **`meta.sets`（9行）／`meta.subtypes`（3語）／`meta.types`（3語）** に追記する
- 生成物（カードページ・セットページ・トップ・`cards/index.html`・sitemap・**大会デッキページ**）を再生成してコミットする
- **和訳（#154）を待たず、本件だけ先に単独で公開する**（ユーザー決定。期限は遅くとも発売日 2026-12-11）

### やらないこと

- **`terms`（新キーワード）は #154 で足す**（ユーザー決定。中核語が訳文側のゲートになるため訳語と同時に決める）。候補の実測一覧だけ §8 で引き継ぐ
- `meta.rarities` / `meta.classes` / `meta.elements` は**追記不要**（実測で抜けなし＝§2-3）。属性玉の再生成も不要
- メタ索引（`gen-card-meta-index.mjs`）の再生成は**不要**（入力に `meta` を使わない＝`I18N.cards` だけを読む）
- 新弾の見張り（判断点1）は cron の赤で検出済みなので不要。cron の自動公開（判断点4）は既に起きたので許容済み

---

## 2. 実測（2026-12-05・設計担当）

スナップショット: `tmp/api-cache/cards-snapshot.json`（`fetched_at` **2026-12-05T11:31:50Z**・**2,791枚**）。
比較の旧スナップショットは 2026-11-26 取得の 2,535枚。
⭐ **辞書なしの隔離ツリーでこのスナップショットから回した生成物は `HEAD`（cron の `4a2af5ed`）とバイト一致した**
（差分は `data/tournaments/index.json` の `updatedAt` だけ）＝**cron 以降の API ドリフトは 0**。

### 2-1. 新しい prefix 9件（`release_date` と `created_at` は9件とも同じ）

すべて `release_date` **2026-12-11**・`created_at` **2026-12-05T00:43:21.492Z**。
`/featured-sets` の先頭グループ `.asphodel/cantabile` に **9件とも**入っている（⭐ PD-* / ReC-* も新弾の同梱製品と確定）。

| prefix | API のセット名 | 版数 | カード数（＝API `prefix=` の `total_cards`） | うち新規カード | レアリティ内訳（版） |
|---|---|---:|---:|---:|---|
| `CBL` | .asphodel/cantabile | 178 | **178** | 172 | 1:47 / 2:48 / 3:50 / 4:33 |
| `CBL 1st` | .asphodel/cantabile First Edition | 26 | **23** | 23 | 5:10 / 7:15 / 8:1 |
| `CBLEVP` | .asphodel/cantabile Event Pack | 31 | **30** | 0 | 2:9 / 3:8 / 4:12 / 5:2 |
| `CBLOS` | .asphodel/cantabile: Opus Spotlights | 7 | **7** | 7 | 5:7 |
| `CBLP` | .asphodel/cantabile: Pantheon | 19 | **19** | 19 | 2:9 / 3:5 / 4:4 / 5:1 |
| `PD-HMO` | Pantheon Deck Hemomancer | 78 | **78** | 12 | 1:27 / 2:23 / 3:21 / 4:6 / 5:1 |
| `PD-SKY` | Pantheon Deck Sky**’**s Cantatrice（⚠️ 曲がった引用符 U+2019） | 80 | **80** | 31 | 1:35 / 2:17 / 3:18 / 4:9 / 5:1 |
| `ReC-MST` | Re:Collection Master Directive | 35 | **34** | 27 | 1:17 / 2:5 / 3:7 / 4:4 / 5:1 / 7:1 |
| `ReC-SKY` | Re:Collection Sky**'**s Cantatrice（ASCII の `'`） | 37 | **36** | 26 | 1:16 / 2:4 / 3:11 / 4:4 / 5:1 / 7:1 |

- 「うち新規カード」は prefix ごとの数で、**重複がある**（1枚が複数の新 prefix に入る）。全体の数は §2-2
- 消えた prefix は 0 件

### 2-2. 新規と再録

| 区分 | 枚数 |
|---|---:|
| 新規カード（旧スナップショットに無い slug） | **256**（2,535 → 2,791 の差と一致。⭐ 256枚すべてが上の9 prefix のどれかに入る） |
| 再録（旧スナップショットにあった slug で、新 prefix の版を持つ） | **129** |
| 新 prefix の版を持つカードの合計 | **385** |

### 2-3. 辞書に無い値（⭐ 索引を経由せず、スナップショットの全 2,791枚＝未訳・再録を含めて数えた）

| 辞書 | 無い値 | 該当カード | 新弾由来か |
|---|---|---|---|
| `meta.sets` | 上の9件 | 385枚 | 新弾 |
| `meta.subtypes` | **`SONG`**（7枚）・**`PROGRAM`**（22枚）・**`SIGNATURE`**（2枚） | 31枚（すべて新規カード） | 新弾 |
| `meta.types` | **`UNLOCKABLE`**（7枚・すべて新規） | `aiss-yustera` `angel-in-disguise` `chromatic` `let-my-thunder-be-heard` `re-spark` `skyward-requiem` `sweet-pink-parfait` | 新弾 |
| `meta.types` | ⚠️ **`MASTERY`**（5枚）・**`STATUS`**（1枚） | `divine-comedy` `fractured-memories` `phantasmagoria` `servile-possessions` `shifting-currents`／`crowds-favor` | ⚠️ **新弾ではない＝既存の抜け**（`crowds-favor` は今回 PD-HMO/PD-SKY に再録されたが、型は以前から `STATUS`） |
| `meta.rarities` | なし（1〜9 の9種がすべて既存） | — | — |
| `meta.classes` | なし | — | — |
| `meta.elements` | なし（新規カードの属性は既存13種のうち10種） | — | **属性玉の作業は不要** |

- ⚠️ ⭐ **cron の `validate` が `meta.subtypes covers all subtypes — 158種` で緑なのは、検査が索引（翻訳済み slug だけ）を見ているから**。
  `SONG` 等は**未訳カードにしか無い**ので、**和訳（#154）を入れた瞬間に exit 1 になる地雷**だった（#138 の `JELLYFISH` 型）。
  本件で先に足すので #154 は踏まない
- ⚠️ **`meta.types` には `validate` の検査がそもそも無い**（`meta.subtypes` / `meta.rarities` / `meta.sets` だけ）。
  症状は **タイプ行・収録セット表の型が素の英字**（`UNLOCKABLE` / `MASTERY` / `STATUS`）／**タイプ絞り込みのチップが無い**（`fillChips()` は `meta.types` のキーからチップを作る）。
  `MASTERY` / `STATUS` は**何か月も気づかれずに残っていた**＝同型の無言の fail-open（→ §10 派生候補）
- 既存訳との整合: `マスタリー`（`terms.mastery` と訳文 11 箇所）・`ステータス`（訳文 17 箇所。`crowds-favor` の訳文「観衆の支持」ステータス）・`プログラム`（`data/tl/prd-1st.js` の「プログラムカード」）は既訳に実績がある。`ソング` / `シグネチャー` / `アンロッカブル` は新出

### 2-4. 辞書を足すと「代表画像」が変わる（⭐ 本件の差分の大半はこれ）

`meta.sets` の並びは**版の正規順序の第2キー**（`shared/js/card-i18n.js` の `editionOrder()`）。
9件とも発売日が同じなので、**未登録のあいだは全員 9999 で同着→レアリティ→カード番号→版slug** で決まっていた代表版が、
登録すると**§3-1 の並び順で決まる**。実測で **48枚**の代表版が変わる:

| 変化（辞書なし → 辞書あり） | 枚数 |
|---|---:|
| PD-SKY → CBL | 17（r1:7・r3:5・r2:3・r4:2） |
| PD-HMO → CBL | 10（r2:4・r1:3・r3:2・r4:1） |
| ReC-MST → CBL | 5 |
| ReC-SKY → PD-SKY | 7 |
| PD-SKY / ReC-SKY → **CBLOS（r5）** | **4**（`aiss-yustera` `chromatic` `let-my-thunder-be-heard` `skyward-requiem`） |
| CBLEVP / ReC-MST / ReC-SKY → PD-HMO / PD-SKY / ReC-MST | 5 |

- 代表版は **og:image・本文の画像・大会デッキのタイル**に出るので、**大会デッキページ 916件すべての画像URLが変わる**（§5）。
  例: `safeguard-amulet` は辞書なし **ReC-SKY 版 `oIqai7OB7E.jpg`** → 辞書あり **PD-HMO 版 `xwxIrafg5s.jpg`**
- ⚠️ 4枚（上表の CBLOS 行）は**ウルトラレア（r5）の Opus Spotlights 版が代表**になる（PD-SKY / ReC-SKY の低レアリティ版より前に並ぶため）。
  前例（PRDG・RDOA を本編・1st の次に置いた）に倣った結果で、**意図どおり**として扱う。嫌なら §9 Q3

---

## 3. 変更内容（`data/translations.js` のみ）

### 3-1. `meta.sets` — 先頭（`Distorted Reflections Alter Ed.（DTR Alter）` の**直前**）に9行を追記

```js
      { label: ".asphodel/cantabile（CBL）", prefixes: ["CBL"] },
      { label: ".asphodel/cantabile 1st Ed.（CBL 1st）", prefixes: ["CBL 1st"] },
      { label: ".asphodel/cantabile: Opus Spotlights（CBLOS）", prefixes: ["CBLOS"] },
      { label: ".asphodel/cantabile: Pantheon（CBLP）", prefixes: ["CBLP"] },
      { label: "Pantheon Deck Hemomancer（PD-HMO）", prefixes: ["PD-HMO"] },
      { label: "Pantheon Deck Sky's Cantatrice（PD-SKY）", prefixes: ["PD-SKY"] },
      { label: ".asphodel/cantabile Event Pack（CBLEVP）", prefixes: ["CBLEVP"] },
      { label: "Re:Collection Master Directive（ReC-MST）", prefixes: ["ReC-MST"] },
      { label: "Re:Collection Sky's Cantatrice（ReC-SKY）", prefixes: ["ReC-SKY"] },
```

- **ラベルの書式**は既存に揃えた: `First Edition` → `1st Ed.`（PRD 1st・RDO 1st と同じ）／`: Pantheon`・`Event Pack` はそのまま（PRDP・PRDEVP と同じ）／
  `Re:Collection …` は API 名そのまま（ReC-AUR・ReC-HVF と同じ）／`Pantheon Deck …` は API 名そのまま（前例なし。RDOPD は `Radiant Origins Pantheon Decks`）
- ⚠️ **引用符は2件とも ASCII の `'` に揃える**（API では PD-SKY だけ曲がった `’`。既存の `Heaven's Favored`・`Proxia's Vault` が ASCII）
- **並び順**: 前例（PRD: 本編→1st→Grimoire→Pantheon→Starter→Draft Pack→Event Pack／RDO: 本編→1st→Armaments→Pantheon→Pantheon Decks→Event Pack→ReC）に倣い
  **本編 → 1st → 特殊製品（Opus Spotlights）→ Pantheon → Pantheon Deck → Event Pack → Re:Collection**。同種の2件は prefix の英字順
- ⚠️ ⭐ **既存の63行は1行も動かさない**（並べ替えは版順序の第2キーに効き、既存カードの代表画像が動く）。**先頭への追記だけ**
- ⚠️ **9行の並びを変えると代表版が変わる**（§6 B3: prefix の英字順に並べると 19枚が変わる）。**上のとおりの順で書く**

### 3-2. `meta.subtypes` — 3語をアルファベット順の位置に追記

| キー | 訳語 | 置き場（同じ行の直前のキー） |
|---|---|---|
| `PROGRAM` | `プログラム` | `POWERCELL: "パワーセル",` の直後 |
| `SIGNATURE` | `シグネチャー` | `SIEGEABLE: "攻城可能",` の直後 |
| `SONG` | `ソング` | `SOLVENT: "溶剤",` の直後 |

### 3-3. `meta.types` — 3語をアルファベット順の位置に追記

| キー | 訳語 | 置き場 | 由来 |
|---|---|---|---|
| `MASTERY` | `マスタリー` | `"LESSER BOON": "小さな恩恵",` の後（`PHANTASIA` の前） | 既存の抜け |
| `STATUS` | `ステータス` | `REGALIA: "レガリア",` の後（`TOKEN` の前） | 既存の抜け |
| `UNLOCKABLE` | `アンロッカブル` | `UNIQUE: "ユニーク",` の後（`WEAPON` の前） | 新弾 |

- 置き場は可読性のため。⭐ **出力には影響しない**（`fillChips()` はキーを `.sort()` する／ページはキーで引く）
- ⚠️ **`MASTERY` / `STATUS` は新弾由来ではない**。範囲を広げた判断と理由は §9 判断済み D3（ユーザーが狭めるなら §5 の B 列の数になる）

---

## 4. 実装の手順

⭐ **前提: 2026-12-10 までに実装する**（12-11 は API の `legality` が反転する＝§7。その日に回すと 🚫 が外れる差分が混ざる）。

1. **スナップショットを取り直す**（固定を外した状態で1回）。辞書なしの隔離ツリー A を `git archive HEAD` で作り、
   `node_modules` を symlink、`tmp/api-cache/cards-snapshot.json` をコピーして、**固定を外して** `node scripts/build-card-pages.mjs` を回す
   （⭐ これで `featured-sets` も取り直される。CLAUDE.md「固定すると `data/featured-sets.json` も取り直されない」）
2. **A が HEAD と一致するかを見る**（`diff -rq`。期待: `data/tournaments/index.json` 以外は差分0。ただし大会ページは 6. まで回していないので未比較）
   - 一致しない（cron 以降に API ドリフトがあった）とき:
     **「A≠HEAD のファイル集合」と、後で出る「B≠A のファイル集合」が交わらなければ、B≠A のファイルだけをコミットする**（ドリフトは翌朝の cron に任せる）。
     **交わる（同じファイル内に同居する）なら、翌朝の cron のコミットを `git pull --rebase` で取り込んでから手順1からやり直す**。どちらの場合も報告に書く
3. 作業ツリーの `data/translations.js` に §3 を適用する
4. ⭐ **以降は `export GA_SNAPSHOT_MAX_AGE_MIN=0`**（前置きの代入は1コマンドにしか効かない＝CLAUDE.md の #140）。
   A の `tmp/api-cache/featured-sets.json` を作業ツリーへコピーしておく
5. `node scripts/build-card-pages.mjs`
6. `node scripts/build-tournament-pages.mjs --no-scan`（⭐ 代表画像が変わるので**必須**。忘れると翌朝の cron が 916ファイルを無レビューで出す）
   → **`data/tournaments/index.json` の差分が `updatedAt` の1行だけであることを確かめてから** `git checkout -- data/tournaments/index.json`
7. `npm run validate`（exit 0）
8. コミット（`data/translations.js` と §5 の生成物。パスを明示してステージ。`git add -A` 禁止）
- ⚠️ `gen-tl-json.mjs` / `en-effect-baseline.mjs` / `gen-card-meta-index.mjs` は**回さない**（入力が変わらない）
- ⚠️ ⭐ **push 時の注意（ユーザー向け・承認コメントにも書く）**: push までに cron が進むと `git pull --rebase` で**生成物が衝突しうる**
  （とくに 12-11 以降は `legality` 反転で 231 ページ前後が cron 側でも変わる）。⚠️ **手で解消しない**——
  衝突したら cron 側を取り、`data/translations.js` だけを残して **4.〜6. を回し直す**

## 5. 本件由来の差分（隔離ツリーで実測・2026-12-05 のスナップショット）

`data/tournaments/index.json`（`updatedAt` だけ・コミットしない）を除く。

| 種別 | **C: 既定（§3 すべて）** | B: `MASTERY`/`STATUS` を足さない場合 | 内訳 |
|---|---:|---:|---|
| `cards/<slug>/index.html` | **390** | 385 | 新 prefix の版を持つ 385枚すべて（パンくず・収録セット表のラベル／うち48枚は代表画像）＋ C は `MASTERY` の5枚 |
| `sets/<set>/index.html` | **19** | 9 | 新9セット（タイトル・見出し・型）＋ C は型ラベルが出る既存10セット（`ambsd` `dtrsd` `p24` `p25` `pp1` `prd` `ptm` `rdop` `rdopd` `rec-brv`） |
| `tournaments/<id>/decks.html` | **916** | 916 | 全件（代表画像の URL。§2-4） |
| `cards/index.html` / `index.html` / `sitemap.xml` / `data/translations.js` | **4** | 4 | ラベル／ラベル／新9セットの URL の**位置**（件数 3,786 は不変）／本体 |
| **合計** | **1,329** | **1,314** | |

- ⭐ **辞書なし（A）では大会ページは `index.json` 以外 0 ファイル**＝916件はすべて本件の辞書が原因
- ⚠️ **スナップショットが設計時と違えば数は動きうる**（2. で A≠HEAD になった場合）。そのときは**数の違いと理由を報告**する

---

## 6. 検証項目

### 6-1. 検証項目

| # | 項目 | 期待値 |
|---|---|---|
| **V1** | `meta.sets` の検査 | `npm run validate` exit 0・成功行 **`meta.sets covers all sets — 73件`**／`build:cards` の完走サマリに **`⚠ meta.sets 未登録のセット` の行が出ない**。⭐ 辞書なし（A）では exit 1・`UNREGISTERED SETS (meta.sets)` に `cbl cbl-1st cblevp cblos cblp pd-hmo pd-sky rec-mst rec-sky` の9件（設計時に実測済み） |
| **V2** | トップの絞り込みの選択肢 | `#f-set` の **2〜10番目**（1番目は `エキスパンション（全て）`）が §3-1 の9ラベルと**この順で一字一句一致**し、**11番目が `Distorted Reflections Alter Ed.（DTR Alter）`**。デッキ構築の `fillSetSelect()` も同じ並び。検索語なしで選ぶと: CBL **`50 件を表示 / 全 178 件`**／CBL 1st **`23 件を表示`**／CBLEVP **`30 件を表示`**／CBLOS **`7 件を表示`**／CBLP **`19 件を表示`**／PD-HMO **`50 件を表示 / 全 78 件`**／PD-SKY **`50 件を表示 / 全 80 件`**／ReC-MST **`34 件を表示`**／ReC-SKY **`36 件を表示`**。⭐ `/ 全 N 件` が付くのは **50件を超える3件（CBL・PD-HMO・PD-SKY）だけ**——`searchStatus()` は `total > shown` のときしか付けない（1.1 で訂正。1.0 は50件以下の5件にも `全 N 件` と書いていた） |
| **V3** | セット一覧 | `cards/index.html` の先頭グループ `.asphodel/cantabile` の `cp-setlist` が **§3-1 の順に9ラベル**（`CBL 178枚 → CBL 1st 23枚 → CBLOS 7枚 → CBLP 19枚 → PD-HMO 78枚 → PD-SKY 80枚 → CBLEVP 30枚 → ReC-MST 34枚 → ReC-SKY 36枚`）。辞書なしでは素の prefix が英字順（`CBL, CBL 1st, CBLEVP, CBLOS, …`）。トップ `index.html` の静的セットリンクの先頭グループも同じ9ラベル・同じ順。⚠️ `'` は HTML で `&#39;` にエスケープされる（既存の `Heaven&#39;s Favored` と同じ）＝正常 |
| **V4** | 列挙値の網羅（⭐ 索引を経由しない） | 下の §6-3 のスクリプトが **`2791枚 {}`** を出す（辞書なしでは `sets` 9件・`types` 3件・`subtypes` 3件）。⚠️ **`validate` の `meta.subtypes` 行（158種）はこの項目の根拠にならない**（B2） |
| **V5** | 本件由来の差分 | §5 の C 列と**ファイル集合・件数が一致**（1,329）。加えて代表画像の実例: `cards/safeguard-amulet/index.html` の og:image が **`xwxIrafg5s.jpg`**（変更前 `oIqai7OB7E.jpg`）／`cards/chromatic/` が **`tFIlwPNXMD.jpg`**（CBLOS 版。変更前 `v1RKVjQW7D.jpg`）／`cards/beatrice-cybernetic-catalyst/` が **`d8TxoP4Poz.jpg`**（CBL r1。変更前 ReC-MST 版 `JLXiWnvIT8.jpg`）。大会デッキの `safeguard-amulet` のタイルも `xwxIrafg5s.jpg` |
| **V6** | 絞り込みを足したときの4副作用（M1-b） | 下表 |
| **V7** | 発売日の `legality` 追従 | §7（⚠️ 実装・レビューの範囲外） |

**V6 の4副作用**（トップ・検索語なし・ローカルサーバーで）:

| 副作用 | 期待値 |
|---|---|
| 絵柄の追従 | 絞り込みなしで `safeguard-amulet` のタイル画像が **`xwxIrafg5s.jpg`**（PD-HMO 版）／`#f-set` で **ReC-SKY** を選ぶと同じカードのタイルが **`oIqai7OB7E.jpg`**（ReC-SKY 版）に変わる |
| 共有URL | CBL を選ぶと URL に **`set=CBL`**／`/?set=CBL` を開くと `#f-set` が `.asphodel/cantabile（CBL）` で復元される（辞書なしでは「全て」のまま）／⭐ **回帰**: `/?set=DTR+Alter` を開くと **`Distorted Reflections Alter Ed.（DTR Alter）`** が復元される（先頭に9行入って添字がずれても prefix で引くので壊れない＝#20） |
| バッジ集計 | `#filter-toggle-badge` は **CBL を選ぶ前と後で同値**（エキスパンションは `<select>` なので数えない＝#124。絶対値は書かない） |
| 件数表示 | V2 の件数表示と同じ |

### 6-2. 破壊試験（⭐ 基準: **完成版（§3 適用後）から1点だけ戻す／壊す**。設計担当が隔離ツリーで実測済み）

| # | 壊し方 | 期待値（設計時の実測） | 守っている項目 |
|---|---|---|---|
| **B1** | `meta.sets` から ReC-SKY の1行だけ消す | `validate` **exit 1**・`UNREGISTERED SETS` に **`rec-sky` の1件だけ** | V1 |
| **B2** | `meta.subtypes` から `SONG` だけ消す | ⚠️ **`validate` は exit 0 のまま**（`meta.subtypes covers all subtypes — 158種`）＝**`validate` には識別力が無い**。§6-3 のスクリプトは **`2791枚 {"subtypes":["SONG"]}`** | V4（⭐ スクリプトのほうで測る理由） |
| **B3** | §3-1 の9行を **prefix の英字順**（`CBL 1st, CBL, CBLEVP, CBLOS, CBLP, PD-HMO, PD-SKY, ReC-MST, ReC-SKY`）に並べ替える | **代表版が 19枚変わる**（CBL → CBL 1st が13枚・PD-* → CBLEVP が6枚）。例: `beatrice-cybernetic-catalyst` の og:image が `d8TxoP4Poz.jpg` → **`gwBM5LBXY9.jpg`**（CBL 1st r7） | V5 |
| **B4** | 9行を `meta.sets` の**末尾**（`LGS Demo 2022（DEMO22）` の後）に置く | ⚠️ **代表版は1枚も変わらない**（9件とも発売日が他と違うので第2キーの相対順だけが効く）＝**V5 では落ちない**。**V2 の「2〜10番目」で落ちる** | V2 |

- ⚠️ B2・B4 は「落ちない」ことが期待値。⭐ **どの項目がどの壊し方を受け持つかを分けるために置いている**（CLAUDE.md の6度の教訓）
- ⭐ 復旧は**原本を退避して `cp` で戻す**（`git checkout --` を使わない）。隔離ツリーで行い、作業ツリーで壊さない

### 6-3. V4 のスクリプト（コミットしない・`tmp/<役割>/` に置いて実行）

```js
// usage: node v4.mjs <root>  — スナップショットの全カード（未訳・再録を含む）の列挙値が meta にあるか
import fs from "fs"; import path from "path";
const root = process.argv[2]; const g = {};
new Function("window", fs.readFileSync(path.join(root, "data/translations.js"), "utf8"))(g);
const m = g.GA_I18N.meta;
const cards = JSON.parse(fs.readFileSync(path.join(root, "tmp/api-cache/cards-snapshot.json"))).cards;
const miss = {}; const add = (k, v) => { (miss[k] ??= new Set()).add(v); };
for (const c of cards) {
  for (const k of ["classes", "types", "subtypes"]) for (const v of c[k] || []) if (!(v in m[k])) add(k, v);
  for (const v of [c.element, ...(c.elements || [])].filter(Boolean)) if (!(v in m.elements)) add("elements", v);
  for (const e of c.editions) {
    if (!(String(e.rarity) in m.rarities)) add("rarities", e.rarity);
    if (!m.sets.some((s) => s.prefixes.includes(e.set.prefix))) add("sets", e.set.prefix);
  }
}
console.log(cards.length + "枚", JSON.stringify(Object.fromEntries(Object.entries(miss).map(([k, s]) => [k, [...s].sort()]))));
```

設計時の実測: 辞書なし `2791枚 {"sets":[…9件],"types":["MASTERY","STATUS","UNLOCKABLE"],"subtypes":["PROGRAM","SIGNATURE","SONG"]}`／
B 列（`MASTERY`/`STATUS` なし）`2791枚 {"types":["MASTERY","STATUS"]}`／**C 列（既定）`2791枚 {}`**

---

## 7. 発売日の `legality` 追従（V7・⚠️ 実装・レビューの範囲外）

### 7-1. いまの状態（2026-12-05 の実測）

| 区分 | `legality` | 枚数 |
|---|---|---:|
| 新規カード | `{"STANDARD":{"limit":0}}` | 230 |
| 新規カード | `{"DRAFT":{"limit":0},"STANDARD":{"limit":0}}`（うち Boon 14） | 25 |
| 新規カード | `{"DRAFT":null,"STANDARD":{"limit":0}}`（`dielectric-prelate`） | 1 |
| 再録 | `null` | 123 |
| 再録 | 制限あり（`crowds-favor` `pantheon-barrier` `shared-fervor` `erupting-rhapsody` `lesser-boon-of-notus` `lesser-boon-of-virelai`） | 6 |

- 静的カードページで **`🚫 使用禁止` を含むのは 262ページ**（新規 231＋既存 31）。git の `HEAD` で `git grep -l "🚫 使用禁止" HEAD -- 'cards/*/index.html' | wc -l`
- ⭐ ブラウザ面（トップ・モーダル・デッキ構築）はライブ API を読むので**反転すれば即座に外れる**。静的ページだけが cron 待ち

### 7-2. 誰が・いつ・何を測るか

**担当: 2026-12-11 と 12-12 の朝にセッションを開いたリード**（または設計担当）。#152 の R3（12-11 朝の cron 追従確認）と**同じ機会に一緒に測る**。

1. `gh run list --workflow build-tournaments.yml --limit 3` で **12-11 03:37 JST 枠の run が来て緑か**を見る（⚠️ 定時実行は遅れ・欠測がある＝CLAUDE.md。来ていなければ `gh workflow run build-tournaments.yml` を**ユーザーに諮る**）
2. API の反転を測る: スナップショットを取り直し（固定を外す）、§7-1 の表を数え直す。⭐ **前例（PRD）は発売日に 230枚が `{}` へ**。予想は「新規 230枚が `{}`、Boon 等パンテオン専用は残る」だが**断定しない**（実測で確定する）
3. cron のコミット後、`git fetch origin && git grep -l "🚫 使用禁止" origin/main -- 'cards/*/index.html' | wc -l` が **262 から（反転した枚数ぶん）減った**こと。サンプル: `cards/protocol-awaken/`（CBL のみ・新規）から `🚫 使用禁止：スタンダード` が消える
4. ⚠️ **API の反転が 12-11 の cron より後なら 12-12 の cron で追従する**。12-12 朝も同じ手順で見る。⚠️ 手で `build:cards` を回すなら `GA_SNAPSHOT_MAX_AGE_MIN` を外し、「N枚から 🚫 が消える」を先に宣言する（#138）
5. ⚠️ ⭐ **#152 の注記との関係**: CLAUDE.md に「PRD シーズン禁止の3枚（`baleful-oblation` `fabled-azurite-fatestone` `spirit-blade-ascension`）が API でも `{"STANDARD":{"limit":0}}` を返し、🚫 と ⛔ が二重に出ている」とある（2026-12-05 の実測でも3枚とも同じ値）。
   12-11 に PRD シーズンが終わり CBL シーズン（`abnegation` `burst-asunder` `mend-flesh`・API は現在 `null`）が始まるので、
   **(a) PRD の3枚の API 値が外れるか／(b) CBL の3枚に API が limit 0 を付けるか**を同じ機会に測り、#152 に記録する（扱いの判断は #152 の設計書 §7）。
   ⚠️ **本件（#153）は `legality` を一切触らない**——**反転が「発売による解禁」なのか「季節禁止の切り替え」なのかを、対象（新弾に固まっているか・シーズン禁止の6枚か）で見分ける**
6. 結果は **#153 にコメント**する（クローズ後なら #152 のほうへ。⚠️ どちらに書いたかを両方から辿れるようにする）

⚠️ ⭐ **この確認は期限つきの残作業**（CLAUDE.md の #139 の教訓）。**#153 を承認してクローズしても、#152 が `保留` で開いていて R3 として同じ日に測る**ので辿れる。
#152 が先に閉じる場合は、#153 をクローズせず開けておくこと（承認コメントで判断する）。

---

## 8. #154（和訳）への引き継ぎ

- ⭐ **`meta.subtypes` の `SONG` / `PROGRAM` / `SIGNATURE` は本件で入る**ので、和訳を入れても `validate` は落ちない。
  ⚠️ **訳文で別の語を使うなら（例: 「歌」）、`meta.subtypes` の訳語も同じコミットで直す**（`highlightSubtypes()` がサブタイプの訳語を本文でハイライトする）
- `meta.types` の `UNLOCKABLE`（アンロッカブル）も同様
- **新キーワード候補**（新規 256枚の英語効果文の太字から、既訳 `terms` のキーに当たらないものを機械抽出。⚠️ 太字の区切りで切っただけの粗い一覧＝**人が読んで判断すること**）:

| 太字の語 | カード数 | 例 |
|---|---:|---|
| `Casella Sings` | 18 | `angelic-barrette` `casella-skys-cantatrice` `casellas-encore` |
| `Compiled` | 13 | `beatrice-cybernetic-catalyst` `beatrice-program-architect` `cpu-bot` |
| `Aria` | 8 | `casella-volant-songstress` `casella-wistful-refrain` `chromatic` |
| `On Premiere` | 7 | `aiss-yustera` `angel-in-disguise` `chromatic` |
| `Static` | 4 | `arclight-onslaught` `galvanic-necklace` `lucan-reactive-generator` |
| `Training` | 3 | `blighthearted-sojourn` `greater-boon-of-cinderplanning` `trial-wayfinder` |
| `Devoted` / `Devoted to Faust` | 3 / 3 | `devotions-guidance` `pious-devotee`／`corrupted-farmhand` `extract-consciousness` |
| `Spirit Dissonance` | 3 | `spirit-of-dissonant-fire` 他 |
| `Finale —` | 2 | `angel-in-disguise` `let-my-thunder-be-heard` |
| `Aenean Progression` | 1 | `purging-interference` |

- ⚠️ `buff`（20枚）は **`**buff** counter` の太字区切り**で、既訳の `buff counter` に当たる（#73 の罠）。候補ではない
- 抽出は太字マークを除去する前の区切りで行ったので、**中核語の判定は #154 で `clean()`（CLAUDE.md）してから**やり直すこと

---

## 9. 判断済み事項と、ユーザーが設計確認で決める点

### 判断済み（design）

| # | 判断 | 理由 |
|---|---|---|
| D1 | 9件とも新弾の同梱製品として `meta.sets` の先頭へ | `release_date`・`created_at` が9件とも同一／`/featured-sets` の `.asphodel/cantabile` グループに9件とも入っている |
| D2 | 並び順は §3-1（前例の製品種別順） | PRD・RDO の前例。同日内の第2キーとして決定的 |
| D3 | `meta.types` に `MASTERY` / `STATUS` も同梱する（既存の抜け） | 同じ辞書・同じ症状（素の英字・チップ無し）で、本件の実測で見つかった。追加は15ファイル（すべて型ラベルの差し替え）。別 issue にすると同じ手順をもう1周回すことになる |
| D4 | 引用符は ASCII `'` に揃える | 既存2件が ASCII |
| D5 | 大会デッキページ 916件を本件のコミットに含める | 代表画像が変わるため。含めないと翌朝の cron が無レビューで出す（CLAUDE.md「一緒に出るもの」） |

### ユーザーが設計確認で決める点

| # | 問い | 既定（このまま実装される） |
|---|---|---|
| **Q1** | §3-1 の9ラベルの表記（とくに `Pantheon Deck …` と `Opus Spotlights` の書き方） | §3-1 のとおり |
| **Q2** | `MASTERY` / `STATUS` を本件に同梱するか（D3） | 同梱する（1,329ファイル）。外すなら 1,314 ファイル・派生 issue にする |
| **Q3** | CBLOS（Opus Spotlights・全7枚 UR）を Pantheon より前に置くか | 前に置く（4枚の代表画像が UR の Opus Spotlights 版）。PD/ReC の通常版を優先したいなら CBLOS を ReC-SKY の後ろへ（⚠️ その場合 §5・V5 の期待値を設計担当が測り直す） |
| **Q4** | サブタイプ・タイプの訳語（`ソング` `プログラム` `シグネチャー` `アンロッカブル`） | 表のとおり（#154 で訳文と揃えて直してよい） |

## 10. 派生候補（起票は設計担当の判断・本件では扱わない）

- **`meta.types` と `meta.subtypes` の検査を「スナップショット由来」にする**: いまの `validate` は `meta.types` を見ず、`meta.subtypes` は索引（翻訳済み slug）しか見ない。
  ⭐ `meta.rarities` の検査と同じく**スナップショットから全値を観測**すれば、`MASTERY`/`STATUS` のような長期の抜けと `SONG` のような地雷を当日に止められる。
  ⚠️ スナップショットが無いときはスキップ（`meta.rarities` と同じ流儀）。**#153 の完了後に起票を検討**
- ⭐ **1.1（2026-12-05）: 起票が妥当と判断し、起票案にした** → `docs/design/未採番-型とサブタイプ辞書の検査/起票案_2026-12-05_型とサブタイプ辞書の検査.md`。
  ⚠️ **`gh issue create` はリードがユーザーに確認してから**（投函直前に症状を実測で再現させること）
