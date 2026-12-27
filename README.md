# NoteBlock-LiveSim

音符ブロック演奏シミュレーター

**演奏用の音符ブロックの配置をブラウザ上で簡単にシミュレーション<br>
演奏中のガイド表示機能や共有機能も<br>
Minecraftの音符ブロック演奏に**

Minecraft の音符ブロックを何人かで合奏するための譜面エディタです。
パートごとの配置図でブロックの並べ方を組み替えて、そのまま演奏を再生して確かめられます。
再生中は今叩くブロックと次に叩くブロックが配置図の上で光るので、「この並べ方で本当に叩けるか」をワールドに置く前に練習できます。

ブラウザで開くだけで動きます。インストールは要りません。

![配置図で今と次に叩くブロックが光っている画面](og.png)

## できること

- **配置図を組み替える**：パートごとに 9×9 のマスで、どこにどのブロックを置くかを決められます。最初は自分の立ち位置の前にまとまって並び、編集中はブロックをクリックして場所を入れ替えられます。
- **そのまま再生して確かめる**：組み替えた配置のまま、ブラウザで演奏を鳴らせます。カウント（前打ち）とループにも対応しています。
- **ガイド**：再生中、今叩くブロックと次に叩くブロックを配置図の上で光らせます。「なし／今の音／今と次の音」から選べます。
- **レイアウト**：配置図を大きく表示して、演奏中の手元の確認に使えます。
- **譜面を書く**：ピアノロール風のマス目をクリックして音を置きます。叩く順をテキストで直接書き換えることもできます。行の頭の小節番号（「1:」など）は書かなくてもよく、新しい行と「|」のあとは次の小節から始まります（足りない所は休みになります）。曲の長さより後ろに書くと、そこまで曲が伸びます（いちばん長くて 1024 マス）。
- **パート**：最大 8 パート。楽器（下に置くブロック）、色、名前、ミュートをパートごとに設定できます。
- **ブロックの一覧**：パートで使う音ごとに、音符ブロックをその高さにするための右クリックの回数（「6回」など）を並べます。
- **共有コード**：譜面と配置をまとめて 1 行のコードにして、Discord などに貼って仲間に配れます。
- ライト／ダークテーマ、スマートフォン表示に対応しています。

## 公開ページ

https://twu-o.github.io/NoteBlock-LiveSim/

## 使い方

1. 「編集する」を押して編集モードにします。
2. 下のチップで書き込むパートを選び、マス目をクリックして音を置きます。
3. 配置図でブロックをクリックし、移したいマスをクリックして並べ方を整えます。
4. 「保存する」で編集を終え、▶ で再生して、光るブロックを目で追いながら叩きやすさを確かめます。
5. 「書き出す」で共有コードをテキストファイルに保存するか、コード欄の「コピーする」でコピーして仲間に送ります。受け取った人はコードを貼り付けて「読み込む」で読み込めます。

編集内容はブラウザー（localStorage）に自動で保存されます。

## サンプル曲

「きらきら星」の共有コードです（4パート：メロディ・ベース・ドラム・ハイハット）。
下のコードをコピーして、ページ下の入力欄に貼り付け、「読み込む」を押すと読み込めます。

```
NBLS:TZI9bttAEEbvMm6n2PkhtdqrCCroSAYE2IYRC0EAQ0W0ReIiSJtUseE0KXKAALnNAjlHQM7OxA358PHj290hH-B4OF7voUD78LmdH-369-t3QLi8u4FCKSHsDu-gEMLNfrqHogjX-1somhHuprfHeyibB7idHfW51V-tfmznF0A4QEkIb6DAxT4NIhOc0IvfWv3Tzr-tRb3FV6urXX7Vemz1Z6tP1uLe2q2ngfRV60s7_5ivtbb6yboaxknGSzhtEd5D2WwSjpi2uKF-ZyRZQBwUaVhgcBj9UUaiBdYOlJCSEQUxZgNxUF81VLQKCiuFlkPLoWXXsvqrPASN8eoqKMeraydJXSLctyTiEFoJrYw-A1kF5ZhU8qWUgtiXUgnSvqgODmNfdP4ctHwGu-vsoWXmFmQPyKu0fDLysZKNtUPUOcxRZ6_bsMhGZJEkb4lvRbwuURev28nJztsjdYP6bhImZPvHGGU5nQWjB7kH829kCbFHGtHoUfaIQx1udjmHnV0voRfXS-jF9RJ6db3-37rrteu3p38
```

## 開発

画面は `index.html` 1 枚です。進め方・言葉・アクセシビリティの決まりは、共通セット（twu-o/common）の写しの `common_*` にあります。作業の入口は [CLAUDE.md](CLAUDE.md) です。

| ファイル                                   | 役割                                                           |
| ------------------------------------------ | -------------------------------------------------------------- |
| `index.html`                               | 画面のすべて（HTML・CSS・JS）。GitHub Pages でそのまま公開する |
| `CHANGELOG.md`                             | 公開した版ごとの変更の記録                                     |
| `a11y/contrast.json`・`tools/a11y/`        | 色のコントラストを調べる組と道具（CI でも動く）                |
| `common_*/`                                | 共通セットの写し（進め方・CI・アクセシビリティ・言葉・公開）   |

色を変えたら、次のコマンドでコントラストを確かめます。

```sh
node tools/a11y/contrast.mjs a11y/contrast.json
```

## 外部リソース

- フォント：[Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP)（Google Fonts）、[YakuHanJP](https://yakuhanjp.qranoko.jp/)（jsDelivr）。どちらも SIL Open Font License 1.1 で、実行時に読み込むだけでこのリポジトリには含まれていません。
- 音はすべて Web Audio API でその場で合成しており、録音素材は使っていません。

## ライセンス

[MIT License](LICENSE)

使う、改造する、再配布する、商用で使うこと、すべて自由です。
コピーや改造版を配るときは、[LICENSE](LICENSE) の著作権表示を残してください。

---

Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
