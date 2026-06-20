import { CardThumb } from "./CardThumb";
import { CivilizationTag } from "./CivilizationTag";
import { CostGem } from "./CostGem";

export function CardTile({ card, onEdit, onDelete, onIncrease, onDecrease }) {
  return (
    <article className="card-tile">
      <div className="card-tile__art">
        <CardThumb card={card} size="lg" />
        <div className="card-tile__gem">
          <CostGem cost={card.cost} civilization={card.civilization} />
        </div>
      </div>

      <div className="card-tile__body">
        <h3 className="card-tile__name">{card.name}</h3>
        <CivilizationTag civilization={card.civilization} />

        <div className="card-tile__count">
          <button
            type="button"
            className="stepper-btn"
            onClick={() => onDecrease(card.id)}
            aria-label="枚数を減らす"
          >
            −
          </button>
          <span className="card-tile__count-value">{card.count}枚</span>
          <button
            type="button"
            className="stepper-btn"
            onClick={() => onIncrease(card.id)}
            aria-label="枚数を増やす"
          >
            ＋
          </button>
        </div>

        <div className="card-tile__actions">
          <button type="button" className="btn btn--ghost" onClick={() => onEdit(card)}>
            編集
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--danger"
            onClick={() => onDelete(card.id)}
          >
            削除
          </button>
        </div>
      </div>
    </article>
  );
}
