// Figures merged by the figure audit (docs/FIGURE-AUDIT.md, Nov 2026). Each keeps the surviving figure's name, so its
// anchor (#fig-<name>) is unchanged; the merged-in figures become its steps. Registered last in src/figures.js and in
// FIG_ORDER in build.mjs, so these override the single figures of the same name.
//
// Page weight (30 Nov 2026): each merged figure lives in its own file, src/figs/merged/<name>.js, importing each step
// from the module that defines it. Page entries import those files directly (build.mjs, figureSource), so a page loads
// only the figures it shows. This file is the registry for src/figures.js (series.js, every figure).
import { resistanceSteps } from './merged/resistanceSteps.js';
import { rotor } from './merged/rotor.js';
import { losses } from './merged/losses.js';
import { powerAngle } from './merged/powerAngle.js';
import { redispatch } from './merged/redispatch.js';
import { breakEven } from './merged/breakEven.js';
import { frequency } from './merged/frequency.js';
import { merit } from './merged/merit.js';
import { spectrum } from './merged/spectrum.js';
import { windPower } from './merged/windPower.js';
import { cannibal } from './merged/cannibal.js';
import { billWorld } from './merged/billWorld.js';
import { coreLoss } from './merged/coreLoss.js';
import { windings } from './merged/windings.js';
import { sankey } from './merged/sankey.js';

export const FIGS = { resistance: resistanceSteps, rotor, losses, powerAngle, redispatch, breakEven, frequency, merit, spectrum, windPower, cannibal, billWorld, coreLoss, windings, sankey };
