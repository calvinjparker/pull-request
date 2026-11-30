// Section 4, lesson 1. Drafted from standard fundamentals; review before removing status: 'draft'.
// Horizontal stack: three handlers across the back, four cutters in a flat line ~18 yd upfield.
// Flick force shown for consistency; defenders sit underneath their cutters.

const UNDER = { x: 2, y: 48.6, w: 36, h: 6.8, label: 'Under space', tone: 'open' };
const DEEP = { x: 2, y: 16, w: 36, h: 20, label: 'Deep space', tone: 'open' };

export const hoPlayers = [
  { id: 'H1', team: 'O', label: 'H1', pos: [20, 60] },
  { id: 'H2', team: 'O', label: 'H2', pos: [7, 62] },
  { id: 'H3', team: 'O', label: 'H3', pos: [33, 62] },
  { id: 'C1', team: 'O', label: 'C1', pos: [4, 42] },
  { id: 'C2', team: 'O', label: 'C2', pos: [14.5, 42] },
  { id: 'C3', team: 'O', label: 'C3', pos: [25.5, 42] },
  { id: 'C4', team: 'O', label: 'C4', pos: [36, 42] },
  { id: 'M', team: 'D', label: 'M', pos: [17.4, 57.6] },
  { id: 'D1', team: 'D', label: 'D', pos: [4.6, 46.4] },
  { id: 'D2', team: 'D', label: 'D', pos: [15.1, 46.4] },
  { id: 'D3', team: 'D', label: 'D', pos: [26.1, 46.4] },
  { id: 'D4', team: 'D', label: 'D', pos: [35.4, 46.4] },
];

export default {
  id: 'ho-stack',
  title: 'The horizontal stack',
  level: 'beginner',
  section: 'ho',
  order: 1,
  status: 'draft',
  buildsOn: ['why-cut', 'under-cut', 'deep-cut'],
  category: 'Offense',
  tags: ['horizontal stack', 'ho stack', 'ho', 'spacing', 'setup'],
  summary: 'Three handlers across the back and four cutters in a flat line across the field, leaving open space in front of the cutters and behind them.',
  view: [14, 66],
  disc: 'H1',
  players: hoPlayers,
  steps: [
    {
      caption: 'Three handlers spread across the back: H1 with the disc in the middle, H2 and H3 out wide. They keep the disc moving side to side.',
      focus: ['H1', 'H2', 'H3'],
      moves: [],
      duration: 3,
    },
    {
      caption: 'The four cutters line up flat across the field, about 15–20 yards in front of the disc, spread out so each has their own patch of the field.',
      focus: ['C1', 'C2', 'C3', 'C4'],
      moves: [],
      duration: 3,
    },
    {
      caption: 'Between the handlers and the cutters is open space. Cutters attack it by coming under, toward the disc.',
      zones: [UNDER],
      moves: [],
      duration: 2.8,
    },
    {
      caption: 'Behind the cutters is the deep space, with nobody in it. Cutters attack it by going deep. With cutters threatening both, the defense can’t take everything away.',
      zones: [DEEP],
      moves: [],
      duration: 3.2,
    },
  ],
  coaching: [
    'Spread out: each cutter owns their own part of the field.',
    'Keep the line flat, so the space in front of and behind the cutters stays open.',
    'If you don’t get the disc, get back to your spot in the line.',
  ],
  mistakes: ['Cutters drifting toward the disc and filling up the under space.', 'Bunching up, so two cutters share one defender’s space.'],
};
