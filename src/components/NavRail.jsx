import { NavLink } from "react-router-dom";
import { CIVILIZATIONS } from "../data/civilizations";

export function NavRail() {
  return (
    <nav className="nav-rail">
      <div className="nav-rail__brand">
        <span className="nav-rail__brand-mark">DM</span>
        <span className="nav-rail__brand-label">CARD MANAGER</span>
      </div>

      <div className="nav-rail__spectrum">
        {CIVILIZATIONS.filter((c) => c.key !== "多色").map((c) => (
          <span
            key={c.key}
            className="nav-rail__spectrum-chip"
            style={{ "--gem-color": c.color }}
          />
        ))}
      </div>

      <ul className="nav-rail__links">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              "nav-rail__link" + (isActive ? " nav-rail__link--active" : "")
            }
          >
            <span className="nav-rail__link-jp">カード一覧</span>
            <span className="nav-rail__link-en">CARDS</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/decks"
            className={({ isActive }) =>
              "nav-rail__link" + (isActive ? " nav-rail__link--active" : "")
            }
          >
            <span className="nav-rail__link-jp">デッキ管理</span>
            <span className="nav-rail__link-en">DECKS</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
