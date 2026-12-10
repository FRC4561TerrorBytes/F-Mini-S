import { useEffect, useState } from 'react';
import './allianceDisplay.css';

type AllianceSelectionState = { teams: number[] }[];

const teamLabel = (team: number, names: Record<number, string>) => {
  if (team <= 0) return '—';
  const name = names[team];
  return name ? `${team} — ${name}` : String(team);
};

function AllianceDisplay() {
  const [alliances, setAlliances] = useState<AllianceSelectionState>([]);
  const [teamNames, setTeamNames] = useState<Record<number, string>>({});

  useEffect(() => {
    let mounted = true;
    window.myAPI.getAllianceSelection().then((state: AllianceSelectionState) => {
      if (mounted) setAlliances(state);
    });
    const unsubscribe = window.myAPI.onAllianceSelectionUpdate(setAlliances);
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const teamNumbers = [...new Set(alliances.flatMap(alliance => alliance.teams).filter(team => team > 0))];
    Promise.all(teamNumbers.map(async team => [team, await window.myAPI.getTeamName(team)] as const))
      .then(entries => {
        if (mounted) setTeamNames(Object.fromEntries(entries));
      });
    return () => {
      mounted = false;
    };
  }, [alliances]);

  const displayAlliances = alliances.length > 0
    ? alliances.map((alliance, index) => ({ alliance, number: index + 1 }))
    : Array.from({ length: 8 }, (_, index) => ({ alliance: { teams: [-1, -1, -1] }, number: index + 1 }));

  return (
    <div className="alliance-display">
      <div className="alliance-display-grid">
        {displayAlliances.map(({ alliance, number }) => (
          <section className="alliance-card" key={number}>
            <h2>Alliance {number}</h2>
            <div className="alliance-slot"><strong>Captain</strong><span>{teamLabel(alliance.teams[0], teamNames)}</span></div>
            <div className="alliance-slot"><strong>Pick 1</strong><span>{teamLabel(alliance.teams[1], teamNames)}</span></div>
            <div className="alliance-slot"><strong>Pick 2</strong><span>{teamLabel(alliance.teams[2], teamNames)}</span></div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default AllianceDisplay;
