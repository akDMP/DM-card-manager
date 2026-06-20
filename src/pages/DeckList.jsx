import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppData } from "../context/AppDataContext";
import { ProgressBar } from "../components/ProgressBar";
import { EmptyState } from "../components/EmptyState";

const DECK_SIZE = 40;

export function DeckList() {
  const { cards, decks, setDecks, makeId } = useAppData();

  const [newDeckName, setNewDeckName] = useState("");
  const [renamingId, setRenamingId] = useState(null);
  const [renameValue, setRenameValue] = useState("");

  function createDeck(e) {
    e.preventDefault();
    const name = newDeckName.trim();
    if (!name) return;

    setDecks([...decks, { id: makeId(), name, cards: [] }]);
    setNewDeckName("");
  }

  function deleteDeck(id) {
    if (!window.confirm("このデッキを削除しますか？")) return;
    setDecks(decks.filter((d) => d.id !== id));
  }

  function startRename(deck) {
    setRenamingId(deck.id);
    setRenameValue(deck.name);
  }

  function cancelRename() {
    setRenamingId(null);
    setRenameValue("");
  }

  function confirmRename(id) {
    const name = renameValue.trim();
    if (!name) {
      cancelRename();
      return;
    }

    const duplicate = decks.some((d) => d.id !== id && d.name === name);
    if (duplicate) {
      alert("同じ名前のデッキがあります");
      return;
    }

    setDecks(decks.map((d) => (d.id === id ? { ...d, name } : d)));
    cancelRename();
  }

  function deckStats(deck) {
    const totalCards = deck.cards.reduce((sum, dc) => sum + dc.count, 0);

    const shortageCount = deck.cards.filter((dc) => {
      const owned = cards.find((c) => c.id === dc.cardId);
      return owned && dc.count > owned.count;
    }).length;

    return { totalCards, shortageCount };
  }

  return (
    <div className="page">
      <header className="page__header">
        <p className="page__eyebrow">DECK BUILDER</p>
        <h1 className="page__title">デッキ管理</h1>
        <p className="page__lead">40枚デッキを作成し、不足カードを確認できます。</p>
      </header>

      <form className="panel deck-create" onSubmit={createDeck}>
        <label className="field">
          <span>デッキ名</span>
          <input
            type="text"
            value={newDeckName}
            onChange={(e) => setNewDeckName(e.target.value)}
            placeholder="例: 速攻ボルバルザーク"
          />
        </label>
        <button type="submit" className="btn btn--primary">
          デッキ作成
        </button>
      </form>

      {decks.length === 0 ? (
        <EmptyState
          title="まだデッキがありません"
          hint="上のフォームから最初のデッキを作成してください。"
        />
      ) : (
        <div className="deck-grid">
          {decks.map((deck) => {
            const { totalCards, shortageCount } = deckStats(deck);
            const isRenaming = renamingId === deck.id;

            return (
              <article className="deck-tile" key={deck.id}>
                {isRenaming ? (
                  <div className="deck-tile__rename">
                    <input
                      type="text"
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      autoFocus
                    />
                    <div className="deck-tile__rename-actions">
                      <button
                        type="button"
                        className="btn btn--primary btn--small"
                        onClick={() => confirmRename(deck.id)}
                      >
                        保存
                      </button>
                      <button
                        type="button"
                        className="btn btn--ghost btn--small"
                        onClick={cancelRename}
                      >
                        キャンセル
                      </button>
                    </div>
                  </div>
                ) : (
                  <h3 className="deck-tile__name">{deck.name}</h3>
                )}

                <ProgressBar value={totalCards} max={DECK_SIZE} />

                <p
                  className={
                    "deck-tile__shortage" +
                    (shortageCount > 0 ? " deck-tile__shortage--warn" : "")
                  }
                >
                  {shortageCount > 0 ? `不足 ${shortageCount}種` : "不足なし 🎉"}
                </p>

                <div className="deck-tile__actions">
                  <Link to={`/decks/${deck.id}`} className="btn btn--primary btn--small">
                    編集
                  </Link>
                  {!isRenaming && (
                    <button
                      type="button"
                      className="btn btn--ghost btn--small"
                      onClick={() => startRename(deck)}
                    >
                      名前変更
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn--ghost btn--danger btn--small"
                    onClick={() => deleteDeck(deck.id)}
                  >
                    削除
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
