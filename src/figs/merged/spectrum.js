// One merged figure (see ../merged.js). Imports only its own steps, so a page that shows it loads nothing else.
import { steps } from '../../lib/steps.js';
import { spectrum as spectrumFig, sqLimit } from '../solar1.js';

export const spectrum = steps([['Sunlight and the band gap', spectrumFig], ['The limit for every gap', sqLimit]]);
