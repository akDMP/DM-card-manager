// デュエマの文明データ。
// color はその文明のテーマカラー（コストジェムやタグに使用）。
export const CIVILIZATIONS = [
  { key: "火", romaji: "FIRE", color: "#e0563c" },
  { key: "水", romaji: "WATER", color: "#3a8fd0" },
  { key: "自然", romaji: "NATURE", color: "#5da33d" },
  { key: "光", romaji: "LIGHT", color: "#dcb53f" },
  { key: "闇", romaji: "DARKNESS", color: "#8a5fc0" },
  { key: "無色", romaji: "COLORLESS", color: "#8d96a3" },
  { key: "多色", romaji: "MULTI", color: "#d98f3c" }
];

const FALLBACK = { key: "無色", romaji: "COLORLESS", color: "#8d96a3" };

export function getCivilization(key) {
  return CIVILIZATIONS.find((c) => c.key === key) || FALLBACK;
}
