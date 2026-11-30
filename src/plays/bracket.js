// Advanced defense: the bracket, as the team runs it. Based on a teammate's write-up; no player names.
// Flick force: open side is to the right (x > 20), break side to the left.
// Vertical stack down the middle (x = 20); stack defenders sit on the open side, slightly underneath.

const LANE = { x: 23, y: 46.6, w: 14, h: 12.4, label: 'Under’s lane', tone: 'neutral' };
const DEEP = { x: 10, y: 14, w: 20, h: 14, label: 'Deep’s area', tone: 'neutral' };

const PLAYERS_6 = [
  { id: 'H1', team: 'O', label: 'H1', pos: [20, 60] },
  { id: 'H2', team: 'O', label: 'H2', pos: [10, 63] },
  { id: 'C1', team: 'O', label: 'C1', pos: [20, 47] },
  { id: 'C2', team: 'O', label: 'C2', pos: [20, 41.5] },
  { id: 'C3', team: 'O', label: 'C3', pos: [20, 36] },
  { id: 'C4', team: 'O', label: 'C4', pos: [20, 30.5] },
  { id: 'M', team: 'D', label: 'M', pos: [17.4, 57.6] },
  { id: 'DH', team: 'D', label: 'D', pos: [14, 60.6] },
  { id: 'U', team: 'D', label: 'U', pos: [23.6, 49.6] },
  { id: 'D2', team: 'D', label: 'D', pos: [23.6, 44.1] },
  { id: 'D3', team: 'D', label: 'D', pos: [24, 38.8] },
  { id: 'DP', team: 'D', label: 'DP', pos: [23.6, 33.1] },
];

// Outdoor (7 v 7) adds a third handler on the open side and their defender; the bracket itself is the same.
const PLAYERS_7 = [
  ...PLAYERS_6,
  { id: 'H3', team: 'O', label: 'H3', pos: [33, 62] },
  { id: 'DH3', team: 'D', label: 'D', pos: [28.8, 61.4] },
];

const STEPS = [
  {
    caption: 'Off a turn, the offense sets up a vertical stack. The handler defenders play person-to-person as usual (flick force here). Two defenders change jobs: U, on the front of the stack, becomes UNDER and poaches into the open lane. DP, on the back of the stack, becomes DEEP and drops behind it.',
    focus: ['U', 'DP'],
    zones: [LANE, DEEP],
    moves: [
      { id: 'U', to: [27.2, 51.2], kind: 'defense' },
      { id: 'DP', via: [[25.6, 28.4]], to: [21, 22], kind: 'defense' },
    ],
    duration: 4,
  },
  {
    caption: 'UNDER guards the lane, not a player. When C1 cuts under into the lane, UNDER is already there and picks them up, so the throw is covered.',
    focus: ['U', 'C1'],
    zones: [LANE, DEEP],
    moves: [
      { id: 'C1', via: [[24.2, 49.4]], to: [33, 52.6], kind: 'cut' },
      { id: 'U', to: [27.6, 56.8], kind: 'defense' },
    ],
    lanes: [{ from: 'H1', to: 'C1', tone: 'blocked', at: 0.75, label: '' }],
    duration: 3,
  },
  {
    caption: 'C3 cuts deep. UNDER points them out, and DEEP picks them up as they go by. C3’s own defender follows as usual; DEEP makes the throw look risky until they catch up.',
    focus: ['DP', 'C3'],
    zones: [LANE, DEEP],
    moves: [
      { id: 'C3', via: [[24.6, 32.8]], to: [27, 20], kind: 'cut' },
      { id: 'D3', via: [[29.8, 36.4]], to: [33, 27], kind: 'defense', start: 0.35 },
      { id: 'DP', to: [23.2, 17.6], kind: 'defense', start: 0.2 },
    ],
    duration: 3.4,
  },
  {
    caption: 'The disc swings to the break side, so the bracket is over. Everyone goes back to person-to-person: pick up whoever is nearest, and switch back to your usual matchups as the play develops.',
    focus: ['H2'],
    moves: [
      { id: 'DH', via: [[10.6, 58.4]], to: [7.2, 60.4], kind: 'defense', start: 0.45 },
      { id: 'U', to: [27.6, 52.4], kind: 'defense', start: 0.4 },
    ],
    throw: { from: 'H1', to: 'H2', kind: 'backhand', at: 0.15, land: 0.5 },
    duration: 3.2,
  },
];

export default {
  id: 'bracket',
  title: 'Bracket',
  level: 'advanced',
  order: 2,
  status: 'draft',
  buildsOn: ['the-force', 'under-cut', 'deep-cut'],
  category: 'Defense',
  tags: ['bracket', 'poach', 'lane', 'deep', 'vertical stack', 'team defense'],
  summary: 'Against a vertical stack, two defenders guard areas instead of players to slow down the first couple of passes off a turn. Then everyone goes back to person-to-person.',
  view: [13, 67],
  overviewDefense: true,
  disc: 'H1',
  formats: {
    7: { players: PLAYERS_7, steps: STEPS },
    6: { players: PLAYERS_6, steps: STEPS },
  },
  coaching: [
    'Use it against a vertical stack, and only for the first couple of passes off a turn. It’s not a whole-point defense.',
    'UNDER: guard the lane, not your player. Face the stack, or stand sideways so you can see both the stack and the disc. Take any under cut through the lane, regardless of gender.',
    'DEEP: stay behind the stack no matter what. Put one of your best deep defenders here, even if the back-of-stack cutter is an FMP.',
    'Deep cut from the stack: UNDER points it out, DEEP picks it up.',
    'Everyone else plays person-to-person as usual. If your player beats you, UNDER or DEEP makes that throw look risky until you catch up.',
    'Once the disc swings to the break side or gets past UNDER, go back to person-to-person: pick up whoever is nearest, then switch back to your usual matchups.',
  ],
  mistakes: [
    'UNDER following their own player out of the lane instead of staying in it.',
    'DEEP getting pulled forward by a cutter and leaving the space behind the stack open.',
    'Staying in the bracket after the disc has swung, which leaves players unguarded.',
  ],
};
