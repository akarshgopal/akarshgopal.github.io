// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { billWorld as billWorldFig, retailWorld } from '../global2.js';

export const billWorld = steps([['What the bill pays for', billWorldFig], ['Households and business', retailWorld]]);
