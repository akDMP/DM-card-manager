import { createContext, useContext, useMemo } from "react";
import { useLocalStorageState } from "../utils/useLocalStorageState";

const AppDataContext = createContext(null);

function makeId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function AppDataProvider({ children }) {
  const [cards, setCards] = useLocalStorageState("cards", []);
  const [decks, setDecks] = useLocalStorageState("decks", []);

  const value = useMemo(
    () => ({ cards, setCards, decks, setDecks, makeId }),
    [cards, decks]
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error("useAppData は AppDataProvider の内側で使ってください");
  }
  return ctx;
}
