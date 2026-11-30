// Advanced defense: the extended bracket ("surrounding the stack"). Based on a teammate's write-up; no player names.
// Same setup as the Bracket play: flick force, vertical stack at x = 20, open side to the right.

const LANE = { x: 23, y: 46.6, w: 14, h: 12.4, label: 'Under', tone: 'neutral' };
const DEEP = { x: 10, y: 14, w: 20, h: 14, label: 'Deep', tone: 'neutral' };
const BREAK = { x: 3, y: 33, w: 13.5, h: 18, label: 'Break side', tone: 'neutral' };
const OPEN_MID = { x: 23.5, y: 31, w: 13.5, h: 13, label: 'Open middle', tone: 'neutral' };
const AREAS = [LANE, DEEP, BREAK, OPEN_MID];

const PLAYERS_6 = [
  { id: 'H1', team: 'O', label: 'H1', pos: [20, 60] },
  { id: 'H2', team: 'O', label: 'H2', pos: [10, 63] },
  { id: 'C1', team: 'O', label: 'C1', pos: [20, 47] },
  { id: 'C2', team: 'O', label: 'C2', pos: [20, 41.5] },
  { id: 'C3', team: 'O', label: 'C3', pos: [20, 36] },
  { id: 'C4', team: 'O', label: 'C4', pos: [20, 30.5] },
  { id: 'M', team: 'D', label: 'M', pos: [17.4, 57.6] },
  { id: 'DH', team: 'D', label: 'D', pos: [14, 60.6] },
  { id: 'U', team: 'D', label: 'U', pos: [27.2, 51.2] },
  { id: 'BR', team: 'D', label: 'BR', pos: [11.4, 46.4] },
  { id: 'OM', team: 'D', label: 'OM', pos: [28.4, 37.6] },
  { id: 'DP', team: 'D', label: 'DP', pos: [21, 22] },
];

// Outdoor (7 v 7) adds a third handler on the open side and their defender; the areas are the same.
const PLAYERS_7 = [
  ...PLAYERS_6,
  { id: 'H3', team: 'O', label: 'H3', pos: [33, 62] },
  { id: 'DH3', team: 'D', label: 'D', pos: [28.8, 61.4] },
];

const STEPS = [
  {
    caption: 'Off a turn, four of the stack defenders surround the stack and guard areas instead of players: UNDER (U) in the lane, DEEP (DP) behind the stack, BREAK (BR) on the break side, and OM covering the middle of the open side. The handler defenders still play person-to-person.',
    focus: ['U', 'DP', 'BR', 'OM'],
    zones: AREAS,
    moves: [],
    duration: 4.2,
  },
  {
    caption: 'C2 clears to the break side to get away from UNDER’s lane. If nobody followed, a strong handler could hit them with an inside flick, but BREAK is already there and takes them over.',
    focus: ['BR', 'C2'],
    zones: AREAS,
    moves: [
      { id: 'C2', to: [10.6, 39.4], kind: 'clear' },
      { id: 'BR', to: [9.6, 45.4], kind: 'defense', start: 0.35 },
    ],
    lanes: [{ from: 'H1', to: 'C2', tone: 'blocked', at: 0.8, label: '' }],
    duration: 3,
  },
  {
    caption: 'H1 breaks the mark and swings it to H2 on the break side. Now BREAK’s job is to stop the continuation: C2 cuts under toward H2, and BREAK steps into that lane.',
    focus: ['BR', 'H2'],
    zones: AREAS,
    moves: [
      { id: 'C2', to: [7.2, 47], kind: 'cut', start: 0.35 },
      { id: 'BR', to: [9.2, 54.4], kind: 'defense', start: 0.4 },
      { id: 'DH', via: [[12.8, 57.6]], to: [6.6, 60.8], kind: 'defense', start: 0.35 },
    ],
    throw: { from: 'H1', to: 'H2', kind: 'backhand', at: 0.1, land: 0.4 },
    lanes: [{ from: 'H2', to: 'C2', tone: 'blocked', at: 0.85, label: '' }],
    duration: 3.4,
  },
  {
    caption: 'The offense got a throw off, so the bracket is over. Everyone goes back to person-to-person: find the closest player, call the switch, and work back to your usual matchups.',
    focus: ['U', 'OM'],
    moves: [],
    duration: 2.6,
  },
];

export default {
  id: 'bracket-surround',
  title: 'Bracket: surrounding the stack',
  level: 'advanced',
  order: 3,
  status: 'draft',
  buildsOn: ['bracket'],
  category: 'Defense',
  tags: ['bracket', 'poach', 'team defense', 'break side', 'switch', 'vertical stack'],
  summary: 'The extended bracket: four defenders each guard an area around the stack and call switches as cutters move through, to force a turn on the first throws.',
  view: [13, 67],
  overviewDefense: true,
  disc: 'H1',
  formats: {
    7: { players: PLAYERS_7, steps: STEPS },
    6: { players: PLAYERS_6, steps: STEPS },
  },
  coaching: [
    'Think of it as surrounding the stack: lane, deep, break side, and the middle of the open side.',
    'Guard your area, not a player. Call switches out loud as cutters run in and out of your area.',
    'BREAK: take any cutter who clears to the break side. If the disc swings there, your job becomes stopping the continuation cut.',
    'The goal is a turn on the first throw or two. Once the offense gets a throw off, go back to person-to-person and find the closest player.',
  ],
  mistakes: [
    'Following a cutter out of your area without calling the switch, which leaves a hole.',
    'Letting a break-side clear go unguarded; that’s the throw this setup is built to stop.',
    'Staying in the areas after the disc has moved on.',
  ],
};
