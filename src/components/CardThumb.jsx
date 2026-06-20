import { useState } from "react";
import { getCardImageUrl } from "../utils/cardImage";

export function CardThumb({ card, size = "md" }) {
  const [broken, setBroken] = useState(false);
  const url = getCardImageUrl(card.imageId);

  if (!url || broken) {
    return (
      <div className={`card-thumb card-thumb--empty card-thumb--${size}`}>
        <span>{broken ? "取得失敗" : "画像なし"}</span>
      </div>
    );
  }

  return (
    <img
      className={`card-thumb card-thumb--${size}`}
      src={url}
      alt={card.name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setBroken(true)}
    />
  );
}
