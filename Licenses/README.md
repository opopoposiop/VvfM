# 利用条件・ライセンス原文

VvfMの公開文書向けMIT、アプリ独自バイナリの補足EULA、第三者部分の許諾は、[ライセンス適用範囲](../LICENSING.md)のとおり区別します。リポジトリの[MIT原文](../LICENSE)を保持し、第三者の許諾をEULAで制限しません。

## 補足EULA

補足EULAは **2.0（2026年10月31日確定）** です。[VMDViewer-EULA-ja.md](VMDViewer-EULA-ja.md)を日本語原本とし、[VMDViewer-EULA-en.md](VMDViewer-EULA-en.md)を英語参考訳として提供します。内容に相違がある場合は、第9条に従い日本語原本が優先します。ソース非公開・バイナリ公開を予定する版に採用するための契約文書です。独自バイナリに対するリバースエンジニアリング禁止と、適用法令・第三者ライセンス・既存MIT許諾等による例外を定めています。

既存版の条件を遡及変更しません。適用version/build、全文の提示・明示同意方法、配布物の表示は、採用するReleaseで確定します。

GitHubトップの「License」タブ表示用に、ルートへ [LICENSE-EULA-ja.md](../LICENSE-EULA-ja.md)／[LICENSE-EULA-en.md](../LICENSE-EULA-en.md) を置いています。正本・参考訳はこのディレクトリの上記2ファイルです。表示用コピーは案内注とリンク先の解決だけを調整し、条項・版・確定日を変えていません。原文の改訂時は表示用コピーも同期してください。既存の [MIT原文](../LICENSE) は変更していません。

## 保持する許諾原文

以下は開発側で保管する原文・取得記録のコピーです。ファイル名、文字コード、改行、ハッシュを保持しています。Bullet、MMDayo_MobFes、MikuDanceStudioの取得元とハッシュは[manifest.json](manifest.json)に記録しています。ONNX RuntimeとMCPヘルパーの原文は[v0.63.16](https://github.com/opopoposiop/VvfM/releases/tag/v0.63.16)のアプリ内の同名ファイルと照合しています。

| ファイル | 対象・内容 |
| --- | --- |
| [ONNXRuntime-MIT.txt](ONNXRuntime-MIT.txt) | AI中割りのヘルパーが使用するONNX Runtime 1.32.0のCインターフェイス。推論ライブラリ、学習済みモデルと基準骨格は別途用意します。 |
| [MikuDanceStudio/LICENSE](MikuDanceStudio/LICENSE) | PMXのボーン評価で参照したMikuDanceStudioのMIT原文。 |
| [Swift SDK](ViewerMCP/swift-sdk/LICENSE)・[SwiftLog](ViewerMCP/swift-log/LICENSE.txt)と[通知](ViewerMCP/swift-log/NOTICE.txt)・[Swift System](ViewerMCP/swift-system/LICENSE.txt)・[EventSource](ViewerMCP/eventsource/LICENSE.md) | 同梱MCPヘルパーで使用するライブラリの許諾原文と通知。 |
| [MMDayo_MobFes/LICENSE](MMDayo_MobFes/LICENSE) | MMDayo_MobFesのMIT。Copyright (c) 2026 opopoposiop, opoposio。 |
| [Bullet/Discregrid/LICENSE](Bullet/Discregrid/LICENSE) | Discregrid由来のBulletコードに関するMIT。 |
| [Bullet/ODE/LICENSE-BSD.TXT](Bullet/ODE/LICENSE-BSD.TXT) | Bullet内のDantzig LCPに関するODEのBSD原文。 |
| [Bullet/libccd/BSD-LICENSE](Bullet/libccd/BSD-LICENSE) | Bullet内のMPRに関するlibccdのBSD原文。 |
| [Bullet/GIMPACT/GIMPACT-LICENSE-BSD.TXT](Bullet/GIMPACT/GIMPACT-LICENSE-BSD.TXT) | GIMPACTのBSD原文。Windows-1252・CRLFを保持。 |
| [Bullet/Real-Time-Collision-Detection.txt](Bullet/Real-Time-Collision-Detection.txt) | Bulletの該当ソースに記載された許諾・出典表示の抜粋。書籍/CD全体の契約原文ではない。 |

これらの原文の掲載は、アプリ本体のソースコードや外部のPMX・エフェクト一式を公開すること、全ての二次参照元を監査済みとすることを意味しません。各配布版の第三者通知・条件は、[THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)と実際の配布物に同梱された原文を確認してください。
