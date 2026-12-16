// A second selection for the kitchen garden, in the same format as nursery.js.
// Utah State University Extension supplies the cultivar references below.
// The individual selection notes correspond to game rules. All seasons,
// growing times and bonuses are tuned for the seven-day game seasons.
export const marketSeeds = {
  // Broccoli, cabbage, cauliflower and kohlrabi
  // https://extension.usu.edu/vegetableguide/brassica/varietal-selection
  Broccoli: [
    ['Packman', 3, 0, 'Rain'],
    ['Emerald Crown', 4, 2, 'Compost'],
    ['Hallmark', 4, 3, 'Mulch'],
    ['Marathon', 5, 3, 'Glass'],
    ['Premium Crop', 4, 0, 'Shade'],
    ['Gypsy', 3, 2, 'Canal'],
  ],
  Cabbage: [
    ['Bronco', 4, 0, 'Mulch'],
    ['Caraflex', 4, 2, 'Canal'],
    ['Quisto', 5, 2, 'Compost'],
    ['Cairo', 5, 2, 'Rain'],
    ['Rendero', 5, 3, 'Glass'],
    ['Surprise', 4, 1, 'Shade'],
  ],
  Cauliflower: [
    ['Whistler', 4, 0, 'Canal'],
    ['Freedom', 4, 2, 'Shade'],
    ['Minuteman', 4, 0, 'Glass'],
    ['Denali', 5, 3, 'Compost'],
    ['Hermon', 5, 2, 'Mulch'],
    ['Synergy', 5, 3, 'Rain'],
    // Cheddar and Snow Crown
    // https://extension.usu.edu/yardandgarden/research/recommended-vegetable-varieties-for-northern-utah
    ['Cheddar', 5, 2, 'Canal'],
    ['Snow Crown', 3, 0, 'Compost'],
  ],
  Kohlrabi: [
    ['Kolibri', 3, 0, 'Canal'],
    ['Kongo', 4, 2, 'Shade'],
    ['Konan', 3, 2, 'Mulch'],
  ],
  // Lettuce, spinach and chard
  // https://extension.usu.edu/vegetableguide/leafy-greens/varieties
  Lettuce: [
    ['Carmona', 3, 0, 'Shade'],
    ['Adriana', 2, 0, 'Rain'],
    ['Rex', 3, 1, 'Canal'],
    ['Optima', 3, 2, 'Compost'],
    ['Speckles', 3, 2, 'Mulch'],
    ['Salvius', 3, 0, 'Canal'],
    ['Winter Density', 4, 3, 'Glass'],
    ['Crispino', 4, 1, 'Shade'],
    ['Revolution', 3, 1, 'Mulch'],
    ['Tango', 2, 2, 'Rain'],
    // Buttercrunch and Red Sails
    // https://extension.usu.edu/yardandgarden/research/recommended-vegetable-varieties-for-northern-utah
    ['Buttercrunch', 3, 0, 'Glass'],
    ['Red Sails', 2, 1, 'Shade'],
  ],
  Spinach: [
    ['Bloomsdale', 3, 0, 'Mulch'],
    ['Regiment', 4, 2, 'Rain'],
    ['Space', 3, 3, 'Compost'],
    ['Renegade', 3, 2, 'Canal'],
    ['Emperor', 2, 1, 'Shade'],
  ],
  Chard: [
    ['Bright Lights', 4, 1, 'Canal'],
    ['Fordhook Giant', 5, 0, 'Compost'],
    ['Oriole', 3, 2, 'Mulch'],
  ],
  // Parsnips, radishes and turnips
  // https://extension.usu.edu/vegetableguide/root-crops/varietal-selection
  Parsnip: [
    ['Albion', 4, 2, 'Rain'],
    ['Pacific', 4, 1, 'Mulch'],
    ['Javelin', 5, 3, 'Canal'],
    ['All American', 5, 2, 'Compost'],
  ],
  Radish: [
    ['Sparkler', 2, 0, 'Rain'],
    ['Champion', 3, 1, 'Shade'],
    ['Whitella', 3, 2, 'Mulch'],
    ['Cherry Belle', 2, 0, 'Canal'],
    ['Crunchy Crimson', 3, 3, 'Glass'],
  ],
  Turnip: [
    ['Bella Luna', 3, 1, 'Canal'],
    ['Royal Crown', 4, 2, 'Compost'],
    ['White Lady', 3, 0, 'Mulch'],
    ['Shogoin', 4, 3, 'Rain'],
  ],
  // Cucumbers, cantaloupes, pumpkins and watermelons
  // https://extension.usu.edu/vegetableguide/cucurbits/varietal-selection
  Cucumber: [
    ['Centurion', 4, 1, 'Mulch'],
    ['Meteor', 3, 0, 'Glass'],
    ['Diva', 3, 1, 'Canal'],
    ['Socrates', 4, 1, 'Glass'],
    ['Iznik', 4, 0, 'Compost'],
    ['Turbo', 3, 1, 'Bees'],
  ],
  Cantaloupe: [
    ['Trinity', 5, 1, 'Canal'],
    ['Anita', 4, 1, 'Bees'],
    ['Torreon', 5, 0, 'Glass'],
    ['Coronado', 5, 2, 'Compost'],
  ],
  Pumpkin: [
    ['Howden', 6, 2, 'Compost'],
    ['Autumn Gold', 5, 2, 'Bees'],
    ['Munchkin', 4, 1, 'Mulch'],
    ['Small Sugar', 5, 1, 'Canal'],
  ],
  Watermelon: [
    ['Jubilee', 6, 1, 'Canal'],
    ['Crimson Sweet', 5, 1, 'Mulch'],
    ['Sugar Baby', 4, 0, 'Glass'],
    ['Sentinel', 5, 1, 'Bees'],
    ['Starbrite', 6, 2, 'Compost'],
  ],
  // Onions
  // https://extension.usu.edu/vegetableguide/onion/varietal-selection
  Onion: [
    ['Redwing', 4, 2, 'Rain'],
    ['Crockett', 3, 1, 'Compost'],
    ['Charismatic', 4, 0, 'Canal'],
    ['Candy', 4, 1, 'Mulch'],
    ['Calibra', 4, 2, 'Shade'],
    ['Delgado', 5, 3, 'Mulch'],
    ['Granero', 5, 2, 'Rain'],
    ['Legend', 4, 2, 'Compost'],
    ['Maverick', 5, 1, 'Canal'],
    ['Mesquite', 4, 1, 'Glass'],
    ['Ranchero', 3, 0, 'Compost'],
    ['Sedona', 4, 0, 'Rain'],
    ['Swale', 5, 2, 'Mulch'],
    ['Vaquero', 4, 3, 'Glass'],
    ['Joaquin', 4, 1, 'Canal'],
  ],
  // Garlic, celery and leeks
  // https://extension.usu.edu/yardandgarden/research/recommended-vegetable-varieties-for-northern-utah
  Garlic: [
    ['Spanish Roja', 4, 2, 'Compost'],
    ['German Hardy', 5, 3, 'Mulch'],
  ],
  Celery: [
    ['Tendercrisp', 4, 2, 'Rain'],
    ['Conquistador', 3, 0, 'Canal'],
    ['Utah 52-70', 4, 0, 'Compost'],
  ],
  Leek: [['American Flag', 5, 3, 'Mulch']],
};
