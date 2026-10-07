import { SOUK_DISTRICT } from './soukCurriculum.js';
import { DISTRICT } from '../../../experiments/five/shared/data.js';
import { GROVE_DISTRICT } from './groveCurriculum.js';
import { SPRING_DISTRICT } from './springCurriculum.js';
import { SCHOLARS_DISTRICT } from './scholarsCurriculum.js';
export const NATIVE_TRIALS = {
  scholars:{...SCHOLARS_DISTRICT,fact:'scholarsPassed',requires:['soukPassed'],gate:'roadOpen',title:'Ibrahim’s Scholars’ Quarter trial',label:'Quarter',after:'The Quarter word trial is complete. Ibrahim remembers it. Return to Samira’s letter board, the catalogue and the town records whenever you wish.'},
  souk:{...SOUK_DISTRICT,fact:'soukPassed',requires:['grovesPassed','springPassed'],gate:'roadOpen',title:'Hassan’s Souk trial',label:'Souk',after:'The Souk trial is complete. Return to the traders and the shared meal. Follow the southern fountain lane to the Scholars’ courtyard. Samira’s school is left of the dome; Ibrahim’s library is on the right.'},
  village: { ...DISTRICT, fact: 'roadOpen', gate: 'delivered' },
  groves: { ...GROVE_DISTRICT, fact: 'grovesPassed', gate: 'roadOpen', title: 'Omar’s Groves trial', label: 'Groves', after: 'The Groves trial is complete. Follow the water channel east to the Spring. You can visit the Groves and Spring in either order, and return to your work and visits.' },
  spring: { ...SPRING_DISTRICT, fact: 'springPassed', gate: 'roadOpen', title: 'Khadija’s Spring trial', label: 'Spring', after: 'The Spring trial is complete. Khadija remembers it. Return to the Groves and your earlier visits whenever you wish. Finish both the Groves and Spring trials, then follow the farm’s northern lane or the reed banks’ southern lane to the Souk.' },
};

// Restoring a trial reopens its own teacher, without granting another district's pass.
export const NATIVE_TRIAL_MOMENTS = {
  village:{id:'tariq',map:'village'},
  groves:{id:'omar',activity:'grove-farmer',map:'datefarm',trial:true},
  spring:{id:'khadija',activity:'spring-healer',map:'springpool',trial:true},
  souk:{id:'hassan',activity:'souk-trader',map:'souksquare',trial:true},
  scholars:{id:'ibrahim',activity:'scholars-librarian',map:'ibrahimlibrary',trial:true},
};
