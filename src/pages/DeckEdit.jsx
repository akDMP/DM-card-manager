import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppData } from "../context/AppDataContext";
import { CardThumb } from "../components/CardThumb";
import { ProgressBar } from "../components/ProgressBar";
import { EmptyState } from "../components/EmptyState";

const DECK_SIZE = 40;

export function DeckEdit() {
  const { deckId } = useParams();
  const { cards, decks, setDecks } = useAppData();

  const deck = decks.find((d) => d.id === deckId);

  const [selectedCardId, setSelectedCardId] = useState(cards[0]?.id || "");
  const [addCount, setAddCount] = useState("4");

  function updateDeck(updater) {
    setDecks(decks.map((d) => (d.id === deckId ? updater(d) : d)));
  }

  function addCardToDeck(e) {
    e.preventDefault();
    if (!selectedCardId) return;

    const count = Number(addCount) || 0;
    if (count <= 0) return;

    updateDeck((d) => {
      const existing = d.cards.find((dc) => dc.cardId === selectedCardId);
      const nextCards = existing
        ? d.cards.map((dc) =>
            dc.cardId === selectedCardId
              ? { ...dc, count: dc.count + count }
              : dc
          )
        : [...d.cards, { cardId: selectedCardId, count }];

      return { ...d, cards: nextCards };
    });
  }

  function increaseDeckCardCount(cardId) {
    updateDeck((d) => ({
      ...d,
      cards: d.cards.map((dc) =>
        dc.cardId === cardId ? { ...dc, count: dc.count + 1 } : dc
      )
    }));
  }

  function decreaseDeckCardCount(cardId) {
    updateDeck((d) => ({
      ...d,
      cards: d.cards.map((dc) =>
        dc.cardId === cardId
          ? { ...dc, count: Math.max(1, dc.count - 1) }
          : dc
      )
    }));
  }

  function removeCardFromDeck(cardId) {
    if (!window.confirm("このカードをデッキから削除しますか？")) return;
    updateDeck((d) => ({
      ...d,
      cards: d.cards.filter((dc) => dc.cardId !== cardId)
    }));
  }

  const rows = useMemo(() => {
    if (!deck) return [];
    return deck.cards
      .map((dc) => {
        const card = cards.find((c) => c.id === dc.cardId);
        if (!card) return null;
        const shortage = dc.count - card.count;
        return { deckCard: dc, card, shortage };
      })
      .filter(Boolean);
  }, [deck, cards]);

  const total = rows.reduce((sum, row) => sum + row.deckCard.count, 0);
  const shortageRows = rows.filter((row) => row.shortage > 0);

  if (!deck) {
    return (
      <div className="page">
        <EmptyState
          title="デッキが見つかりません"
          hint="削除された可能性があります。デッキ一覧に戻ってください。"
        />
        <Link to="/decks" className="btn btn--primary">
          デッキ一覧に戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="page__header">
        <p className="page__eyebrow">
          <Link to="/decks">デッキ管理</Link> / 編集
        </p>
        <h1 className="page__title">{deck.name}</h1>
        <ProgressBar value={total} max={DECK_SIZE} />
      </header>

      <section className="panel shortage-panel">
        <h2 className="panel__title">不足カード一覧</h2>
        {shortageRows.length === 0 ? (
          <p className="shortage-panel__ok">不足カードなし 🎉</p>
        ) : (
          <ul className="shortage-panel__list">
            {shortageRows.map((row) => (
              <li key={row.card.id}>
                {row.card.name} ×{row.shortage}
              </li>
            ))}
          </ul>
        )}
      </section>

      {cards.length === 0 ? (
        <EmptyState
          title="登録済みのカードがありません"
          hint="先にカード一覧でカードを登録してください。"
        />
      ) : (
        <form className="panel add-card-form" onSubmit={addCardToDeck}>
          <label className="field">
            <span>カード</span>
            <select
              value={selectedCardId}
              onChange={(e) => setSelectedCardId(e.target.value)}
            >
              {cards.map((card) => (
                <option key={card.id} value={card.id}>
                  {card.name}
                </option>
              ))}
            </select>
          </label>

          <label className="field field--narrow">
            <span>枚数</span>
            <input
              type="number"
              min="1"
              max="4"
              value={addCount}
              onChange={(e) => setAddCount(e.target.value)}
            />
          </label>

          <button type="submit" className="btn btn--primary">
            カード追加
          </button>
        </form>
      )}

      {rows.length === 0 ? (
        <EmptyState
          title="まだデッキにカードがありません"
          hint="上のフォームからカードを追加してください。"
        />
      ) : (
        <div className="deck-card-grid">
          {rows.map(({ deckCard, card, shortage }) => (
            <article className="deck-card" key={card.id}>
              <CardThumb card={card} size="md" />

              <h3 className="deck-card__name">{card.name}</h3>

              <div className="deck-card__count">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => decreaseDeckCardCount(card.id)}
                  aria-label="枚数を減らす"
                >
                  −
                </button>
                <span>{deckCard.count}</span>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => increaseDeckCardCount(card.id)}
                  aria-label="枚数を増やす"
                >
                  ＋
                </button>
              </div>

              <p className="deck-card__owned">所持: {card.count}枚</p>

              <p
                className={
                  "deck-card__status" +
                  (shortage > 0 ? " deck-card__status--warn" : "")
                }
              >
                {shortage > 0 ? `不足: ${shortage}枚` : "OK"}
              </p>

              <button
                type="button"
                className="btn btn--ghost btn--danger btn--small"
                onClick={() => removeCardFromDeck(card.id)}
              >
                削除
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
