# NoteBlock-LiveSim

**音符ブロック演奏シミュレーター**  
https://twu-o.github.io/NoteBlock-LiveSim/

Minecraft の音符ブロック演奏のためのブラウザで動作する譜面エディタです  
パートごとの配置図でブロックの並べ方を組み替えて、そのまま演奏を再生して確かめられます  
再生中は今叩くブロックと次に叩くブロックが配置図の上で光るので、「この並べ方で本当に叩けるか」をワールドに置く前に練習できます  

> [!NOTE]
> これはβ版であり、正式版&ガイド表示用の連携MODを2027年夏ごろにリリースする予定です
  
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

## 使い方

1. 「編集」を押して編集モードにします
2. 下のチップで書き込むパートを選び、マス目をクリックして音を置きます
3. 配置図でブロックをクリックし、移したいマスをクリックして並べ方を整えます
4. 「保存」で編集を終え、▶ で再生して、光るブロックを目で追いながら叩きやすさを確かめます

## 共有するには

- 編集した人：ページ最下部のコード欄のコピーボタンを押下 または 「書き出す」を押下し、コピー/保存したコードを送信する
- コードを受け取ったら：ページ最下部のコード欄に貼り付けて「読み込む」を押下

## サンプル曲

「きらきら星」の共有コードです（4パート：メロディ・ベース・ドラム・ハイハット）
下のコードをコピーして、ページ下の入力欄に貼り付け、「読み込む」を押すと読み込めます
```
NBLS:TZI9bttAEEbvMm6n2PkhtdqrCCroSAYE2IYRC0EAQ0W0ReIiSJtUseE0KXKAALnNAjlHQM7OxA358PHj290hH-B4OF7voUD78LmdH-369-t3QLi8u4FCKSHsDu-gEMLNfrqHogjX-1somhHuprfHeyibB7idHfW51V-tfmznF0A4QEkIb6DAxT4NIhOc0IvfWv3Tzr-tRb3FV6urXX7Vemz1Z6tP1uLe2q2ngfRV60s7_5ivtbb6yboaxknGSzhtEd5D2WwSjpi2uKF-ZyRZQBwUaVhgcBj9UUaiBdYOlJCSEQUxZgNxUF81VLQKCiuFlkPLoWXXsvqrPASN8eoqKMeraydJXSLctyTiEFoJrYw-A1kF5ZhU8qWUgtiXUgnSvqgODmNfdP4ctHwGu-vsoWXmFmQPyKu0fDLysZKNtUPUOcxRZ6_bsMhGZJEkb4lvRbwuURev28nJztsjdYP6bhImZPvHGGU5nQWjB7kH829kCbFHGtHoUfaIQx1udjmHnV0voRfXS-jF9RJ6db3-37rrteu3p38
```

## 外部リソース

- フォント : [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP)（Google Fonts）、[YakuHanJP](https://yakuhanjp.qranoko.jp/)（jsDelivr）  
  ※ どちらも SIL Open Font License 1.1 で、実行時に読み込むだけでこのリポジトリには含まれていません
- 音はすべて Web Audio API でその場で合成しており、録音素材は使っていません

## ライセンス

[MIT License](LICENSE)：改変・二次配布・商用利用については [LICENSE](LICENSE) のクレジット表記を条件に許可します
