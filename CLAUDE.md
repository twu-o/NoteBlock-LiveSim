# CLAUDE.md（入口）

ルールの正本は共通セット（GitHub の twu-o/common）の common\_\* にあり、ここには書き写さない。このリポジトリの `common_*` は common の写し（2026/12/24 時点、common の 3aa5217）で、食い違ったら common を正とする。AEL はまだ使っていない。

- 返事・画面の文言・文書・コミットは日本語で書く。
- 進め方と止まる条件は `common_dev/workflow.md`、名前の付け方は `common_dev/naming.md` に従う。見た目の値の正は Figma の変数で、どこを見るか・決めた理由は twu-o/common の `common_design/` にある（このプロジェクトにはコピーしない）。
- 画面を変えるときは `common_a11y/checklist.md` を見る。色を足す・変えるときは `a11y/contrast.json` に組を足し、`node tools/a11y/contrast.mjs a11y/contrast.json` で確かめる。
- 画面の文言と文書は `common_writing/` に従う。公開（リリース）は `common_release/` の流れで、本人が決める。
- 同じやり方で 2 回失敗したとき、仕様があいまいなときは、作業を止めて本人に聞く。

## このリポジトリだけのこと

- 画面は `index.html` 1 枚（HTML・CSS・JS をこの中に書く）。公開先は GitHub Pages（main の直下）。
- `index.html` にはコードのコメントを書かない（本人の決定）。
- 作業は main の最新からブランチを作り、PR を出す。マージは本人がする（Rebase and merge）。マージ済みのブランチにはコミットを足さない。
