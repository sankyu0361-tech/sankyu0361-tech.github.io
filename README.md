# 第三一休丸 ホームページ — 公開と更新のガイド

GitHub Pages（無料）で公開し、Pages CMS（無料）でスマホから釣果・お知らせ・料金・商品を更新できるサイトです。
公開アドレス：**https://sankyu0361-tech.github.io**

---

## 1. GitHubで公開する（最初の1回）

1. GitHub に `sankyu0361-tech` でログイン（2段階認証をオンにしておく）
2. 右上「＋」→ **New repository** → 名前を **`sankyu0361-tech.github.io`**、**Public** で作成
3. 「uploading an existing file」を押し、このフォルダの中身をすべてドラッグ＆ドロップ → **Commit changes**
   - `.pages.yml` `.gitignore`（先頭が「.」のファイル）も上がっているか確認
   - 一度に上がらないときは、何回かに分けてもOK（フォルダごとドラッグできます）
4. **Settings → Pages** → Source: `Deploy from a branch` / Branch: `main`・`/(root)` → Save
5. 同じ画面で **Enforce HTTPS** にチェック
6. 数分後に https://sankyu0361-tech.github.io で公開されます

## 2. 設定を変えたいとき

GitHub上で `_config.yml` を開き、鉛筆マークから編集します。電話番号・住所・LINE・Instagram・登録番号・カレンダー・fishbank・フォームの送信先は、すべてここにまとまっています。

## 3. 予約・注文フォームを使えるようにする（Formspree）

1. https://formspree.io に登録（通知を受け取るメールアドレスで）
2. **New Form** を2つ作成：「釣り予約」「鮮魚注文」
3. それぞれのURL（`https://formspree.io/f/xxxxxxx`）を `_config.yml` の `forms.reserve` と `forms.order` に貼る
4. 各フォームの **Settings** で **Restrict to Domain** に `sankyu0361-tech.github.io` を入れ、スパム対策をオン

## 4. 出船予定（Googleカレンダー）と予約（fishbank）

- `_config.yml` の `google_calendar_id` に `sankyu0361@gmail.com` が設定済みです
- **Googleカレンダーを一般公開にしないと表示されません**：パソコンで Googleカレンダー →「マイカレンダー」の自分の名前の「︙」→「設定と共有」→「一般公開して誰でも利用できるようにする」にチェック →「予定の表示（すべての予定の詳細）」
- このカレンダーに入れた予定はすべてホームページに出ます。出船予定以外は入れないでください
- 予定のタイトル：「△ 予約乗合 残り3名」「✖︎ 仕立て」「❌ 休み」。何も入れない日は「漁業出漁中（鮮魚の直販可能）」として案内されます
- fishbankで予約が入ったら、Googleカレンダーも合わせて直してください
- fishbankのページは `fishbank_url` に設定済み（埋め込みはできないため、ボタンで開きます）

## 5. スマホから更新する（Pages CMS）

1. スマホで https://app.pagescms.org を開き、**GitHubでログイン**（sankyu0361-tech）
2. リポジトリ `sankyu0361-tech.github.io` を選ぶ
3. メニュー
   - **釣果・お知らせ** … カテゴリ「釣果」は釣果ページ、それ以外はお知らせページに載ります
   - **釣りプラン・料金** / **鮮魚・商品** / **よくある質問** / **採用情報** / **地域団体・宿・お食事処のご紹介**
4. 保存すると1〜2分でサイトに反映されます

> **写真の位置情報に注意**：スマホで撮った写真には撮影場所が入っていることがあります。
> iPhone：設定 → プライバシー → 位置情報サービス → カメラ →「なし」／Android：カメラの設定 →「位置情報タグ」をオフ

## 6. 検索で見つけてもらうために

- **Google Search Console**（https://search.google.com/search-console）にサイトを登録し、`sitemap.xml` を送信
- **Googleビジネスプロフィール**に「第三一休丸」を登録し、ホームページのURLを入れる
- 釣果・お知らせを定期的に更新する

セキュリティ対策の詳細は `SECURITY.md` を見てください。
