# VvfM のリリース手順

**資料を更新 → `main` に push → SHA を照合 → 同じコミットにタグを付けて push → 既存タグで Release を公開**

タグを先に作ると、その後に `main` の資料を直してもタグからは旧版の資料が開きます。**配布資料を確定した `opopoposiop/VvfM` のコミット**をタグの作成先に指定します。その完全な SHA を `DOCS_SHA` として控え、アプリをビルドした開発側の SHA と区別します。

## 1. 版と作業先を確認する

配布する `VMD.Viewer.app.zip` を展開し、`VMD Viewer.app/Contents/Info.plist` で `CFBundleShortVersionString` と `CFBundleVersion` を確認します。前者に `v` を付けた値が `TAG`、後者が `BUILD` です。アップロードする ZIP のバイト数と SHA-256 も控えます。

コマンドは VvfM のルートで、同じターミナル（zsh または Bash）を使って順番に実行します。最初の2行を実際の値に置き換え、**各段階でエラーや不一致があればそこで止めます**。

```sh
TAG='vX.Y.Z'
BUILD='NNN'
git remote get-url origin
git remote get-url --push --all origin
git status --short --branch
git fetch --no-tags origin main
git tag --list "$TAG"
git ls-remote --refs origin "refs/tags/$TAG"
```

取得先と送信先がともに `opopoposiop/VvfM` で、最後の2コマンドが両方とも成功し、出力が空であることを確認します。[Releases](https://github.com/opopoposiop/VvfM/releases) で同じ版の下書きや公開済み Release も確認します。タグや Release があれば新規作成を止め、[途中で止まったとき](#途中で止まったとき)を参照してください。

未コミットの変更がなければ、最新の `origin/main` から専用ブランチを作ります。別の作業が残っている場合は、その作業を保持して別の作業ツリーを使います。

```sh
git switch --no-track -c "release-docs/$TAG" origin/main
```

## 2. 配布資料をそろえる

| 確認先 | 確認内容 |
| --- | --- |
| [README](README.md)・[一般マニュアル](GUIDE.md)・[FAQ](FAQ.md) | 対象版、ビルド番号、動作環境、Release と ZIP のリンク |
| [VMD編集ガイド](VMD_EDITING.md)・[技術ガイド](VvfM_Technical_Note.md) | 新機能の条件と制限、保存形式、旧版との互換性、実際に検証したビルド |
| [スペックシート原稿](docs/spec-sheet/VMDViewer_SpecSheet_ja.md)・[PDF](docs/spec-sheet/VMDViewer_SpecSheet_ja.pdf) | 原稿から PDF を作り直し、表紙・本文・各ページの版表示と埋め込みリンクを確認 |
| [更新履歴](CHANGELOG.md) | Release 本文案を先頭に掲載。日付は公開予定日（日本時間）。過去の項目や旧版の比較記録は保持 |
| [トップ](docs/index.html)・[導入](docs/getting-started.html)・関連ガイド・[サイトマップ](docs/sitemap.xml) | トップの2か所と導入の1か所のダウンロード先、PDF・各ガイドのリンク、更新日 |

ZIP のリンクは `https://github.com/opopoposiop/VvfM/releases/download/<TAG>/VMD.Viewer.app.zip` の `<TAG>` を今回の版に置き換えます。依存関係に変更があれば [第三者通知](THIRD_PARTY_NOTICES.md) と [ライセンス原文](Licenses/README.md) も照合します。

`main` と GitHub Pages は Release より先に更新されることがあります。公開前に「公開済み」「公開 ZIP と照合済み」と書かず、必要に応じて公開までの入手先として [Releases 一覧](https://github.com/opopoposiop/VvfM/releases) を案内します。

## 3. 資料だけをコミットして main に push する

次のファイル一覧は例です。今回変更した資料に合わせて増減し、ステージした差分に別作業、アプリ本体、非公開の情報が含まれないことを確認します。

```sh
git add -- README.md GUIDE.md FAQ.md VMD_EDITING.md VvfM_Technical_Note.md CHANGELOG.md \
  docs/spec-sheet/VMDViewer_SpecSheet_ja.md docs/spec-sheet/VMDViewer_SpecSheet_ja.pdf \
  docs/index.html docs/getting-started.html docs/vmd-editing.html docs/toonshader-hq.html \
  docs/video-export.html docs/mcp-guide.html docs/fxdayo/README.md docs/sitemap.xml
git diff --cached --name-status
git diff --cached --check
git diff --cached
```

差分に問題がなければコミットし、送信予定の履歴と変更範囲を確認します。

```sh
unset DOCS_SHA
git commit -m "VvfM ${TAG}（build ${BUILD}）の配布資料を更新" &&
  DOCS_SHA=$(git rev-parse --verify 'HEAD^{commit}') &&
  git log --format='%H %s' "origin/main..$DOCS_SHA" &&
  git diff --stat "origin/main..$DOCS_SHA"
```

送信対象が資料更新の1コミットだけであることを確認し、表示された SHA を控えます。次の例では、コミット内の README に対象版とビルド番号、スペックシートに該当版の ZIP リンクが見つかった場合だけ、`main` に push します。

```sh
git grep -F -m 1 -- "${TAG:?}（build${BUILD:?}）" "${DOCS_SHA:?}" -- README.md &&
  git grep -F -m 1 -- "/releases/download/$TAG/VMD.Viewer.app.zip" "$DOCS_SHA" -- docs/spec-sheet/VMDViewer_SpecSheet_ja.md &&
  git push --no-follow-tags origin "${DOCS_SHA:?}:refs/heads/main" &&
  git ls-remote --exit-code origin refs/heads/main
```

**最後の `git ls-remote` が返す `refs/heads/main` 行の SHA が、控えた `DOCS_SHA` と完全に一致するまでタグを作りません。** GitHub でもそのコミットの README、スペックシート、更新履歴を開き、今回の版と ZIP のリンクを確認します。

## 4. 確認した SHA にタグを付ける

タグの作成直前に `main` の SHA と同名タグの有無を再確認します。取得失敗、SHA の不一致、作成済みタグを検出すると止まります。作業を再開するときも、手順3で控えた SHA を使います。

```sh
(
  set -eu
  printf '%s\n' "$TAG" | grep -Eq '^v[0-9]+\.[0-9]+\.[0-9]+$'
  remote_main=$(git ls-remote --exit-code origin refs/heads/main)
  test "${remote_main%%[[:space:]]*}" = "${DOCS_SHA:?}" || {
    echo 'main と資料の SHA が異なります。タグの作成を中止します。' >&2
    exit 1
  }
  remote_tag=$(git ls-remote --refs origin "refs/tags/$TAG")
  test -z "$remote_tag" || {
    echo '同名タグが GitHub にあります。参照先を確認してください。' >&2
    exit 1
  }
  git tag "$TAG" "$DOCS_SHA"
  git push --no-follow-tags origin "refs/tags/${TAG}:refs/tags/${TAG}"
)
```

GitHub からタグを取り直し、注釈付きタグの場合も参照先のコミットまでたどります。**「タグと資料が一致」と表示された場合だけ** Release 作成に進みます。

```sh
git fetch --no-tags origin "refs/tags/${TAG:?}" &&
  TAG_SHA=$(git rev-parse --verify 'FETCH_HEAD^{commit}') &&
  printf '資料 %s\nタグ %s\n' "${DOCS_SHA:?}" "$TAG_SHA" &&
  test "$TAG_SHA" = "$DOCS_SHA" &&
  printf 'タグと資料が一致\n'
```

## 5. 既存タグで公開し、ダウンロードを確認する

1. `https://github.com/opopoposiop/VvfM/tree/<TAG>` の `<TAG>` を今回の版に置き換えて開きます。タグの README とスペックシートに今回の版が表示され、ZIP のリンク先にも同じタグ名が入っていることを確認します。
2. GitHub の [Releases](https://github.com/opopoposiop/VvfM/releases) で新規 Release の編集画面を開き、「タグの選択」で**手順4の既存タグ**を選びます。画面上で新しいタグを作成しません。GitHub CLI を使う場合は `gh release create` に `--verify-tag` を付けます。この指定で確認できるのはタグの存在までです。
3. タイトルと本文を `CHANGELOG.md` の対象項目に合わせ、手順1の `VMD.Viewer.app.zip` を添付します。正式版ではプレリリースの指定を外し、公開します。

公開後は以下を確認し、タグ名、ビルド番号、`DOCS_SHA`、`TAG_SHA`、Release の URL と公開日時、ZIP のバイト数と SHA-256 を記録します。

- [ ] **タグ**　Release のタグから README、一般マニュアル、VMD編集ガイド、技術ガイド、スペックシートの Markdown と PDF、更新履歴を開き、対象版とビルド、ZIP リンクを確認した。
- [ ] **配布 ZIP**　Assets の `VMD.Viewer.app.zip` を再取得し、バイト数、SHA-256、展開後の版とビルドが手順1の記録と一致した。
- [ ] **更新履歴**　Release の公開日（日本時間）、本文、リンクが `CHANGELOG.md` と一致した。日付が変わった場合は `main` の記載を修正した。
- [ ] **Pages**　[Actions](https://github.com/opopoposiop/VvfM/actions) で資料更新のデプロイ成功を確認し、[トップ](https://opopoposiop.github.io/VvfM/) と[導入ページ](https://opopoposiop.github.io/VvfM/getting-started.html)の合計3か所が同じ ZIP を指し、[公開 PDF](https://opopoposiop.github.io/VvfM/spec-sheet/VMDViewer_SpecSheet_ja.pdf) が資料コミットの PDF と一致した。

## 途中で止まったとき

- **main への push が拒否された、またはタグ作成前に main が進んだ**　差分を確認し、必要なら最新の `origin/main` に資料を反映し直し、手順3の照合をやり直します。先端の SHA を無条件に採用しません。
- **タグや下書きが既にある**　新規作成を繰り返さず、作業記録と手順4の照合結果を確認します。タグがローカルだけにある場合は `git rev-parse --verify "refs/tags/${TAG}^{commit}"` で参照先を調べます。資料の SHA と一致すれば未完了の手順だけを再開し、違えば公開を止めます。強制 push、タグの削除・付け替えは行いません。
- **公開後に旧資料への誘導が判明した**　既存タグと配布 ZIP を保持します。正しい資料を `main` に push してから、Release 本文に注意書きと `https://github.com/opopoposiop/VvfM/blob/<資料の完全なSHA>/<ファイルのパス>` 形式の固定リンクを追記し、`CHANGELOG.md` も同期します。[v0.63.16 の案内例](https://github.com/opopoposiop/VvfM/releases/tag/v0.63.16)

公開後に `main` が進んでも、タグと照合する基準は公開時に記録した `DOCS_SHA` です。

参考　[Git の push](https://git-scm.com/docs/git-push)・[リモート参照の確認](https://git-scm.com/docs/git-ls-remote)・[GitHub でのリリース管理](https://docs.github.com/ja/repositories/releasing-projects-on-github/managing-releases-in-a-repository)・[GitHub CLI のリリース作成](https://cli.github.com/manual/gh_release_create)
