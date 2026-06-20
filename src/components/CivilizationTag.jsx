import { getCivilization } from "../data/civilizations";

export function CivilizationTag({ civilization }) {
  const civ = getCivilization(civilization);

  return (
    <span className="civ-tag" style={{ "--gem-color": civ.color }}>
      <span className="civ-tag__dot" />
      {civ.key}
    </span>
  );
}
