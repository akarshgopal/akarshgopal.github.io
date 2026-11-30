// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { sankey as sankeyFig } from '../sf1.js';
import { whereFits } from '../sf3.js';

export const sankey = steps([['Where the energy goes', sankeyFig], ['Useful energy per 100 kWh', whereFits]]);
