// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { coreLoss as coreLossFig, efficiency } from '../xfmr1.js';

export const coreLoss = steps([['Core losses', coreLossFig], ['Efficiency rules', efficiency]]);
