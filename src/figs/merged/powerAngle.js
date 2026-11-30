// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { sagDLR, powerAngle as powerAngleFig } from '../txl1.js';

export const powerAngle = steps([['Heat and sag', sagDLR], ['The power angle', powerAngleFig]]);
