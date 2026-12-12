# MiniFRC Field Management Software 

## Build and Run

### Build the Electron app

```bash
npm run build:electron
```

### Build everything

```bash
npm run build:all
```

### Run the app

```bash
npm run dev:editor
```

## Debugging

### Type-check the project

```bash
npx tsc --noEmit
```

## Import Teams via CSV Files
In the 'Teams' page, click 'Import CSV'. CSVs should be formatted like so, with no header row:

```
1,test1
2,test2
3,test3
```
The teams will then be imported and added to the ``teams.json`` file and team database. Existing team numbers and names are retained, so if the csv import finds a team with the same number as an existing team that team will not be imported.

## Match Schedules

This FMS uses the pre-generated match schedules created by [Chezy Arena](https://github.com/team254/cheesy-arena), which are then converted to json by the ``parseSchedules.py`` script in this project. This ensures minimum separation between teams and gives each team a fair schedule regardless of the overall competition size.

## Displays

The match runner can open additional display screens for field and audience use:

- **Screen 1:** Match results, including finals win totals and winner presentation.
- **Screen 2:** Current standings, sorted by average ranking points, with W-L-T and average match score.
- **Screen 3:** Playoff bracket.
- **Screen 4:** Alliance selections and the remaining unpicked teams.

The alliance display uses the same standings data as the standings screen. Unpicked teams are shown in rank order with their team numbers and names.

## Rankings

Rankings are refreshed from recorded match results. Average ranking points are displayed to two decimal places, and average match score as the first tiebreaker.

## Code Organization

- `src/electron/main.ts` creates Electron windows and registers IPC handlers.
- `src/electron/preload.ts` exposes the safe API used by the React front end.
- `src/electron/games/` contains game scoring and match-result logic.
- `src/electron/dataRepoFunctions/` contains team, schedule, and ranking functions.
- `src/electron/dataStorage/` contains JSON files used for event data.
- `src/ui/main/` contains the match runner and editor screens.
- `src/ui/screen/` contains audience display screens.
- `src/ui/ranks/` contains the standalone rankings window.

React screens communicate with Electron through `window.myAPI`. Shared window state is sent through IPC handlers and events.
