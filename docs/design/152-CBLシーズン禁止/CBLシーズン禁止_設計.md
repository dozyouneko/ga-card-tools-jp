# #152 CBLシーズン禁止 設計書

**呼び名「CBLシーズン禁止」**／issue #152／起票案 `起票案_2026-12-03_CBLシーズン禁止.md`（同フォルダ）

## 改版履歴

| 日付 | 版 | 内容 |
|---|---|---|
| 2026-12-03 | 1.0 | 初版。起票案の実測を隔離ツリーで設計担当が独立に再測定し、検証項目・破壊試験の期待値を確定 |
| 2026-12-03 | 1.1 | 実装（`02670a73`）・レビュー合格を受けて承認（→ 継続）。§3-1/§3-2 を実装済みに。残作業 R1〜R3（push・B&R 告知・12-11 の cron 追従）の扱いは `承認_実装_2026-12-03.md` |

### 実装状況

| 項目 | 状態 |
|---|---|
| §3-1 `data/seasonal-banlist.json` の更新 | ✅ 実装済み（`02670a73`・2026-12-03 承認） |
| §3-2 `build:cards` の生成物（3ページ） | ✅ 実装済み（`02670a73`） |
| 本番公開（期限 2026-12-10 中） | ⏳ ユーザー判断（`push待ち`） |
| §6 12-11 朝の cron 追従確認 | ⏳ 設計担当（2026-12-11） |
| §6 B&R 別告知を読んで改版するか判断 | ⏳ 設計担当（2026-12-03 時点で未公開を確認） |

---

## 1. 目的

公式告知 <https://www.gatcg.com/article/asphodel-cantabile-seasonal-banlist>（2026-11-16 公開）に従い、
**2026-12-11 から Standard のシーズン禁止を PRD シーズン → CBL シーズンへ切り替える**。

| シーズン | カード（slug） | 期間 |
|---|---|---|
| PRD（既存） | `baleful-oblation` / `fabled-azurite-fatestone` / `spirit-blade-ascension` | 2026-08-21 〜 **2026-12-10**（今回埋める） |
| **CBL（新規）** | **`abnegation` / `burst-asunder` / `mend-flesh`** | **2026-12-11 〜（終了日未定＝`null`）** |

⚠️ 危険なのは CBL 側（未登録のまま 12-11 を越えると禁止の見落とし＝大会で失格しうる向き）。

## 2. スコープ

- ✅ **含む**: `data/seasonal-banlist.json` の更新、`npm run build:cards` の生成物のうち本件で変わる3ページ
- ❌ **含まない**（⚠️ 実装しないこと）:
  - コード（`shared/js/card-i18n.js` ほか）の変更。**判定ロジックは #34 のまま1行も触らない**
  - 「公式APIの `legality` にシーズン禁止が載り、🚫 と ⛔ が二重表示になる」件の扱い（§7 の判断待ち）
  - `CLAUDE.md` の「公式APIは季節禁止を持たない」記述の訂正（同上・設計担当の担当）
  - 新弾のカード・辞書（#153）・和訳（#154）
- UI の見た目は変わらない（既存の予告・禁止の表示がデータで出るだけ）ので**モックは作らない**

## 3. 変更内容

### 3-1. `data/seasonal-banlist.json`

1. PRD ブロックの `"effectiveTo": null` を **`"effectiveTo": "2026-12-10"`** にする（他のキーは変えない）
2. `seasons` 配列の**末尾**に次のブロックを追記する（キーの順・値は一字一句このとおり。slugs は昇順）:

```json
{
  "id": "CBL",
  "name": ".asphodel/cantabile",
  "nameJp": "CBLシーズン",
  "format": "STANDARD",
  "announcedAt": "2026-11-16",
  "effectiveFrom": "2026-12-11",
  "effectiveTo": null,
  "sourceUrl": "https://www.gatcg.com/article/asphodel-cantabile-seasonal-banlist",
  "slugs": [
    "abnegation",
    "burst-asunder",
    "mend-flesh"
  ]
}
```

- 整形は既存と同じ **2スペースインデント・末尾改行1つ**（`JSON.stringify(j, null, 2) + "\n"` と同じ形）
- `_comment` は変えない

### 3-2. 生成物

```bash
export GA_SNAPSHOT_MAX_AGE_MIN=0     # ⚠️ export で。前置き代入は1コマンドにしか効かない（#140）
npm run build:cards
```

⚠️ **ビルドした日で出力が変わる**（シーズン禁止は「出力は決定的」への意図的な例外＝CLAUDE.md `build:cards` の節）。
本件は **2026-12-10 までにビルド・コミットする前提**で期待値を書いている。

- ⚠️ **ビルド日が 2026-12-11 以降になったら実装を止め、`設計確認待ち` に回す**（期限超過＝公開手順そのものを設計し直す必要がある）

`gen-tl-json` / `gen-card-meta-index` / `build-tournament-pages` は**回さない**（どれもこの JSON を焼き込まない。大会デッキのダイアログは実行時に読む）。

## 4. 設計担当の実測（2026-12-03・隔離ツリー）

`git archive HEAD`（`0238bfd7`）を `scratchpad` へ展開し、`tmp/api-cache/` を複製、`GA_SNAPSHOT_MAX_AGE_MIN=0`
（スナップショット `fetched_at 2026-11-26T23:47:03.519Z`・2,535枚）で測った。

| 手順 | 結果 |
|---|---|
| 変更前に `build-card-pages.mjs` | `カード2535ページ(和訳あり2535) / セット64ページ / … / sitemap.xml(3521URL)`・**差分0** |
| §3-1 の JSON に書き換えて再ビルド | **変更4ファイル**（下表） |
| `node scripts/validate.mjs` | **exit 0**（⚠️ この JSON を見る検査は無い＝緑は何も証明しない） |

| 変わるファイル | 差分 |
|---|---|
| `data/seasonal-banlist.json` | §3-1 のとおり（+16行 / −1行） |
| `cards/abnegation/index.html` | 空行1行 → 下のバナー1行 |
| `cards/burst-asunder/index.html` | 同上 |
| `cards/mend-flesh/index.html` | 同上 |

バナー（3ページとも同じ・`<span class="cp-badge cp-badge-yes">日本語訳あり</span>` の直後の行）:

```html
<p class="cp-banner cp-banner-season-announced">⏳ 2026-12-11からCBLシーズンのシーズン禁止カードになります（スタンダード）。恒久的な禁止とは別のリストです</p>
```

- PRD の3ページ（`cards/baleful-oblation/` ほか）は**変わらない**（12-10 までは `active` のまま）
- `cards/index.html`・セットページ・`sitemap.xml`・ルート `index.html` も**変わらない**

## 5. 検証項目

| # | 項目 | 期待値 |
|---|---|---|
| **V1** | JSON が壊れていない | `node -e 'JSON.parse(require("fs").readFileSync("data/seasonal-banlist.json","utf8"))'` が exit 0。`seasons.length === 2`、`seasons[0].id === "PRD"` かつ `effectiveTo === "2026-12-10"`、`seasons[1]` が §3-1 のブロックと `JSON.stringify` で一致。⚠️ 壊れると `setSeasonalBanlist()` が空リストに倒れ、**PRD 側も含め全面から黙って消える**（fail-open）ので必須 |
| **V2** | slug の実在 | `tmp/api-cache/cards-snapshot.json` に `abnegation` / `burst-asunder` / `mend-flesh` が**各1枚**（設計担当実測: 1/1/1）。⚠️ `validate` はこの JSON の slug を検査しない（綴りを誤ると黙って何も出ない） |
| **V3** | 生成物の差分 | `git -c core.quotepath=false status --short` で変更が**ちょうど4ファイル**（§4 の表）。3ページの差分は**それぞれ1行の置き換えだけ**で、バナー文言は §4 のとおり**一字一句一致**（`grep -c '⏳ 2026-12-11からCBLシーズンのシーズン禁止カードになります（スタンダード）。恒久的な禁止とは別のリストです' cards/<slug>/index.html` が各 **1**）。PRD 3ページは `git diff --quiet` |
| **V4** | 境界日（判定関数） | `scripts/lib/page-i18n.mjs` の `loadPageI18n(root)` で得た `CI` に `setSeasonalBanlist(<JSON>)` し、`seasonalBanState({slug}, <日付>)` の `state/season.id` を6枚×3日で表にする。期待値は下の **表A** |
| **V5** | トップのバッジ | `npm run dev`（3000）で「CBL の3枚」を英語名で検索（例: `Mend Flesh`）。**今日（〜12-10）の日付**でタイルに `⏳ 12/11〜禁止`。`GA_CARD_I18N.setTodayForTest("2026-12-11")` を**検索の前に**呼んで同じ検索をすると `⛔ シーズン禁止`。PRD の `Baleful Oblation` は今日 `⛔ シーズン禁止`、`2026-12-11` で**季節禁止バッジが出ない**（`.season-badge` が0個。⚠️ 公式APIの `legality` 由来の 🚫 は残ってよい＝§7） |
| **V6** | ダッシュボードの検知 | `scripts/dashboard/collect-health.mjs` と同じ式（`seasons.filter(s => s && s.effectiveTo == null).length`）で **1**（＝2件以上の警告が出ない） |
| **V7** | `npm run validate` | exit 0 |

**表A（V4 の期待値。設計担当が実測済み）**

| 日付 | abnegation | burst-asunder | mend-flesh | baleful-oblation | fabled-azurite-fatestone | spirit-blade-ascension |
|---|---|---|---|---|---|---|
| 2026-12-03 | announced/CBL | announced/CBL | announced/CBL | active/PRD | active/PRD | active/PRD |
| 2026-12-10 | announced/CBL | announced/CBL | announced/CBL | active/PRD | active/PRD | active/PRD |
| 2026-12-11 | **active/CBL** | **active/CBL** | **active/CBL** | **null** | **null** | **null** |

### 5-1. 破壊試験（V4 の識別力）

⭐ **壊し方の基準**: **完成版（§3-1 適用後）の JSON を複製し、1点だけ変えたもの**を V4 の手順に `setSeasonalBanlist()` で渡す
（作業ツリーのファイルは書き換えない＝`git checkout` での復旧は不要）。各ケースで**表A のどこが変わるか**:

| # | 1点だけ変える | 落ちる箇所（設計担当が実測済み） | 落ちない箇所 |
|---|---|---|---|
| B1 | PRD の `effectiveTo` を `null` に戻す | **12-11 の PRD 3枚が `null` → `active/PRD`** | 12-03・12-10 の全セル、12-11 の CBL 3枚 |
| B2 | CBL の `effectiveFrom` を `"2026-12-12"` に | **12-11 の CBL 3枚が `active/CBL` → `announced/CBL`** | 12-03・12-10 の全セル、12-11 の PRD 3枚 |
| B3 | PRD の `effectiveTo` を `"2026-12-11"` に（よくある1日ずれ） | **12-11 の PRD 3枚が `null` → `active/PRD`** | B1 と同じ |

- ⚠️ 12-03・12-10 の行は**どの破壊でも変わらない**（境界の手前なので識別力が無い）。**落ちるのは 12-11 の行だけ**が正
- ⭐ 壊した版でも**1回ずつ実際に測って**、上表の「落ちる箇所」が変わることを報告に書く（同じ値が出たらその項目は何も守っていない）

## 6. 期限・公開・事後確認

- ⚠️ **本番公開は遅くとも 2026-12-10 中**（12-11 0:00 JST 以降に未公開だと、ブラウザ面でも CBL 3枚の禁止が一切出ない）。
  ⭐ 入れた瞬間から予告（⏳）が出るので**早いほどよい**。公開（push）の可否は**ユーザー判断**
- 日付の判定場所:
  - トップ・詳細モーダル・デッキ構築・大会デッキのダイアログ＝**閲覧者のブラウザで JST の今日**→ JSON が出ていれば 12-11 0:00 JST に自動で切り替わる
  - 静的カードページ6枚＝**ビルドした日**→ 12-11 の日次 cron（03:37 JST）で追従。来なかった場合も**どちらの向きも危険ではない**（CBL は「⏳ 2026-12-11から…」と読める／PRD は ⛔ が残る＝安全側）
- **事後確認（設計担当・12-11 朝）**: `gh run list --workflow build-tournaments.yml --limit 3` で定時実行を確認し、
  `cards/abnegation/index.html` 等が `cp-banner-season-active` に変わったかを見る。来ていなければ手動起動（`gh workflow run build-tournaments.yml`）を**ユーザーに諮る**
- ⭐ **B&R の別告知**（発売前に公開予定・"complete legality update"・**中身は未公開**）が出たら設計担当が読み、
  **シーズン禁止の変更が含まれていれば本設計書を改版**する（恒久禁止の変更だけなら公式APIの `legality` に載る＝サイト側の作業なし）。
  ⚠️ 本 issue のクローズ前に告知の有無を確認する（承認コメントに結果を書く）

## 7. 判断が要る点（本 issue の外・ユーザー判断待ち）

1. **公式APIの `legality` にシーズン禁止が載っている件**（起票案「判断が要る点」3）
   - PRD の3枚は現在 `legality: {"STANDARD":{"limit":0}}` で、カードページに **🚫 使用禁止：スタンダード と ⛔ シーズン禁止が同時に出ている**（`cards/baleful-oblation/index.html` 実測）。
     12-11 に API が PRD 3枚を外し CBL 3枚を `limit:0` にする見込み（**推測**。12-11 以降に実測）
   - 二重表示をそのままにするか・片方に寄せるか、`CLAUDE.md` の「公式APIは季節禁止を持たない」を訂正するかは**別 issue**。起票するかをユーザーに諮る
   - ⚠️ 本 issue の V5 で 12-11 に PRD 3枚の 🚫 が残っていても**不合格にしない**（この件の範囲外）
