# setsumeikai

## Netlify Drop 向け手順

1. 依存関係をインストール
   ```bash
   npm install
   ```
2. 静的ファイルを書き出し
   ```bash
   npm run build
   ```
3. 生成された `out/` フォルダを https://app.netlify.com/drop にドラッグ&ドロップ

`next.config.ts` で `output: "export"` を有効化しているため、`npm run build` 後に静的配信用の `out/` が生成されます。
