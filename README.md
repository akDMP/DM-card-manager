# DM Card Manager（React版）

デュエマの所持カード管理・デッキ管理アプリのReact / Vite版です。
データはブラウザの localStorage に保存されます（元のバニラJS版と同じキー名 `cards` / `decks` を使うので、ブラウザの開発者ツールで値をコピーすれば旧バージョンのデータをそのまま移行できます）。

## セットアップ

Node.js 18以上を推奨します。

```bash
npm install
npm run dev
```

表示されたURL（通常は http://localhost:5173 ）をブラウザで開いてください。

### ビルド（本番用に書き出す場合）

```bash
npm run build
npm run preview   # ビルド結果をローカルで確認
```

`dist/` フォルダができるので、そのまま静的ホスティング（GitHub Pages, Netlify, Vercel など）に置けます。

## 画面構成

- `/` カード一覧（登録・編集・検索・絞り込み・コスト並び替え）
- `/decks` デッキ一覧（作成・名前変更・削除）
- `/decks/:deckId` デッキ編集（カード追加・枚数調整・不足カード表示）

旧バージョンはページ遷移で別HTMLを読み込んでいましたが、React版は1ページ内でルーティング（React Router）して画面を切り替えています。

## カード画像について

カード登録フォームの「画像ID」に、公式カード検索（https://dm.takaratomy.co.jp/card/）でそのカードを開いたときのURLの `?id=` より後ろの文字列を入力すると、一覧とデッキ編集画面にカード画像が表示されます。

- 画像URLは `https://dm.takaratomy.co.jp/wp-content/card/cardimage/{画像ID}.jpg` という形式で組み立てています。
- 公式サイト側の都合（ホットリンク制限など）で将来表示できなくなる可能性があります。その場合はカード枠に「取得失敗」と表示されます。
- 画像IDは未入力でも問題なく動作します（「画像なし」と表示されます）。

## ディレクトリ構成

```
src/
  data/civilizations.js       文明の色・ラベル定義
  utils/cardImage.js          画像URLの組み立て
  utils/useLocalStorageState.js  localStorageと同期するuseState
  context/AppDataContext.jsx  カード・デッキの状態を全画面で共有
  components/                 共通UIパーツ（カードサムネ、コストジェム、進捗バーなど）
  pages/                      CardList / DeckList / DeckEdit の各画面
```

## 既知の制約

- データ保存は1台のブラウザのlocalStorage内のみです。他の端末・ブラウザとは同期されません。
- 複数人で同時に編集する用途には対応していません。
