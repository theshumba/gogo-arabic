// Context supports for exact-source nouns, not independent evidence of understanding.
// Abstract words need their spoken model and this context, not a picture alone.
const entries=[
 ['tansiq','passcourt','Three separate checks are arranged into one rehearsal.'],
 ['tawdih','passcouncil','The planner explains which of the two needs each stopping place serves.'],
 ['khulasa','passcourt','The linked account keeps the observation, both needs and the meeting time together.'],
 ['takid','passcourt','The coordinator checks that the agreed meeting time is the same in both accounts.'],
 ['istilam','passstation','The guide receives the route book from its supported place.'],
 ['mamarr','highpass','The stone path passes between the two sides of the mountain.'],
 ['ubur','highpass','The guide moves across the pass, rather than only pointing to it.'],
 ['marhala','passshelter','One of the three rehearsal stages is shown separately.'],
 ['mahatta','passstation','The guide station is a place to stop and receive the account.'],
 ['imkan','passcouncil','A possible onward plan remains open until its condition is checked.'],
 ['ihtimal','passcouncil','The forecast concerns a chance of changed weather, without a guarantee.'],
 ['mustaqbal','passlanding','The plan concerns a later time, after the present meeting.'],
 ['wusul','passstation','The guide reaches the station; checking its card is a separate action.'],
 ['masuliya','passcourt','The agreed task belongs to a particular person, rather than everyone attending.'],
 ['muhimma','passcourt','The route book names the task of checking the three stopping places.'],
 ['tawzi','passcourt','The planning cards assign different tasks to different people.'],
 ['maabar','highpass','The route board marks the place where the path crosses the pass.'],
 ['ruju','passstation','After the handover, the guide follows the route back to the meeting.'],
 ['khuruj','passshelter','The guide moves from inside a stopping place to outside it.'],
 ['dukhul','passshelter','The guide moves from outside a stopping place to inside it.'],
 ['suud','highpass','The path goes upward towards the higher stopping place.'],
 ['hudur','passcourt','The people are present at the meeting, before tasks are assigned.'],
 ['ikhtiyar','passcouncil','The planner chooses one of the two rehearsal orders.'],
 ['ajal','passcouncil','The planning card marks the latest time for an agreed task.'],
 ['mudda','passcouncil','The rehearsal takes a span of time between its start and finish.'],
 ['fajr','passlanding','The light begins to appear at the start of the day.'],
 ['ghurub','passlanding','The sun lowers beyond the mountain edge at the end of the day.'],
 ['ithbat','passstation','A recorded card check supports the report; arrival alone does not.'],
 ['mubadara','passcourt','Someone begins the agreed task instead of waiting for another person to start it.'],
 ['miad','passcouncil','The supported card records a time set for the meeting.'],
 ['qafila','passcourt','A travelling group follows the same route together.'],
 ['jadwal','passcouncil','The planning table puts several stops and times into a schedule.'],
 ['sabab','passcouncil','The separate rest and belongings needs explain why the stops were chosen.'],
 ['natija','passcouncil','The report shows what followed from the three completed checks.'],
 ['madkhal','passshelter','This is the opening used to enter the stopping place.'],
 ['makhraj','passshelter','This is the opening used to leave the stopping place.'],
 ['qaida','passcouncil','The rehearsal follows the rule that each arrival needs its own card check.'],
 ['hadaf','passcouncil','The plan aims to hand over an accurate linked account.'],
 ['iltizam','passcouncil','The guide keeps the agreed task and return plan.'],
];
export const MOUNTAIN_PASS_TEACHING=Object.fromEntries(entries.map(([id,map,context])=>[id,{
 map,context,icon:'pass-word-'+id,
 illustration:'scripts/build-mountain-pass-word-art.py',
 review:'pending-qualified-review',
 contextSupportOnly:true,
}]));
export const MOUNTAIN_PASS_WORD_ART=Object.fromEntries(entries.map(([id])=>[
 'pass-word-'+id,{w:32,h:24,original:'scripts/build-mountain-pass-word-art.py'},
]));
export function mountainPassTeachingDefinition(id,word){
 const teaching=Object.hasOwn(MOUNTAIN_PASS_TEACHING,id)?MOUNTAIN_PASS_TEACHING[id]:null;
 if(!word||!teaching)return null;
 return {...word,icon:teaching.icon,teachingContext:teaching.context};
}
