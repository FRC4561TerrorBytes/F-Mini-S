import fs from 'fs';
import { jsonToString, safeWriteJSON } from './jsonUtils.js';

const playoffStatePath = './src/electron/dataStorage/playoffState.json';

export type PlayoffState = {
  bracket: Record<string, {
    red: number;
    blue: number;
    win: 'red' | 'blue' | 'none';
  }>;
  currentMatch: number;
  finalsRedWins: number;
  finalsBlueWins: number;
  finalsOvertimeCount: number;
  finalsNextMatch: number;
  finalsAllianceWins: Record<number, number>;
  alliances: { teams: number[] }[];
};

export async function getPlayoffState(): Promise<PlayoffState | null> {
  if (!fs.existsSync(playoffStatePath)) return null;
  return JSON.parse(await jsonToString(playoffStatePath)) as PlayoffState;
}

export function savePlayoffState(state: PlayoffState): void {
  safeWriteJSON(playoffStatePath, state);
}
