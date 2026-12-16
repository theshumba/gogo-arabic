import oas1 from './stories/oas-1.js';
import oas2 from './stories/oas-2.js';
import oas3 from './stories/oas-3.js';
import oas4 from './stories/oas-4.js';
import oas5 from './stories/oas-5.js';
import oas6 from './stories/oas-6.js';
export const stories = [oas1, oas2, oas3, oas4, oas5, oas6];
export const catalogue = new Map(stories.map((w) => [w.id, w]));
