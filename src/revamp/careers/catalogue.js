import { food } from './stories/food.js';
import { gardens } from './stories/gardens.js';
import { makers } from './stories/makers.js';
import { scholars } from './stories/scholars.js';
import { travel } from './stories/travel.js';
import { community } from './stories/community.js';
export const chapters = [...food, ...gardens, ...makers, ...scholars, ...travel, ...community].map(
  ([title, open, turn, close, outcome, tool, capstone], id) => ({
    id,
    title,
    requests: [open, turn, close],
    outcome,
    tool,
    capstone,
  })
);
export const chapter = (job, spec) => chapters[job.index * 3 + spec];
