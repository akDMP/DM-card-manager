export function ProgressBar({ value, max }) {
  const ratio = Math.min(value / max, 1);
  const state = value < max ? "under" : value === max ? "ok" : "over";

  const label =
    state === "under"
      ? `あと ${max - value} 枚`
      : state === "ok"
      ? "デッキ完成"
      : `${value - max} 枚オーバー`;

  return (
    <div className={`progress progress--${state}`}>
      <div className="progress__track">
        <div
          className="progress__fill"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
      <div className="progress__label">
        <strong>
          {value} / {max} 枚
        </strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
