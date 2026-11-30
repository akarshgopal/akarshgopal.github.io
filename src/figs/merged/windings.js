// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { generator, windings as windingsFig } from '../gen.js';
import { threePhase as vectorGroups } from '../xfmr2.js';

export const windings = steps([['Three phases', el => generator(el, { stage: 2 })], ['Star and delta', windingsFig], ['Vector groups', vectorGroups]]);
