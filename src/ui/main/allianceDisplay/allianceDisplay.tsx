import { useEffect, useState } from 'react';
import './allianceDisplay.css';

type AllianceSelectionState = { teams: number[] }[];

const teamLabel = (team: number) => team > 0 ? String(team) : '—';

function AllianceDisplay() {
  const [alliances, setAlliances] = useState<AllianceSelectionState>([]);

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

  const displayAlliances = alliances.length > 0
    ? alliances.map((alliance, index) => ({ alliance, number: index + 1 }))
    : Array.from({ length: 8 }, (_, index) => ({ alliance: { teams: [-1, -1, -1] }, number: index + 1 }));

  return (
    <div className="alliance-display">
      <div className="alliance-display-grid">
        {displayAlliances.map(({ alliance, number }) => (
          <section className="alliance-card" key={number}>
            <h2>Alliance {number}</h2>
            <div className="alliance-slot"><strong>Captain</strong><span>{teamLabel(alliance.teams[0])}</span></div>
            <div className="alliance-slot"><strong>Pick 1</strong><span>{teamLabel(alliance.teams[1])}</span></div>
            <div className="alliance-slot"><strong>Pick 2</strong><span>{teamLabel(alliance.teams[2])}</span></div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default AllianceDisplay;
