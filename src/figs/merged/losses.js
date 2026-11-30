// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { losses as lossesLine, transformer } from '../transmission.js';

export const losses = steps([['Losses on a line', lossesLine], ['A step-up transformer', transformer]]);
