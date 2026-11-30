// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { drift } from '../physics.js';
import { resistance } from '../new-kwh.js';

export const resistanceSteps = steps([['Drift', drift], ['Resistance', resistance]]);
