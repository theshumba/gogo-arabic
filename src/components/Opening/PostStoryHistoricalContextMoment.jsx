import {POST_STORY_HISTORICAL_CONTEXT} from '../../data/oasis/postStoryHistoricalContext.js';
export default function PostStoryHistoricalContextMoment({world}) {
  const context=POST_STORY_HISTORICAL_CONTEXT[world];
  if(!context)return null;
  return <details><summary>About {context.city}</summary><p>Inspired by {context.inspiration}. The neighbourhood and people are imagined. Arabic practice uses present-day formal Arabic.</p><a href={context.sourceURL} target="_blank" rel="noopener noreferrer">Historical source</a></details>;
}
