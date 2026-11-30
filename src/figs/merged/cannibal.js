// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { cannibal as cannibalFig } from '../wind2.js';
import { captureHistory } from '../solar2.js';

export const cannibal = steps([['Capture against share', cannibalFig], ['German solar by year', captureHistory]], 'View');
