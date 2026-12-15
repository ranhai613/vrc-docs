# ranhai613 VRChat Docs

[公開サイト](https://ranhai613.github.io/vrc-docs/)には Stocking Generator と Ranhai's NDMF Extensions のドキュメントを掲載しています。

## ローカルで確認する

Python 3.13 と [uv](https://docs.astral.sh/uv/) を使用します。リポジトリのルートから実行してください。

```sh
uv run --locked python scripts/build.py
uv run --locked python -m http.server 8000 --bind 127.0.0.1 --directory site
```

[ローカルプレビュー](http://127.0.0.1:8000/vrc-docs/)で、公開時と同じパス構成を確認できます。

## 原稿を編集する

- `home/docs/` と `ndmf-extensions/docs/` は日本語が既定で、対応する英語ファイルには `.en.md` を付けます。
- `stocking-generator/docs/` は英語が既定で、日本語は `.ja.md`、簡体字中国語は `.zh-Hans.md` です。Stocking Generator の正本はこのリポジトリにあります。
- NDMF Extensions のリリースノートは `release-notes.md` と `release-notes.en.md` に新しい順で追記します。

GitHub Pages の公開元は **GitHub Actions** です。PR では厳格ビルドを検証し、`main` のビルド成果物を公開します。
