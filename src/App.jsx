import { Route, Routes } from "react-router-dom";
import { AppDataProvider } from "./context/AppDataContext";
import { NavRail } from "./components/NavRail";
import { CardList } from "./pages/CardList";
import { DeckList } from "./pages/DeckList";
import { DeckEdit } from "./pages/DeckEdit";

export default function App() {
  return (
    <AppDataProvider>
      <div className="app-shell">
        <NavRail />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<CardList />} />
            <Route path="/decks" element={<DeckList />} />
            <Route path="/decks/:deckId" element={<DeckEdit />} />
          </Routes>
        </main>
      </div>
    </AppDataProvider>
  );
}
