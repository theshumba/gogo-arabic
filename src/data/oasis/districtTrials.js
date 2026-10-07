import { DISTRICT } from '../../../experiments/five/shared/data.js';
import { GROVE_DISTRICT } from './groveCurriculum.js';
import { SPRING_DISTRICT } from './springCurriculum.js';
export const NATIVE_TRIALS = {
  village: { ...DISTRICT, fact: 'roadOpen', gate: 'delivered' },
  groves: { ...GROVE_DISTRICT, fact: 'grovesPassed', gate: 'roadOpen', title: 'Omar’s Groves trial', label: 'Groves', after: 'The Groves trial is complete. Follow the water channel east to the Spring. You can visit the Groves and Spring in either order, and return to your work and visits.' },
  spring: { ...SPRING_DISTRICT, fact: 'springPassed', gate: 'roadOpen', title: 'Khadija’s Spring trial', label: 'Spring', after: 'The Spring trial is complete. Khadija remembers it. Return to the Groves and your earlier visits whenever you wish. The connected Souk is still being built.' },
};
