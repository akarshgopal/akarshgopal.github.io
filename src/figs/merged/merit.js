// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { merit as meritFig } from '../merit.js';

export const merit = steps([['Offers', el => meritFig(el, { stage: 1 })], ['Add wind', el => meritFig(el, { stage: 2 })], ['Fuel and carbon', meritFig]]);
