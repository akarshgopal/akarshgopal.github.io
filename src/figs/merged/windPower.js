// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { windPower as windPowerFig, betz } from '../heat.js';
import { specificPower } from '../wind1.js';

export const windPower = steps([['One turbine', windPowerFig], ['The Betz limit', betz], ['Rotor against site', specificPower]]);
