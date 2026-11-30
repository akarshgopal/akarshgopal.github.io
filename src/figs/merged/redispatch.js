// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { redispatch as redispatchFig } from '../txl2.js';
import { curtailment } from '../wind2.js';

export const redispatch = steps([['Cost of congestion', redispatchFig], ['Curtailed wind and sun', curtailment]], 'View');
