// The first ten exchanges in each district quote course dialogue verbatim.
// Contexts and destinations are new. Each pair contrasts a real part of the
// message, e.g. what has changed, which place, or whether work has started.
import { FARM_VILLAGE_LINES as orchard } from '../../../data/oasis/farmVillage.js';
import { PALACE_GARDENS_LINES as canopy } from '../../../data/oasis/palaceGardensLines.js';
import { COASTAL_DELIVERIES_LINES as salt } from '../../../data/oasis/coastalDeliveriesLines.js';
import { MOUNTAIN_SHELTER_LINES as crown } from '../../../data/oasis/mountainShelterLines.js';
import { COASTAL_BOATYARD_LINES as pearl } from '../../../data/oasis/coastalBoatyardLines.js';
import { MOUNTAIN_HEARTH_LINES as ember } from '../../../data/oasis/mountainHearthLines.js';
import { FARM_WORKSHOPS_LINES as harvest } from '../../../data/oasis/farmWorkshops.js';
import { MOUNTAIN_PASS_LINES as hollow } from '../../../data/oasis/mountainPassLines.js';
import { MOUNTAIN_WEATHER_LINES as sail } from '../../../data/oasis/mountainWeatherLines.js';
import { PALACE_CHANCERY_LINES as night } from '../../../data/oasis/palaceChanceryLines.js';
import { COASTAL_ARRIVAL_LINES as outer } from '../../../data/oasis/coastalArrivalLines.js';
import { COASTAL_TRAVEL_LINES as ring } from '../../../data/oasis/coastalTravelLines.js';

const sources = [
  orchard,
  canopy,
  salt,
  crown,
  pearl,
  ember,
  harvest,
  hollow,
  sail,
  night,
  outer,
  ring,
];
// The margin of each letter contains a detail only its author could know.
const requests = [
  `fvWash fvCarry|The baskets came back muddy. Offer to wash one.
fvSow fvCollect|Our early crop is in. Tell me you are sowing in the field.
fvCollect fvSow|The carrots are ready for the school meal. Say you collect them.
fvKitchen fvField|My sister works outdoors. Tell her you work in the kitchen.
fvTwo fvOne|I can see a basket in each of your hands. Confirm the count.
fvGrowerPlan fvCookPlan|Explain the grower’s two jobs, starting with washing the basket.
fvCookPlan fvGrowerPlan|Tell the cook what you collect and where you carry it.
fvMorning fvEvening|We need someone to work before lunch. Confirm your shift.
fvRest fvEvening|The children keep asking where you rest. Tell them you rest at home.
fvBegin fvCarry|Tell the new picker which job begins your day.`,
  `pgaWater pgaPaint|The seedlings are wilting. Tell the keeper what they need.
pgaEastClosed pgaWestClosed|Workers have blocked the east passage. Warn the visitors.
pgaWestOpen pgaEastOpen|Tell the ferry crew the west passage is clear.
pgaSeedlingsFirst pgaFountainFirst|Our new trees need the water first. Which task has priority?
pgaBoth pgaGuess|The first map is unreliable. Offer to inspect both passages.
pgaEqual pgaAllOne|We have two beds and two units of water. Share them equally.
pgaPause pgaContinueFountain|Turn the fountain off before watering. Relay the sequence.
pgaWestCorrection pgaEastCorrection|The east passage is closed. Announce where we will meet instead.
pgaEvidence pgaWorkWrong|Both passages checked, both beds watered. File the complete report.
pgaWaterPreference pgaQuietPreference|The landing is noisy but I want to be near water. State my preference.`,
  `cdOnePacket cdTwoPackets|Just one packet is going down to the salt quay. Confirm the load.
cdOriginalQuay cdOriginalHome|Find the first destination on the route sheet. It was the quay.
cdRelayFirst cdDeliverFirst|Our wrapper is fragile. Request a stop to inspect it before delivery.
cdCordSlipped cdWrapperWet|A loose cord is dangling from the packet. Tell the courier what happened.
cdContentsOne cdContentsLost|The seal is open. Confirm that the single document is still inside.
cdNowHome cdNowQuay|The recipient has gone home from the quay. Redirect the packet.
cdKeepOriginal cdEraseOriginal|We may need both records later. Tell the clerk what to retain.
cdReplaceWrapper cdReplaceCord|The wrapper is damp. Ask for a replacement and save the old one.
cdLabelQuay cdLabelHome|This new consignment goes to the receiving desk on the quay. Confirm the sticker.
cdReachedHome cdOnlyIntended|I just saw the packet on the table at home. Confirm the delivery.`,
  `wsAskBoth wsGuessBoth|Two visitors have arrived in the snow. Ask about their needs before choosing rooms.
wsDifferentNeeds wsIdenticalNeeds|One needs quiet and one needs storage. Explain how their requests differ.
wsWantQuiet wsWantDry|The last sled has gone. Ask for a quiet place to rest.
wsDryAccess wsWetBlocked|The road is open and the shelf is dry. Record both conditions.
wsAskFirst wsCheckWithoutAsking|The household is resting. Get permission before looking around.
wsTwoPanels wsAllPanels|Leave some cloth for tomorrow. Order two pieces and a patch.
wsTwoBoards wsAllBoards|The shelf needs two boards and four fasteners. Confirm the quantity.
wsCurtainCover wsTwoCurtains|Request a curtain and a cover for the draughty room.
wsReturnTools wsKeepTools|The next shift will need the tools. Say where you will put them.
wsBenchShelf wsTwoShelves|The visitors need a place to sit as well as a shelf. Give the plan.`,
  `cbHullAndSail cbOnlySail|Both boat and sail need attention. Describe the repair list.
cbAskCarpenter cbCutBeforeAsk|The measurements are hard to read. Consult the carpenter first.
cbFiniteKit cbWrongKit|I counted two pegs but only one plank. Identify the kit.
cbTwoPieces cbThreePieces|The old account calls for two pieces of cloth. Read back the number.
cbNotYet cbEverythingDone|The sail is still waiting for a stitch. Reply to the completion check.
cbMeasureTear cbUseOldOnly|The rip is wider now. Tell me what you will measure.
cbMeasuredThree cbMeasuredTwo|The new length needs three pieces of cloth. Update the order.
cbKeepBoth cbDiscardOld|We must be able to compare the accounts. File both versions.
cbMountedSail cbDidNotStitch|You have finished the stitching. Report that the sail is repaired.
cbAfterHull cbAfterCut|The measurement came after the boat repair and before cutting. Confirm the order.`,
  `htAskHomes htChooseAlone|Our potters share a kitchen. Find out what both households want tomorrow.
htTogether htAlone|The kiln crew make meal decisions together. Confirm the arrangement.
htLunch htBreakfast|My shift starts at noon. Order lunch for tomorrow.
htRestAfter htMoreWork|The tile tables are full. Ask for a rest once the work ends.
htSupper htBreakfastTogether|We are meeting over supper tomorrow. Repeat the plan.
htQuietMorning htMorningWork|We had a long night. Ask for a quiet morning.
htKeepRest htRemoveRest|The new rota still includes a break. Reassure the crew.
htNewPlan htOldPlan|Only the evening kitchen is free. Arrange a meal for both households.
htFour htEight|Four people have a place at this table. Count the portions.
htHopeMeal htHopeHurry|Ask for a quiet meal in company, with time to talk.`,
  `fwCarryWheat fwCarryBoards|My cart is waiting outside the mill. Report a bag of wheat.
fwFromJoinery fwFromStore|Our new tray came from the carpenter. Say where you found it.
fwMillFirst fwJoinFirst|The grain goes to the mill first. Explain your first trip.
fwJoinWork fwMillWork|I can hear the carpenter at work. Say what comes next.
fwFlourDestination fwTrayDestination|The cook is waiting in the courtyard. Report your final flour delivery.
fwIPrepare fwIGrind|Volunteer to prepare the tray. The miller has the grain.
fwFlourReady fwTrayReady|The white sacks are full. Report that the flour is ready.
fwBeforeWheat fwAfterFlour|Say what you carry before the grinding begins.
fwAfterTray fwBeforeBoards|The joiner has finished. Tell me what you will take away.
fwCardMill fwCardJoinery|Choose milling for the morning shift.`,
  `wwWetWest wwWetEast|The stone is damp on the west side of the passage. Copy the observation.
wwFrostEast wwFrostWest|White frost is clinging to the east wall. Report the correct side.
wwNotCertain wwCertain|Can we promise tomorrow’s weather? Explain the uncertainty.
wsTomorrowNoon wsYesterdayNoon|Promise to return tomorrow at noon to look at the shelter.
wpJoinAccount wpIgnoreAccount|Combine the observation, both needs and our promise before leaving.
wpTogether wpAlone|The guides want a shared decision after everyone understands. Give that reply.
wpDifferentNeeds wpSameNeeds|The travellers asked for different things. Keep both requests in the message.
wpNoVisitorJourney wpInventArrival|There is no entry for their arrival yet. Tell the rail clerk.
wpConditionNotForecast wpGuaranteedForecast|A check before departure is required. Explain what that means for the weather.
wpOneBook wpTwoBooks|One log fits in the guide’s bag. Report what she will carry.`,
  `wwObservation wwExpectation|This is a fresh observation. Distinguish it from the old forecast.
wwAskVisitor wwChooseAlone|Our visitor read the sign twice. Ask what he understood.
wwBothWet wwBothClear|There is moisture on both sides of the screen. Send the report.
wwCovered wwOpen|Rain is gathering. Tell the crew we will take the covered way.
wwTwoStations wwOneStation|Compare the readings on both sides of the terrace.
wwFourVessels wwTwoVessels|There are four collecting vessels to inspect. Confirm how many.
wwReturnVessels wwAddWater|Return each vessel once you have read the gauge.
wwTwoNotes wwCopyOld|Keep the readings separate. Tell me you will write two notes.
wwCarryNotes wwCarryOld|Carry the two fresh observations to the desk. Confirm the load.
wwWaitNote wwInventNote|One page is blank. Explain that you will wait for the observer.`,
  `pcTwo pcSame|One letter goes to the library and the other to the garden. Confirm the addressees differ.
pcGardenAddress pcLibraryAddress|The second envelope belongs to the garden officer. Address it.
pcKeepAddresses pcChangeAddresses|The invitation time changed. Confirm both addresses stay the same.
pcClosing pcOpening|Choose a respectful closing for my letter.
pcOrder pcWrongOrder|Tell the apprentice where the body belongs between the greeting and the closing.
pcGardenEvening pcGardenMorning|We can discuss the garden plan only after work. Send an evening invitation.
pcTwoAttachments pcOneAttachment|Two enclosures go in the second envelope. Confirm the count.
pcGardenReceipt pcLibraryReceipt|Acknowledge the garden letter with both enclosures.
pcReceiptOnly pcMeetingDone|The letter has arrived. Make clear the meeting is still ahead.
pcSummary pcSummaryWrong|Both letters have gone to their separate destinations. File the summary.`,
  `caAtLookout caAtQuay|The sailor is checking the lighthouse. Tell me where to find him.
caShipEvening caShipMorning|The ship arrived yesterday after dark. Record the time.
caTwoUnloaded caOneUnloaded|There are two fresh crate marks on the slip. Confirm how many were unloaded.
caAskKeeper caMoveWithoutRecord|We have no record yet. Ask the storehouse keeper before moving the cargo.
caBothWarehouse caBothCourt|Both crates must go under cover. Choose the storehouse.
caSecondCrate caFirstCrate|The second crate is nearest the trolley. Say which you will carry.
caSecondToCourt caSecondToWarehouse|The porter now needs the second crate in the travellers’ court. Update the destination.
caOnlySecond caBothChanged|Only crate two has a different address. Confirm the change.
caDeliveredFirstWarehouse caDeliveredFirstCourt|I signed for the first crate at the storehouse. Report its delivery.
caCheckBefore caCheckAfter|Promise to read the record before the next journey.`,
  `ctAskGuide ctGoWithout|The gallery route is new to us. Ask about it before setting out.
ctKeepOriginal ctDiscardOriginal|Leave the correction next to the first route plan. Explain your filing choice.
ctFirstHome ctFirstCourt|We should call at the house before visiting the court. Name the first stop.
ctOldRouteCourt ctOldRouteHome|Read out the earlier route from the courtyard to the house.
ctReachedCourt ctReachedHome|Our first visit ended in the court. Record the arrival.
ctEvening ctOldMorning|The captain met us yesterday evening. State when the meeting took place.
ctFirstFixed ctUndoFirst|We have completed the first visit. Explain which destination changed.
ctReachedLogbook ctOnlyPlanned|You are in the logbook room. Confirm you arrived after the correction.
ctHomeThenLogbook ctCourtThenLogbook|The new route began at home and ended among the logbooks. Confirm the order.
ctAfterFirst ctBeforeFirst|The correction came after the first call. Say when you made it.`,
];
export const conversations = requests.map((batch, c) =>
  batch.split('\n').map((line) => {
    const [keys, prompt] = line.split('|');
    return { prompt, options: keys.split(' ').map((id) => ({ ...sources[c][id], id })) };
  })
);
