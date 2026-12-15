# ranhai613 VRChat Docs

[公開サイト](https://ranhai613.github.io/vrc-docs/)には Stocking Generator と Ranhai's NDMF Extensions のドキュメントを掲載しています。

## ローカルで確認する

Python 3.13 と [uv](https://docs.astral.sh/uv/) を使用します。リポジトリのルートから実行してください。

```sh
uv run --locked python scripts/build.py --serve
```

１つのコマンドで３サイトを公開時と同じ URL 構成でプレビューできます。Markdown、CSS、画像、MkDocs 設定の変更を保存すると、自動で再ビルドされ、ブラウザーが更新されます。終了するときは `Ctrl+C` を押してください。 [ローカルプレビュー](http://127.0.0.1:8000/vrc-docs/)

公開用のファイルを `site/vrc-docs/` に生成するには、`--serve` を外して実行します。

## 原稿を編集する

- `home/docs/` と `ndmf-extensions/docs/` は日本語が既定で、対応する英語ファイルには `.en.md` を付けます。
- `stocking-generator/docs/` は英語が既定で、日本語は `.ja.md`、簡体字中国語は `.zh-Hans.md` です。Stocking Generator の正本はこのリポジトリにあります。
- NDMF Extensions のリリースノートは `release-notes.md` と `release-notes.en.md` に新しい順で追記します。

GitHub Pages の公開元は **GitHub Actions** です。PR では厳格ビルドを検証し、`main` のビルド成果物を公開します。
