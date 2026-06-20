// カードの「画像ID」から公式サイトの画像URLを組み立てる。
// 画像IDは公式カード検索 (https://dm.takaratomy.co.jp/card/) の
// カード詳細ページURLの "?id=" より後ろの文字列。
export function getCardImageUrl(imageId) {
  if (!imageId) return null;
  return `https://dm.takaratomy.co.jp/wp-content/card/cardimage/${imageId}.jpg`;
}
