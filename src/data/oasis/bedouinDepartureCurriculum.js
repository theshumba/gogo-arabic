// Unregistered Departure development bank. Qualified/native review remains pending.
export const BEDOUIN_DEPARTURE_WORDS={
  "majlis": {
    "ar": "مَجْلِسٌ",
    "tr": "majlisun",
    "en": "council",
    "review": "pending-native-review",
    "icon": "camp-departure-council-frame",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  },
  "istidad": {
    "ar": "اِسْتِعْدَادٌ",
    "tr": "istiʕdādun",
    "en": "preparation",
    "review": "pending-native-review",
    "icon": "camp-departure-manifest-loaded",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  },
  "qarar": {
    "ar": "قَرَارٌ",
    "tr": "qarārun",
    "en": "decision",
    "review": "pending-native-review",
    "icon": "camp-departure-plan-agreed",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  },
  "rafiq": {
    "ar": "رَفِيقٌ",
    "tr": "rafīqun",
    "en": "companion",
    "review": "pending-native-review",
    "icon": "camp-departure-sequence-before",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  },
  "waad": {
    "ar": "وَعْدٌ",
    "tr": "waʕdun",
    "en": "promise",
    "review": "pending-native-review",
    "icon": "camp-departure-promise",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  },
  "huzma": {
    "ar": "حُزْمَةٌ",
    "tr": "ḥuzmatun",
    "en": "bundle",
    "review": "pending-native-review",
    "icon": "camp-departure-bundle-blue",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  },
  "tahmil": {
    "ar": "تَحْمِيلٌ",
    "tr": "taḥmīlun",
    "en": "loading",
    "review": "pending-native-review",
    "icon": "camp-departure-manifest-loaded",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  },
  "takhir": {
    "ar": "تَأْخِيرٌ",
    "tr": "taʔḵīrun",
    "en": "delay",
    "review": "pending-native-review",
    "icon": "camp-departure-plan-delayed",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  },
  "wijha": {
    "ar": "وِجْهَةٌ",
    "tr": "wijhatun",
    "en": "destination",
    "review": "pending-native-review",
    "icon": "camp-departure-destination-frame",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  },
  "rahil": {
    "ar": "رَحِيلٌ",
    "tr": "raḥīlun",
    "en": "departure",
    "review": "pending-native-review",
    "icon": "camp-departure-tomorrow",
    "source": "Inspected local Kaikki form/sense; docs/complete-game/bedouin-departure-content-draft.json",
    "teachingFormAdaptation": "No teaching-form change."
  }
};
export const BEDOUIN_DEPARTURE_DISTRICT={
  "id": "bedouin_camp:departure",
  "name": "Departure",
  "worldId": "bedouin_camp",
  "strong": 0.97,
  "words": [
    "majlis",
    "istidad",
    "qarar",
    "rafiq",
    "waad",
    "huzma",
    "tahmil",
    "takhir",
    "wijha",
    "rahil",
    "rihla",
    "ittifaq",
    "ghadan",
    "masafa",
    "jahiz",
    "khutta",
    "kis",
    "habl",
    "mawid",
    "risala"
  ]
};
export const BEDOUIN_DEPARTURE_STUDIES={
  "departurecircle": {
    "words": [
      "majlis",
      "qarar",
      "waad",
      "ittifaq",
      "khutta",
      "daftar",
      "raqam"
    ],
    "why": "Read the shared decision, promise and numbered plan in its notebook."
  },
  "packingroute": {
    "words": [
      "rafiq",
      "huzma",
      "tahmil",
      "kis",
      "habl",
      "ahmil",
      "awwalan"
    ],
    "why": "Describe the actual divided load, tied bags and first loading step."
  },
  "counciltent": {
    "words": [
      "takhir",
      "mawid",
      "risala",
      "kitab",
      "safha"
    ],
    "why": "Retell the changed time from the message and its supported plan page."
  },
  "maptent": {
    "words": [
      "wijha",
      "masafa",
      "rihla",
      "qabl",
      "baad",
      "yamin",
      "yasar",
      "akhtar"
    ],
    "why": "Compare the remembered ridge route with the distinct fictional destination and sequence."
  },
  "caravanstore": {
    "words": [
      "istidad",
      "jahiz",
      "khubz"
    ],
    "why": "Separate two loaded bundles from a bread reserve that is not ready yet."
  },
  "mountainroad": {
    "words": [
      "rahil",
      "ghadan",
      "sabahTime",
      "masa",
      "ams",
      "artah"
    ],
    "why": "Recount earlier work, the old morning decision and changed evening plan, then choose rest without a real-time wait."
  }
};
export const BEDOUIN_DEPARTURE_REGIONAL_WORDS=[...new Set(Object.values(BEDOUIN_DEPARTURE_STUDIES).flatMap(s=>s.words))];
