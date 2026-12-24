# main を守る GitHub 設定（本人が画面で行う手順）

Claude はリポジトリの設定を変えられないので、ここに手順を書く。設定の名前は GitHub の画面で変わることがある。見つからないときは GitHub の公式ドキュメント（Managing rulesets）で確かめる。

## まず知っておくこと（料金プラン）

- **無料プラン（GitHub Free）の個人アカウントでは、非公開リポジトリに main の保護（ルールセット・ブランチ保護）を掛けられない。** 公開リポジトリなら無料で掛けられる。非公開でも掛けたいときは GitHub Pro 以上が要る。
- twu-o/common は個人アカウントの非公開リポジトリ。いまのプランのままだと、下の「1. ルールセット」は設定できないか、設定しても効かない。
- 保護を掛けられない間の守り（いまの状態）:
  - Claude は main に push しない（common_dev の `.claude/settings.json` で拒否、Claude はブランチ → PR、マージは本人）。
  - CI（ael・secrets）は PR ごとに動く。**赤いままマージしない**ことを本人が守る。
  - 本人の PC からも main に直接 push しない。`common_ci/template/githooks/pre-push` を `.git/hooks/pre-push` にコピーすると、main への push を止める（Windows の Git Bash でも動く）。

## 1. ルールセット（main の保護）

公開リポジトリ、または Pro 以上のときに設定する。

1. リポジトリの **Settings → Rules → Rulesets → New ruleset → New branch ruleset** を開く。
2. **Ruleset name**: `main を守る`
3. **Enforcement status**: `Active`
4. **Bypass list**: 空のまま（本人も含めて例外を作らない）。
5. **Target branches**: `Add target → Include default branch`
6. **Rules** で次にチェックを入れる:
   - `Restrict deletions`（main を消せない）
   - `Require linear history`（マージの形をそろえる。squash / rebase だけになる）
   - `Require a pull request before merging`
     - `Required approvals`: **0**（1 人で使うため。自分の PR は自分で承認できない）
     - `Dismiss stale pull request approvals when new commits are pushed`: オン
     - `Require conversation resolution before merging`: オン
   - `Require status checks to pass`
     - `Require branches to be up to date before merging`: オン
     - `Add checks` で次を追加（一度 PR で CI が動いた後に候補に出る）:
       - `check`（ael）
       - `gitleaks`（secrets）
       - `contrast`（a11y。common_a11y を入れたとき）
       - `diff`（common-sync。twu-o/common だけ）
   - `Block force pushes`（強制 push を止める）
7. **Create** を押す。

## 2. 一般設定（無料でもできる）

**Settings → General → Pull Requests**

- `Allow merge commits`: オフ
- `Allow squash merging`: オン
- `Allow rebase merging`: オン（どちらか一方でもよい）
- `Automatically delete head branches`: オン（マージ後に作業ブランチを消す）

**Settings → Actions → General**

- `Workflow permissions`: `Read repository contents and packages permissions`（読むだけ）
- `Allow GitHub Actions to create and approve pull requests`: オフ

## 3. セキュリティ（無料でもできる）

**Settings → Advanced Security**（画面によっては **Code security**）

- `Dependency graph`: オン
- `Dependabot alerts`: オン
- `Dependabot security updates`: オン
- `Secret Protection` / `Push protection`: 公開リポジトリならオン。非公開では有料なので、CI の gitleaks で代わりに止める。

## 4. 確かめ方

- 次の PR の画面で、ael・secrets のチェックに `Required` の印が付き、CI が通るまでマージボタンが押せないことを見る。
