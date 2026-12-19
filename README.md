![MacでMMD — VMD Viewer for Mac](images/vvfm-eyecatch.jpg)

# MacでMMD動画制作｜VMD Viewer for Mac（VvfM）

**Mac版アプリ v0.59.52（build765）を公開しました。** [ダウンロードとリリース詳細](https://github.com/opopoposiop/VvfM/releases/tag/v0.59.52)｜[導入・初回起動](GUIDE.md#導入と起動)｜[スペックシート](docs/spec-sheet/VMDViewer_SpecSheet_ja.md)

[EULA 日本語原本](Licenses/VMDViewer-EULA-ja.md)｜[English](Licenses/VMDViewer-EULA-en.md)

**VvfMはApple Siliconネイティブで動作するMac向けMMD動画制作アプリです。** PMXモデルとVMDモーションを読み込み、再生・編集して音声付きの動画を書き出せます。ボーン・表情・カメラの調整から、見た目の仕上げ、作業の保存まで行えます。

**対応環境：macOS 14以降・M2以降のMac。Intel Macは対象外です。** Windows版MikuMikuDanceとは別のアプリであり、画像・物理・エフェクトの完全一致は保証していません。

[MacでMMDを始める・紹介ページ](https://opopoposiop.github.io/VvfM/)｜[はじめての導入手順](GUIDE.md#導入と起動)｜[よくある質問](FAQ.md)

　[作例/紹介動画](https://www.nicovideo.jp/watch/sm47023510)

このリポジトリには、配布案内・操作説明・スペックシートを掲載します。アプリ本体のソースコードは非公開とし、配布状況は[Releases](https://github.com/opopoposiop/VvfM/releases)で案内しています。

**詳しい操作は [一般ユーザーマニュアル（GUIDE.md）](GUIDE.md) を参照してください。**

表情やポーズを直す手順は、[VMD編集ツールの使い方（VMD_EDITING.md）](VMD_EDITING.md) にまとめています。[Web版でまばたきの作り方を試す](https://opopoposiop.github.io/VvfM/vmd-editing.html#blink)

![VvfM v0.58.4／build569のメイン画面](images/v0.58.4-build569/01-overview.png)

## v0.59.52の更新内容

- **日本語と英語の切り替え**　「設定 → 一般 → 表示言語」で選べます。ボーン名やモーフ名は作者の表記を保ちます。[表示言語を切り替える](GUIDE.md#表示言語を切り替える)
- **動きの一部を補正**　ボーンやモーフの「中央を強く」で、動きの両端を保ちながら、途中のポーズや表情を調整できます。[選択したキーをまとめて補正する](GUIDE.md#選択したキーをまとめて補正する)
- **ToonShader HQの局所光**　点光源やスポットライトでセル調の境界を作れます。顔には薄く、衣装には濃く網点を入れるなど、材質ごとに調整できます。[セルと網点の設定](GUIDE.md#局所光にセルと網点を使う)
- **読み込みと再生**　大きなPMX・VMDの読み込みを軽くし、同じM4Aを含む作品では波形を再利用します。再生開始直後の待ち時間と、モーフを動かしてから表情が変わるまでの時間も短縮しました。[再生・物理演算の変更と測定条件](VvfM_Technical_Note.md#v05952の再生と編集の応答)
- **保存と動画出力**　モデルの並べ替えやVMDの割り当ても保存確認に反映します。動画の書き出し中に終了するときは、完了を待つか中止するかを選べます。[旧版との互換性](GUIDE.md#作業を保存する)・[書き出し中の操作](GUIDE.md#物理演算と出力完了の確認)

[版ごとの更新履歴](CHANGELOG.md)

## 主な機能

- 複数のPMXモデルとVMDモーションの読み込み・再生、編集を引き継ぐPMXの入れ替え
- ボーン・モーフ・カメラのタイムライン編集、補間曲線、指ポーズ、重み付きモーションレイヤー
- 独立したカメラ1／2、停止中の自由視点、左右反転・まばたき・目線キーの生成
- WAV／M4A音声の再生・波形表示、背景・スクリーンへの動画投影
- Metal／ToonShader LE／ToonShader HQ、DoFの設定キー・画面からの合焦、対応範囲内の`.fxdayo`
- 背景色・環境光・平行光源のキーフレーム編集
- 素材と設定をまとめた `.vmdviewer` 保存、VMD保存、H.264／HEVC／ProRes動画出力

## 動作環境と入手

macOS 14以降のMetal対応Mac(M2以降)が必要です。Intel CPU搭載のMacでは動作しません。

[v0.59.52のリリース](https://github.com/opopoposiop/VvfM/releases/tag/v0.59.52)の Assets から [`VMD.Viewer.app.zip`](https://github.com/opopoposiop/VvfM/releases/download/v0.59.52/VMD.Viewer.app.zip) をダウンロードできます。起動方法は[導入・初回起動](GUIDE.md#導入と起動)を参照してください。

モデル・モーション・音源は、利用許諾を確認したものを別途用意します。

## ライセンスと公開方針

公開文書とアプリのバイナリでは、ライセンスの適用対象を分けています。詳細は [ライセンス適用範囲（LICENSING.md）](LICENSING.md) を参照してください。

- **公開文書・MIT対象として提供するサンプル等**：[MIT License](LICENSE)を維持します。
- **今後EULAを明示して公開するアプリ独自バイナリ**：[補足EULA](Licenses/VMDViewer-EULA-ja.md)を適用し、逆コンパイル・逆アセンブル等のリバースエンジニアリングを禁止する条項を定めています。適用法令、第三者ライセンス、既に付与されたMIT等の許諾による例外を保持します。
- **第三者のライブラリ・SDK・エフェクト・素材**：各権利者の条件と通知を維持します。[第三者通知](THIRD_PARTY_NOTICES.md)と[ライセンス原文一覧](Licenses/README.md)を確認してください。

補足EULAは **2.0（2026年10月31日確定）** です。[日本語版](Licenses/VMDViewer-EULA-ja.md)を原本とし、[英語版](Licenses/VMDViewer-EULA-en.md)は参考訳です。内容に相違がある場合は、第9条に従い日本語原本が優先します。対象のversion/build、全文の提示・同意方法、配布物の条件は採用するReleaseで明示します。この案内と文書の追加によって、既存版のMIT許諾や保存済みbuild495のアプリ・ZIPの条件が変わることはありません。

## 使い始める

1. PMXと付属テクスチャのフォルダ構成を保ち、**⇧⌘O** でPMXを読み込みます。
2. 対象モデルを選び、0フレームへ戻って **⌥⌘O** でVMDを読み込みます。
3. **Space** で再生し、必要に応じて音声・カメラを追加します。
4. **⌘S** で作業を保存します。動画出力は **⇧⌘E** から、短い区間で試せます。

編集や物理演算、エフェクト、動画出力の設定は [GUIDE.md](GUIDE.md) にまとめています。

## 利用時の注意

MikuMikuDanceとの画像・物理・エフェクトの完全一致は保証していません。負荷は素材と設定によって変わるため、短い試行と別名保存で確認してください。素材入りのプロジェクトを共有する場合は、各素材の再配布条件とクレジットを確認してください。

## ドキュメント・問い合わせ

- [一般ユーザーマニュアル](GUIDE.md)：操作手順、ショートカット、対応範囲,確認事項
- [VMD編集ガイド](https://opopoposiop.github.io/VvfM/vmd-editing.html) ／ [Markdown版](VMD_EDITING.md)　キーフレーム、ボーン、表情、カメラの編集とVMDの保存
- [FAQ](FAQ.md):困ったときに確認
- [更新履歴](CHANGELOG.md):アプリリリースバージョンの更新履歴
- [技術ガイド](VvfM_Technical_Note.md)：編集・描画・保存の仕組み、形式互換、性能の検証範囲
- スペックシート：[Markdown版（v0.59.52）](docs/spec-sheet/VMDViewer_SpecSheet_ja.md)／[PDF版（v0.59.52）](docs/spec-sheet/VMDViewer_SpecSheet_ja.pdf)
- [.fxdayo資料の案内](docs/fxdayo/README.md)：開発者向け解説、教材、対応条件と現行版との差分
- [ライセンス適用範囲](LICENSING.md)／[MIT原文](LICENSE)／[EULA日本語原本](Licenses/VMDViewer-EULA-ja.md)・[英訳](Licenses/VMDViewer-EULA-en.md)／[第三者通知](THIRD_PARTY_NOTICES.md)
- [Issues](https://github.com/opopoposiop/VvfM/issues)：不具合報告。アプリの版、Macの環境、操作手順、エラーを添えてください

## 謝辞

VMD Viewer for Macの開発にあたり技術的参考にさせていただきました お礼申し上げます

- [MikuMikuDance](https://sites.google.com/view/vpvp/?pli=1&authuser=0) 樋口M 様
- [MikuMikuDayo](https://github.com/pennennennennennenem/MikuMikuDayo) サンドマン 様
- [MikuMikuMoving](https://sites.google.com/site/mikumikumoving/) Mogg 様
- [PMXEditor](https://www.nicovideo.jp/watch/sm14024773) 極北P 様
- [AutoLuminous](https://www.nicovideo.jp/watch/sm19843111) そぼろ 様
- [msToonCoordinator](https://www.nicovideo.jp/watch/sm39850446) ましまし 様
- [ikHolographic](https://seiga.nicovideo.jp/seiga/im8315687) ikeno 様
- [LiteDOF HC](https://seiga.nicovideo.jp/seiga/im10818176) akeru 様
- [浅草みどり](https://www.nicovideo.jp/watch/sm36384153) / [水崎ツバメ](https://www.nicovideo.jp/watch/sm36519353) くれよん 様
