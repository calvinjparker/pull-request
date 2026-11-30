// Section 4, lesson 2. Drafted from standard fundamentals; review before removing status: 'draft'.
// The basic horizontal-stack combination: one cutter comes under, the next goes deep.
import { hoPlayers } from './ho-stack.js';

export default {
  id: 'ho-cutting',
  title: 'Cutting in a horizontal stack',
  level: 'beginner',
  section: 'ho',
  order: 2,
  status: 'draft',
  buildsOn: ['ho-stack', 'change-direction'],
  category: 'Offense',
  tags: ['horizontal stack', 'ho stack', 'under', 'deep', 'continuation'],
  summary: 'Cutters work in pairs: one comes under into the space in front, and as they catch it, the next one goes deep into the space behind.',
  view: [14, 66],
  disc: 'H1',
  players: hoPlayers,
  overviewDefense: true,
  steps: [
    {
      caption: 'C3, the inside cutter on the open side, takes a few hard steps deep to sell a deep cut. Their defender backs up to stay with them.',
      focus: ['C3'],
      moves: [
        { id: 'C3', to: [25.5, 37], kind: 'jog' },
        { id: 'D3', via: [[29.6, 44.6]], to: [30, 40.4], kind: 'defense' },
      ],
      duration: 2.4,
    },
    {
      caption: 'C3 plants and cuts under into the open space in front of the line, on the open side. H1 hits them with the flick.',
      focus: ['C3'],
      moves: [
        { id: 'C3', via: [[25, 41]], to: [27.6, 51.6], kind: 'cut' },
        { id: 'D3', to: [31.4, 48.4], kind: 'defense', start: 0.35 },
      ],
      throw: { from: 'H1', to: 'C3', kind: 'flick', at: 0.5 },
      duration: 2.8,
    },
    {
      caption: 'As C3 catches it, C4 goes deep into the space behind the line. That’s the continuation: one cutter under, the next one deep. C3 hucks it.',
      focus: ['C4', 'C3'],
      moves: [
        { id: 'C4', to: [33, 22], kind: 'cut' },
        { id: 'D4', to: [36.6, 29.4], kind: 'defense', start: 0.25 },
      ],
      throw: { from: 'C3', to: 'C4', kind: 'huck', at: 0.4 },
      duration: 3.2,
    },
  ],
  coaching: [
    'Cut in pairs: when one cutter comes under, the next one goes deep.',
    'Cut one at a time so you don’t crowd the same space.',
    'If you don’t get the disc, go back to your spot in the line.',
  ],
  mistakes: ['Two cutters coming under at the same time.', 'Going deep before the under cutter has caught the disc.'],
};
