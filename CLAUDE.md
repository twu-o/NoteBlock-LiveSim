# CLAUDE.md（入口）

ルールの正本は [twu-o/kit](https://github.com/twu-o/kit)（画面・文言・アクセシビリティ）と [twu-o/.github](https://github.com/twu-o/.github)（進め方・名前・公開）にあり、ここにはコピーしない。AEL はまだ使っていない。

- 返事・画面の文言・文書・コミットは日本語で書く。
- 進め方は .github の `CONTRIBUTING.md`、名前の付け方は .github の `docs/naming.md` に従う。見た目の値の正は Figma の変数で、見た目のルールは kit の `docs/` にある。
- 画面を変えるときは kit の `a11y/checklist.md` を見る。色を足す・変えるときは `a11y/contrast.json` に組を足す。CI の a11y が kit の `color/contrast.mjs` で検査する。ローカルでは kit を clone して `node <kit>/color/contrast.mjs a11y/contrast.json` で確かめる。
- 画面の文言は kit の `writing/`、文書は .github の `docs/documents.md` に従う。公開（リリース）は .github の `docs/release.md` の流れで行い、タグはリポジトリの管理者が付ける。
- 同じやり方で 2 回失敗したとき、仕様があいまいなときは、作業を止めて本人に聞く。

## このリポジトリだけのこと

- 画面は `index.html` 1 枚（HTML・CSS・JS をこの中に書く）。公開先は GitHub Pages（main の直下）。
- `index.html` にはコードのコメントを書かない（本人の決定）。
- 作業は main の最新からブランチを作り、PR を出す。マージは本人がする（Rebase and merge）。マージ済みのブランチにはコミットを足さない。
