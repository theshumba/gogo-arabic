import{PALACE_ARRIVAL_LINES as arrival}from'./palaceArrivalLines.js';
import{PALACE_CHANCERY_LINES as chancery}from'./palaceChanceryLines.js';
import{PALACE_GALLERY_LINES as gallery}from'./palaceGalleryLines.js';
import{PALACE_GARDENS_LINES as gardens}from'./palaceGardensLines.js';
import{PALACE_COUNCIL_LINES as council}from'./palaceCouncilLines.js';
import{PALACE_AUDIENCE_LINES as audience}from'./palaceAudienceLines.js';
export const PALACE_SCHOLAR_RECAPS=[
{id:'arrival',map:'palaceScholarRoom',object:'palaceScholar-arrival-card',prompt:'psArrivalPrompt',answer:'psArrivalRight',choices:['psArrivalRight','psArrivalOther'],words:["palaceArrivalPetition", "palaceArrivalSummary", "dalil"]},
{id:'chancery',map:'palaceScholarRoom',object:'palaceScholar-chancery-card',prompt:'psChanceryPrompt',answer:'psChanceryRight',choices:['psChanceryRight','psChanceryOther'],words:["palaceChanceryDraft", "tasheeh", "waraqa"]},
{id:'gallery',map:'palaceScholarRoom',object:'palaceScholar-gallery-card',prompt:'psGalleryPrompt',answer:'psGalleryRight',choices:['psGalleryRight','psGalleryOther'],words:["palaceGalleryComparison", "palaceGalleryAccuracy", "dalil"]},
{id:'gardens',map:'palaceScholarRoom',object:'palaceScholar-gardens-card',prompt:'psGardensPrompt',answer:'psGardensRight',choices:['psGardensRight','psGardensOther'],words:["palaceGardensInspection", "palaceGardensWatering", "dalil"]},
{id:'council',map:'palaceScholarRoom',object:'palaceScholar-council-card',prompt:'psCouncilPrompt',answer:'psCouncilRight',choices:['psCouncilRight','psCouncilOther'],words:["palaceCouncilClaim", "qarar", "palaceCouncilCommitment"]},
{id:'audience',map:'palaceScholarRoom',object:'palaceScholar-audience-card',prompt:'psAudiencePrompt',answer:'psAudienceRight',choices:['psAudienceRight','psAudienceOther'],words:["palaceAudienceSkill", "palaceAudiencePractice", "palaceAudienceOutcome"]}
];
export const PALACE_SCHOLAR_LINES={
'psArrivalPrompt':{...arrival['paEvidenceQuestion'],source:'Frozen Palace Arrival model paEvidenceQuestion; exact Arabic/English reuse, native review pending.'},
'psArrivalRight':{...arrival['paEvidence'],source:'Frozen Palace Arrival model paEvidence; exact Arabic/English reuse, native review pending.'},
'psArrivalOther':{...arrival['paGuessEvidence'],source:'Frozen Palace Arrival model paGuessEvidence; exact Arabic/English reuse, native review pending.'},
'psChanceryPrompt':{...chancery['pcKeepQuestion'],source:'Frozen Palace Chancery model pcKeepQuestion; exact Arabic/English reuse, native review pending.'},
'psChanceryRight':{...chancery['pcKeepOriginal'],source:'Frozen Palace Chancery model pcKeepOriginal; exact Arabic/English reuse, native review pending.'},
'psChanceryOther':{...chancery['pcEraseOriginal'],source:'Frozen Palace Chancery model pcEraseOriginal; exact Arabic/English reuse, native review pending.'},
'psGalleryPrompt':{...gallery['pgEvidenceQuestion'],source:'Frozen Palace Gallery model pgEvidenceQuestion; exact Arabic/English reuse, native review pending.'},
'psGalleryRight':{...gallery['pgEvidence'],source:'Frozen Palace Gallery model pgEvidence; exact Arabic/English reuse, native review pending.'},
'psGalleryOther':{...gallery['pgGuess'],source:'Frozen Palace Gallery model pgGuess; exact Arabic/English reuse, native review pending.'},
'psGardensPrompt':{...gardens['pgaReviewQuestion'],source:'Frozen Palace Gardens model pgaReviewQuestion; exact Arabic/English reuse, native review pending.'},
'psGardensRight':{...gardens['pgaEvidence'],source:'Frozen Palace Gardens model pgaEvidence; exact Arabic/English reuse, native review pending.'},
'psGardensOther':{...gardens['pgaWorkWrong'],source:'Frozen Palace Gardens model pgaWorkWrong; exact Arabic/English reuse, native review pending.'},
'psCouncilPrompt':{...council['pcReportQuestion'],source:'Frozen Palace Council model pcReportQuestion; exact Arabic/English reuse, native review pending.'},
'psCouncilRight':{...council['pcReport'],source:'Frozen Palace Council model pcReport; exact Arabic/English reuse, native review pending.'},
'psCouncilOther':{...council['pcReportWrong'],source:'Frozen Palace Council model pcReportWrong; exact Arabic/English reuse, native review pending.'},
'psAudiencePrompt':{...audience['paSkillQuestion'],source:'Frozen Palace Audience model paSkillQuestion; exact Arabic/English reuse, native review pending.'},
'psAudienceRight':{...audience['paUnassessed'],source:'Frozen Palace Audience model paUnassessed; exact Arabic/English reuse, native review pending.'},
'psAudienceOther':{...audience['paCertified'],source:'Frozen Palace Audience model paCertified; exact Arabic/English reuse, native review pending.'}
};
export const palaceScholarLine=id=>PALACE_SCHOLAR_LINES[id];
