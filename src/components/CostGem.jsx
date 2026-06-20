import { getCivilization } from "../data/civilizations";

// コストジェム：実物カードの左上にある文明シンボル＋コスト数字をモチーフにした
// このアプリの「署名」要素。文明色の六角形バッジでコストを表示する。
export function CostGem({ cost, civilization, size = "md" }) {
  const civ = getCivilization(civilization);

  return (
    <div
      className={`cost-gem cost-gem--${size}`}
      style={{ "--gem-color": civ.color }}
      title={`コスト ${cost} / ${civ.key}`}
    >
      <span>{cost}</span>
    </div>
  );
}
