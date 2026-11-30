// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { breakEven as breakEvenFig, hvdcProjects } from '../txl2.js';

export const breakEven = steps([['Cost against distance', breakEvenFig], ['The links built', hvdcProjects]]);
