// Section 4, lesson 1. Drafted from standard fundamentals; review before removing status: 'draft'.
// Horizontal stack: three handlers across the back, cutters in a flat line ~18 yd upfield.
// Outdoor (7 v 7): 3 handlers + 4 cutters. Indoor (6 v 6): 3 handlers + 3 cutters (best guess).
// Flick force shown for consistency; defenders sit underneath their cutters.

const UNDER = { x: 2, y: 48.6, w: 36, h: 6.8, label: 'Under space', tone: 'open' };
const DEEP = { x: 2, y: 16, w: 36, h: 20, label: 'Deep space', tone: 'open' };

const HANDLERS = [
  { id: 'H1', team: 'O', label: 'H1', pos: [20, 60] },
  { id: 'H2', team: 'O', label: 'H2', pos: [7, 62] },
  { id: 'H3', team: 'O', label: 'H3', pos: [33, 62] },
  { id: 'M', team: 'D', label: 'M', pos: [17.4, 57.6] },
];

// A cutter and their defender (underneath them, toward the disc).
const cutter = (n, x) => [
  { id: `C${n}`, team: 'O', label: `C${n}`, pos: [x, 42] },
  { id: `D${n}`, team: 'D', label: 'D', pos: [x + 0.6, 46.4] },
];

export const hoPlayers7 = [...HANDLERS, ...cutter(1, 4), ...cutter(2, 14.5), ...cutter(3, 25.5), ...cutter(4, 36)];
export const hoPlayers6 = [...HANDLERS, ...cutter(1, 8), ...cutter(2, 20), ...cutter(3, 32)];

const steps = (count, ids) => [
  {
    caption: 'Three handlers spread across the back: H1 with the disc in the middle, H2 and H3 out wide. They keep the disc moving side to side.',
    focus: ['H1', 'H2', 'H3'],
    moves: [],
    duration: 3,
  },
  {
    caption: `The ${count} cutters line up flat across the field, about 15–20 yards in front of the disc, spread out so each has their own patch of the field.`,
    focus: ids,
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
  tags: ['horizontal stack', 'ho stack', 'ho', 'spacing', 'setup', 'indoor'],
  summary: 'Three handlers across the back and the cutters in a flat line across the field, leaving open space in front of the cutters and behind them.',
  view: [14, 66],
  disc: 'H1',
  formats: {
    7: { players: hoPlayers7, steps: steps('four', ['C1', 'C2', 'C3', 'C4']) },
    6: { players: hoPlayers6, steps: steps('three', ['C1', 'C2', 'C3']) },
  },
  coaching: [
    'Spread out: each cutter owns their own part of the field.',
    'Keep the line flat, so the space in front of and behind the cutters stays open.',
    'If you don’t get the disc, get back to your spot in the line.',
  ],
  mistakes: ['Cutters drifting toward the disc and filling up the under space.', 'Bunching up, so two cutters share one defender’s space.'],
};
