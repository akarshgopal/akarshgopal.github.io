// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { faraday } from '../generation.js';
import { generator } from '../gen.js';

export const rotor = steps([['A moving magnet', faraday], ['A spinning one', el => generator(el, { stage: 1 })]]);
