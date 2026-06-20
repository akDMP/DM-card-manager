import { useMemo, useState } from "react";
import { useAppData } from "../context/AppDataContext";
import { CIVILIZATIONS } from "../data/civilizations";
import { CardTile } from "../components/CardTile";
import { EmptyState } from "../components/EmptyState";

const EMPTY_FORM = {
  name: "",
  civilization: CIVILIZATIONS[0].key,
  cost: "",
  count: "",
  imageId: ""
};

export function CardList() {
  const { cards, setCards, makeId } = useAppData();

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [civFilter, setCivFilter] = useState("");
  const [sortDir, setSortDir] = useState(null); // null | "asc" | "desc"

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function startEdit(card) {
    setEditingId(card.id);
    setForm({
      name: card.name,
      civilization: card.civilization,
      cost: String(card.cost),
      count: String(card.count),
      imageId: card.imageId || ""
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  function submitForm(e) {
    e.preventDefault();

    const name = form.name.trim();
    if (!name) {
      alert("カード名を入力してください");
      return;
    }

    const payload = {
      name,
      civilization: form.civilization,
      cost: Number(form.cost) || 0,
      count: Number(form.count) || 0,
      imageId: form.imageId.trim().toLowerCase()
    };

    // 同じ名前のカードが既にある場合は、新規作成ではなくそのカードを更新する
    const sameNameCard = cards.find(
      (c) => c.name.toLowerCase() === name.toLowerCase() && c.id !== editingId
    );

    if (sameNameCard) {
      setCards(
        cards.map((c) => (c.id === sameNameCard.id ? { ...c, ...payload } : c))
      );
    } else if (editingId) {
      setCards(
        cards.map((c) => (c.id === editingId ? { ...c, ...payload } : c))
      );
    } else {
      setCards([...cards, { id: makeId(), ...payload }]);
    }

    cancelEdit();
  }

  function increaseCount(id) {
    setCards(
      cards.map((c) => (c.id === id ? { ...c, count: c.count + 1 } : c))
    );
  }

  function decreaseCount(id) {
    setCards(
      cards.map((c) =>
        c.id === id ? { ...c, count: Math.max(0, c.count - 1) } : c
      )
    );
  }

  function deleteCard(id) {
    if (!window.confirm("削除しますか？")) return;
    setCards(cards.filter((c) => c.id !== id));
    if (editingId === id) cancelEdit();
  }

  function resetFilters() {
    setSearch("");
    setCivFilter("");
  }

  const visibleCards = useMemo(() => {
    let list = cards;

    if (search.trim()) {
      const keyword = search.trim().toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(keyword));
    }

    if (civFilter) {
      list = list.filter((c) => c.civilization === civFilter);
    }

    if (sortDir) {
      list = [...list].sort((a, b) =>
        sortDir === "asc" ? a.cost - b.cost : b.cost - a.cost
      );
    }

    return list;
  }, [cards, search, civFilter, sortDir]);

  function toggleSort() {
    setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
  }

  return (
    <div className="page">
      <header className="page__header">
        <p className="page__eyebrow">CARD DATABASE</p>
        <h1 className="page__title">カード一覧</h1>
        <p className="page__lead">
          所持カードを登録・管理します。画像IDを入れておくとカード画像も表示されます。
        </p>
      </header>

      <form className="panel card-form" onSubmit={submitForm}>
        <div className="card-form__grid">
          <label className="field">
            <span>カード名</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="例: ボルメテウス・holy・ドラゴン"
            />
          </label>

          <label className="field">
            <span>文明</span>
            <select
              value={form.civilization}
              onChange={(e) => updateField("civilization", e.target.value)}
            >
              {CIVILIZATIONS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.key}
                </option>
              ))}
            </select>
          </label>

          <label className="field field--narrow">
            <span>コスト</span>
            <input
              type="number"
              value={form.cost}
              onChange={(e) => updateField("cost", e.target.value)}
              min="0"
            />
          </label>

          <label className="field field--narrow">
            <span>枚数</span>
            <input
              type="number"
              value={form.count}
              onChange={(e) => updateField("count", e.target.value)}
              min="0"
            />
          </label>

          <label className="field">
            <span>画像ID</span>
            <input
              type="text"
              value={form.imageId}
              onChange={(e) => updateField("imageId", e.target.value)}
              placeholder="例: dm24ex4-015"
            />
          </label>
        </div>

        <div className="card-form__actions">
          <button type="submit" className="btn btn--primary">
            {editingId ? "更新" : "登録"}
          </button>
          {editingId && (
            <button type="button" className="btn btn--ghost" onClick={cancelEdit}>
              キャンセル
            </button>
          )}
        </div>

        <p className="field-hint">
          画像IDの調べ方：
          <a
            href="https://dm.takaratomy.co.jp/card/"
            target="_blank"
            rel="noopener noreferrer"
          >
            公式カード検索
          </a>
          でカードを開き、URLの「?id=」より後ろの文字列を貼り付けてください。
        </p>
      </form>

      <div className="panel toolbar">
        <label className="field">
          <span>検索</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="カード名で検索"
          />
        </label>

        <label className="field">
          <span>文明で絞り込み</span>
          <select value={civFilter} onChange={(e) => setCivFilter(e.target.value)}>
            <option value="">すべて</option>
            {CIVILIZATIONS.map((c) => (
              <option key={c.key} value={c.key}>
                {c.key}
              </option>
            ))}
          </select>
        </label>

        <button type="button" className="btn btn--ghost" onClick={toggleSort}>
          コスト並び替え {sortDir === "asc" ? "↑" : sortDir === "desc" ? "↓" : "↕"}
        </button>

        <button type="button" className="btn btn--ghost" onClick={resetFilters}>
          リセット
        </button>
      </div>

      {cards.length === 0 ? (
        <EmptyState
          title="まだカードが登録されていません"
          hint="上のフォームから最初のカードを登録してください。"
        />
      ) : visibleCards.length === 0 ? (
        <EmptyState
          title="条件に一致するカードがありません"
          hint="検索キーワードや文明の絞り込みを見直してください。"
        />
      ) : (
        <div className="card-grid">
          {visibleCards.map((card) => (
            <CardTile
              key={card.id}
              card={card}
              onEdit={startEdit}
              onDelete={deleteCard}
              onIncrease={increaseCount}
              onDecrease={decreaseCount}
            />
          ))}
        </div>
      )}
    </div>
  );
}
