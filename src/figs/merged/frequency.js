// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { gridForming } from '../wind2.js';
import { frequency as frequencyFig } from '../frequency.js';

export const frequency = steps([['After a trip', frequencyFig], ['With inverters', gridForming]]);
