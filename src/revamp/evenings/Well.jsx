import Serial from './Serial.jsx';
import { WELL } from './serialLog.js';
import { well, pilot } from './tales/well/index.js';
import * as artwork from './art/well.js';

const tale = {
  id: WELL,
  nights: well,
  pilot,
  artwork,
  intro:
    'Two families own the same well. Both were promised the first bucket. Keep track of the promises and help Jaddah remember what happened.',
  closing: 'The two palms',
};
export default function Well(props) {
  return <Serial {...props} tale={tale} />;
}
