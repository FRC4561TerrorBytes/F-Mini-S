import { useEffect, useState } from 'react';
import './playoffBracket.css';

type PlayoffBracketState = Record<string, {
  red: number;
  blue: number;
  win: 'red' | 'blue' | 'none';
}>;

const allianceLabel = (state: PlayoffBracketState | null, match: string, side: 'red' | 'blue', fallback: string) => {
  const alliance = state?.[`match${match}`]?.[side] ?? -1;
  return alliance > 0 ? `Alliance ${alliance}` : fallback;
};

type MatchCardProps = {
  match: string;
  red: string;
  blue: string;
  top: string;
};

const MatchCard = ({ match, red, blue, top }: MatchCardProps) => (
  <div className="playoff-match-card" style={{ top }}>
    <div className="playoff-alliance red"><span>R</span>{red}</div>
    <div className="playoff-match-label">Match {match}</div>
    <div className="playoff-alliance blue"><span>B</span>{blue}</div>
  </div>
);

function PlayoffBracket() {
  const [bracketState, setBracketState] = useState<PlayoffBracketState | null>(null);

  useEffect(() => {
    let mounted = true;
    window.myAPI.getPlayoffBracket().then((state: PlayoffBracketState | null) => {
      if (mounted && state) setBracketState(state);
    });
    const unsubscribe = window.myAPI.onPlayoffBracketUpdate(setBracketState);
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  return (
    <div className="playoff-page">
      <div className="playoff-bracket-board">
        <div className="bracket-label upper-label">UPPER BRACKET</div>
        <div className="bracket-label lower-label">LOWER BRACKET</div>
        <div className="bracket-divider" aria-hidden="true" />

        <section className="bracket-column round-one">
          <h2>Round 1</h2>
          <MatchCard match="1" red="Alliance 1" blue="Alliance 8" top="8%" />
          <MatchCard match="2" red="Alliance 4" blue="Alliance 5" top="21%" />
          <MatchCard match="3" red="Alliance 2" blue="Alliance 7" top="34%" />
          <MatchCard match="4" red="Alliance 3" blue="Alliance 6" top="47%" />
        </section>

        <section className="bracket-column round-two">
          <h2>Round 2</h2>
          <MatchCard match="7" red={allianceLabel(bracketState, '7', 'red', 'Winner of M1')} blue={allianceLabel(bracketState, '7', 'blue', 'Winner of M2')} top="14%" />
          <MatchCard match="8" red={allianceLabel(bracketState, '8', 'red', 'Winner of M3')} blue={allianceLabel(bracketState, '8', 'blue', 'Winner of M4')} top="40%" />
          <MatchCard match="5" red={allianceLabel(bracketState, '5', 'red', 'Loser of M1')} blue={allianceLabel(bracketState, '5', 'blue', 'Loser of M2')} top="calc(58% + 70px)" />
          <MatchCard match="6" red={allianceLabel(bracketState, '6', 'red', 'Loser of M3')} blue={allianceLabel(bracketState, '6', 'blue', 'Loser of M4')} top="calc(78% + 70px)" />
        </section>

        <section className="bracket-column round-three">
          <h2>Round 3</h2>
          <MatchCard match="10" red={allianceLabel(bracketState, '10', 'red', 'Loser of M8')} blue={allianceLabel(bracketState, '10', 'blue', 'Winner of M5')} top="calc(52% + 70px)" />
          <MatchCard match="9" red={allianceLabel(bracketState, '9', 'red', 'Loser of M7')} blue={allianceLabel(bracketState, '9', 'blue', 'Winner of M6')} top="calc(70% + 70px)" />
        </section>

        <section className="bracket-column round-four">
          <h2>Round 4</h2>
          <MatchCard match="11" red={allianceLabel(bracketState, '11', 'red', 'Winner of M7')} blue={allianceLabel(bracketState, '11', 'blue', 'Winner of M8')} top="24%" />
          <MatchCard match="12" red={allianceLabel(bracketState, '12', 'red', 'Winner of M10')} blue={allianceLabel(bracketState, '12', 'blue', 'Winner of M9')} top="calc(60% + 70px)" />
        </section>

        <section className="bracket-column round-five">
          <h2>Round 5</h2>
          <MatchCard match="13" red={allianceLabel(bracketState, '13', 'red', 'Loser of M11')} blue={allianceLabel(bracketState, '13', 'blue', 'Winner of M12')} top="calc(52% + 70px)" />
        </section>

        <section className="bracket-column finals-column">
          <h2>Finals</h2>
          <div className="final-card">
            <strong>First to 2 Wins</strong>
            <div className="playoff-alliance red"><span>R</span>{bracketState?.finalTeams?.red && bracketState.finalTeams.red > 0 ? `Alliance ${bracketState.finalTeams.red}` : 'Winner of M11'}</div>
            <div className="playoff-alliance blue"><span>B</span>{bracketState?.finalTeams?.blue && bracketState.finalTeams.blue > 0 ? `Alliance ${bracketState.finalTeams.blue}` : 'Winner of M13'}</div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default PlayoffBracket;
