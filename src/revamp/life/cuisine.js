// Household measures and station sequences are game rules, not real kitchen
// instructions. The first ingredient is always the harvest a player brings.
// Recipes below specify their supporting ingredients, not random pairings.
import { bakerAndTea, sideList } from './recipes.js';
import { pantryPrices, entries } from './workshop.js';

const techniques = {
  Pot: ['Hearth', 'Prepare produce', 'Soften aromatics', 'Simmer', 'Ladle'],
  Braise: ['Hearth', 'Cut pieces', 'Warm spices', 'Cover the pot', 'Serve'],
  Steam: ['Hearth', 'Fill basket', 'Steam gently', 'Season', 'Serve'],
  Rice: ['Hearth', 'Rinse', 'Warm the pot', 'Absorb stock', 'Fluff'],
  Pan: ['Hearth', 'Slice', 'Warm the pan', 'Turn', 'Plate'],
  Pasta: ['Hearth', 'Make sauce', 'Cook pasta', 'Toss', 'Plate'],
  Grill: ['Hearth', 'Cut pieces', 'Brush', 'Turn over', 'Plate'],
  Roast: ['Hearth', 'Cut evenly', 'Season', 'Roast', 'Serve'],
  Soup: ['Hearth', 'Chop', 'Simmer', 'Blend', 'Ladle'],
  Mash: ['Hearth', 'Peel', 'Soften', 'Mash', 'Season'],
  Bread: ['Bakery', 'Mix', 'Knead', 'Rest dough', 'Bake'],
  Dough: ['Bakery', 'Mix', 'Roll', 'Fold', 'Bake'],
  Pie: ['Bakery', 'Roll crust', 'Fill', 'Crimp', 'Bake'],
  Cake: ['Bakery', 'Whisk', 'Fold', 'Fill tin', 'Bake'],
  Biscuit: ['Bakery', 'Cream', 'Mix', 'Shape', 'Bake'],
  Flatbread: ['Bakery', 'Knead', 'Roll', 'Top', 'Bake'],
  Pancake: ['Breakfast', 'Mix', 'Pour', 'Flip', 'Stack'],
  Eggs: ['Breakfast', 'Chop', 'Whisk', 'Cook', 'Fold'],
  Porridge: ['Breakfast', 'Measure', 'Simmer', 'Stir', 'Top'],
  Toast: ['Breakfast', 'Slice', 'Toast', 'Spread', 'Top'],
  Bowl: ['Breakfast', 'Prepare', 'Mix', 'Layer', 'Garnish'],
  Dip: ['Cold table', 'Prepare', 'Grind', 'Whisk', 'Spoon'],
  Salad: ['Cold table', 'Wash', 'Chop', 'Dress', 'Toss'],
  Sandwich: ['Cold table', 'Slice', 'Spread', 'Layer', 'Fold'],
  Sweet: ['Dessert', 'Measure', 'Stir', 'Thicken', 'Cool'],
  Frozen: ['Dessert', 'Blend', 'Chill', 'Churn', 'Scoop'],
  Roll: ['Dessert', 'Chop', 'Mix', 'Roll', 'Coat'],
  Jam: ['Preserves', 'Sort', 'Chop', 'Bubble', 'Spoon'],
  Chutney: ['Preserves', 'Chop', 'Warm spices', 'Reduce', 'Spoon'],
  Syrup: ['Preserves', 'Crush', 'Simmer', 'Strain', 'Pour'],
  Tea: ['Drinks', 'Warm pot', 'Steep', 'Strain', 'Pour'],
  Cooler: ['Drinks', 'Crush', 'Stir', 'Chill', 'Pour'],
  Juice: ['Drinks', 'Wash', 'Press', 'Strain', 'Pour'],
  Shake: ['Drinks', 'Cut', 'Blend', 'Chill', 'Pour'],
  Coffee: ['Drinks', 'Measure', 'Grind', 'Brew', 'Pour'],
};
export const cuisines = [...new Set(Object.values(techniques).map((seq) => seq[0]))];
export const sequence = (method) => techniques[method].slice(1);

// A recipe family has a common dough, dressing or broth. Each line after it
// pairs a particular harvest with the extra ingredients that go with it.
// "|" separates choices, "/" separates additional ingredients, "2*" means
// two measures. The short expressions avoid storing the same base hundreds
// of times. They expand into complete ingredient lists at the data boundary.
const families = [
  [
    'Bread',
    'loaf',
    '2*Flour/Yeast/Salt',
    'Walnut/Raisins|Olives/Rosemary|Sunflower seed/Flaxseed|Wheat/Sesame|Rye/Caraway|Pumpkin/Pumpkin seed|Spelt/Oat|Onion/Sage|Garlic/Olive oil|Potato/Thyme|Fig/Honey|Date/Almond',
  ],
  [
    'Bread',
    'breakfast rolls',
    'Flour/Milk/Yeast',
    'Orange/Cardamom|Cinnamon/Sugar|Dried apricot/Almond|Date/Butter|Apple/Cinnamon|Pecan/Honey|Sesame/Nigella|Pistachio/Rose water|Cranberry/Orange|Raisins/Butter',
  ],
  [
    'Bread',
    'seeded buns',
    'Flour/Yeast/Oil/Salt',
    'Sesame/Fennel seed|Brown rice/Flaxseed|Sunflower seed/Millet|Pumpkin seed/Oat|Chia/Barley|Almond/Lemon|Nigella/White sesame|Rye/Caraway|Basil/Tomato paste|Onion/Thyme',
  ],
  [
    'Bread',
    'focaccia',
    '2*Flour/Olive oil/Yeast',
    'Rosemary/Salt|Cherry tomato/Basil|Olives/Garlic|Potato/Red onion|Grape tomato/Oregano|Courgette/Thyme|Aubergine/Tomato|Sweet pepper/Olives|Red grape/Rosemary|Fig/Onion',
  ],
  [
    'Flatbread',
    'flatbread',
    'Flour/Salt/Olive oil',
    'Thyme/Sesame|Parsley/Cheese|Spinach/Onion|Onion/Sumac|Lentil/Cumin|Garlic/Coriander|Olives/Red pepper|Courgette/Mint|Pumpkin/Cheese|Sweetcorn/Chives|Potato/Cumin|Sesame/Nigella',
  ],
  [
    'Flatbread',
    'stuffed flatbread',
    'Flour/Yoghurt/Oil',
    'Potato/Onion|Cauliflower/Cumin|Radish/Coriander|Carrot/Ginger|Cheese/Mint|Spinach/Cheese|Garlic/Chives|Leek/Thyme|Pumpkin/Black pepper|Lentil/Parsley',
  ],
  [
    'Flatbread',
    'open pie',
    'Flour/Yeast/Olive oil',
    'Tomato/Cheese|Sweet pepper/Onion|Aubergine/Pine nut|Courgette/Cheese|Fig/Honey|Leek/Sage|Spinach/Sumac|Potato/Rosemary|Mushroom/Thyme|Tomato/Basil/Olives',
  ],
  [
    'Dough',
    'folded pastry',
    'Flour/Butter/Salt',
    'Leek/Cheese|Potato/Garden pea|Lentil/Cumin|Tomato/Olives|Chard/Onion|Sweetcorn/Red pepper|Sweet potato/Paprika|Spinach/Lemon|Cheese/Parsley|Pumpkin/Fennel seed',
  ],
  [
    'Dough',
    'breakfast twist',
    'Flour/Butter/Yeast',
    'Date/Cinnamon|Cocoa/Hazelnut|Orange/Almond|Lemon/Vanilla|Pistachio/Honey|Black sesame/Sugar|Apple/Walnut|Raisins/Cardamom|Strawberry/Cream|Coffee/Pecan',
  ],
  [
    'Pie',
    'galette',
    'Flour/Butter/Sugar',
    'Peach/Almond|Apricot/Vanilla|Plum/Walnut|Fig/Honey|Apple/Cinnamon|Pear/Cardamom|Cherry/Lemon|Strawberry/Orange|Blueberry/Lemon|Nectarine/Pistachio|Blackberry/Apple|Quince/Clove',
  ],
  [
    'Pie',
    'savoury tart',
    'Flour/Butter/Egg',
    'Leek/Thyme|Asparagus/Cheese|Onion/Thyme|Red onion/Olives|Tomato/Basil|Courgette/Parsley|Beetroot/Walnut|Kale/Cheese|Sweet potato/Sage|Broccoli/Cream|Spinach/Pine nut|Garden pea/Mint',
  ],
  [
    'Pie',
    'cream tart',
    'Flour/Butter/Cream',
    'Lemon/Vanilla|Lime/Coconut|Orange/Cardamom|Strawberry/Vanilla|Raspberry/Pistachio|Blueberry/Lemon|Pistachio/Rose water|Mango/Lime|Pineapple/Coconut|Banana/Cocoa|Kiwi/Orange|Coffee/Cocoa',
  ],
  [
    'Pie',
    'crumble',
    'Oat/Butter/Sugar',
    'Apple/Cinnamon|Pear/Almond|Plum/Ginger|Apricot/Pistachio|Peach/Pecan|Cherry/Hazelnut|Blueberry/Lemon|Blackberry/Apple|Raspberry/Peach|Fig/Walnut|Banana/Coconut|Mango/Lime',
  ],
  [
    'Cake',
    'yoghurt cake',
    'Flour/Yoghurt/Egg/Sugar',
    'Lemon/Vanilla|Orange/Cardamom|Lime/Coconut|Almond/Honey|Blueberry/Lemon|Cherry/Almond|Peach/Vanilla|Pistachio/Rose water|Apricot/Orange blossom water|Banana/Cinnamon|Walnut/Coffee|Fig/Almond',
  ],
  [
    'Cake',
    'traybake',
    'Flour/Egg/Butter/Sugar',
    'Carrot/Walnut|Date/Orange|Cocoa/Hazelnut|Banana/Pecan|Pumpkin/Cinnamon|Raspberry/Almond|Beetroot/Cocoa|Pear/Ginger|Apple/Raisins|Blackcurrant/Apple|Cherry/Coconut|Coffee/Cardamom',
  ],
  [
    'Cake',
    'muffins',
    'Flour/Egg/Milk/Baking powder',
    'Banana/Cocoa|Orange/Cranberry|Blueberry/Lemon|Apple/Cinnamon|Sweet potato/Ginger|Carrot/Orange|Date/Pecan|Raspberry/Vanilla|Courgette/Cheese|Sweetcorn/Chives|Spinach/Cheese|Cheese/Onion',
  ],
  [
    'Cake',
    'semolina cake',
    'Semolina/Yoghurt/Butter/Sugar',
    'Pistachio/Rose water|Almond/Orange blossom water|Coconut/Lime|Orange/Cinnamon|Date/Honey|Apricot/Almond|Lemon/Vanilla|Walnut/Cardamom|Saffron/Milk|Fig/Sesame',
  ],
  [
    'Cake',
    'sponge',
    'Flour/Egg/Sugar',
    'Strawberry/Cream|Lemon/Honey|Cocoa/Coffee|Orange/Vanilla|Almond/Apricot|Pineapple/Coconut|Passion fruit/Cream|Raspberry/Yoghurt|Mango/Cardamom|Cherry/Pistachio',
  ],
  [
    'Biscuit',
    'shortbread',
    'Flour/Butter/Sugar',
    'Pistachio/Rose water|Lemon/Vanilla|Orange/Cocoa|Sesame/Date|Almond/Orange blossom water|Ginger/Cinnamon|Coconut/Lime|Coffee/Cardamom|Walnut/Honey|Hazelnut/Cocoa|Black sesame/Vanilla|Saffron/Milk',
  ],
  [
    'Biscuit',
    'oat cookies',
    'Oat/Butter/Egg/Sugar',
    'Raisins/Cinnamon|Apple/Ginger|Banana/Walnut|Cranberry/Pecan|Date/Sesame|Apricot/Coconut|Peanut/Cocoa|Almond/Orange|Dried fig/Hazelnut|Sunflower seed/Flaxseed|Pumpkin seed/Honey|Carrot/Cinnamon',
  ],
  [
    'Biscuit',
    'savoury crackers',
    '2*Flour/Olive oil/Salt',
    'Sesame/Thyme|Olives/Oregano|Cheese/Black pepper|Nigella/Anise|Rosemary/Garlic|Black sesame/Chia|Sunflower seed/Rye|Pumpkin seed/Flaxseed|Cumin/Sesame|Paprika/Tomato paste|Rice flour/Sesame|Basil/Tomato',
  ],
  [
    'Biscuit',
    'filled biscuit',
    'Semolina/Butter/Flour',
    'Date/Cardamom|Pistachio/Rose water|Walnut/Cinnamon|Dried fig/Sesame|Dried apricot/Orange|Hazelnut/Cocoa|Almond/Orange blossom water|Coconut/Honey|Raisins/Anise|Peanut/Date',
  ],
  [
    'Pancake',
    'griddle cakes',
    'Flour/Egg/Milk',
    'Banana/Oat|Blueberry/Lemon|Apple/Cinnamon|Sweet potato/Ginger|Pumpkin/Honey|Raspberry/Vanilla|Cocoa/Orange|Date/Almond|Buckwheat/Pear|Cornflour/Sweetcorn|Courgette/Chives|Leek/Cheese',
  ],
  [
    'Pancake',
    'fritters',
    'Flour/Egg/Oil',
    'Courgette/Mint|Potato/Onion|Sweetcorn/Coriander|Pumpkin/Sage|Carrot/Cumin|Cauliflower/Parsley|Broccoli/Cheese|Spring onion/Sesame|Sweet potato/Paprika|Beetroot/Dill|Apple/Cinnamon|Banana/Coconut',
  ],
  [
    'Eggs',
    'omelette',
    '2*Egg/Butter',
    'Spinach/Cheese|Tomato/Spring onion|Chives/Parsley|Potato/Onion|Asparagus/Black pepper|Sweet pepper/Cumin|Aubergine/Tomato|Courgette/Mint|Cheese/Paprika|Leek/Thyme|Mushroom/Parsley|Basil/Tomato',
  ],
  [
    'Eggs',
    'baked eggs',
    'Egg/Tomato paste/Olive oil',
    'Red pepper/Onion|Spinach/Garlic|Chickpea/Cumin|Cheese/Parsley|Potato/Paprika|Aubergine/Paprika|Tomato/Cumin|Fava bean/Coriander|Leek/Black pepper|Courgette/Basil',
  ],
  [
    'Eggs',
    'breakfast scramble',
    'Egg/Milk/Oil',
    'Chives/Cheese|Onion/Tomato|Potato/Turmeric|Coriander/Cumin|Sweetcorn/Chives|Spring onion/Ginger|Kale/Black pepper|Asparagus/Lemon|Sweet pepper/Parsley|Broccoli/Cheese',
  ],
  [
    'Porridge',
    'oat porridge',
    'Oat/Milk',
    'Apple/Cinnamon|Banana/Honey|Date/Cardamom|Strawberry/Almond|Raspberry/Coconut|Blueberry/Vanilla|Pear/Walnut|Pumpkin/Cinnamon|Dried apricot/Pistachio|Fig/Honey|Cocoa/Hazelnut|Mango/Lime',
  ],
  [
    'Porridge',
    'breakfast grains',
    'Milk/Honey',
    'Rice/Cardamom|Barley/Date|Millet/Pistachio|Quinoa/Apple|Buckwheat/Blueberry|Wheat/Cinnamon|Semolina/Almond|Spelt/Raisins|Amaranth/Banana|Brown rice/Pear|Fonio/Mango|Teff/Cocoa',
  ],
  [
    'Toast',
    'on toast',
    'Bread/Olive oil',
    'Tomato/Basil|Cheese/Thyme|Egg/Chives|Aubergine/Tahini|Chickpea/Paprika|Spinach/Onion|Fig/Cheese|Cannellini bean/Garlic|Mushroom/Thyme|Olives/Tomato|Asparagus/Egg|Avocado/Lemon',
  ],
  [
    'Toast',
    'sweet toast',
    'Bread/Butter',
    'Banana/Cinnamon|Date/Honey|Fig/Walnut|Apple/Sugar|Pear/Almond|Strawberry/Cream|Raspberry/Vanilla|Apricot/Pistachio|Plum/Cinnamon|Peach/Honey',
  ],
  [
    'Bowl',
    'yoghurt bowl',
    'Yoghurt/Honey',
    'Fig/Walnut|Date/Almond|Pomegranate/Pistachio|Mango/Cardamom|Strawberry/Basil|Orange/Cinnamon|Blueberry/Oat|Apple/Pecan|Banana/Cocoa|Peach/Vanilla|Pear/Raisins|Dried apricot/Chia',
  ],
  [
    'Bowl',
    'overnight oats',
    'Oat/Yoghurt/Milk',
    'Banana/Peanut|Pear/Flaxseed|Carrot/Cinnamon|Date/Sesame|Blueberry/Almond|Apple/Walnut|Mango/Coconut|Raspberry/Chia|Strawberry/Vanilla|Apricot/Honey',
  ],
  [
    'Soup',
    'lentil soup',
    'Red lentil/Onion/Cumin',
    'Carrot/Ginger|Tomato/Parsley|Sweet potato/Coconut milk|Pumpkin/Turmeric|Spinach/Lemon|Garlic/Coriander|Leek/Potato|Courgette/Thyme|Chard/Paprika|Red pepper/Black pepper',
  ],
  [
    'Soup',
    'cream soup',
    'Onion/Milk/Butter',
    'Potato/Leek|Cauliflower/Black pepper|Carrot/Ginger|Pumpkin/Sage|Broccoli/Cheese|Spinach/Garlic|Tomato/Basil|Sweetcorn/Chives|Sweet potato/Cumin|Asparagus/Lemon|Celeriac/Parsley|Parsnip/Thyme',
  ],
  [
    'Soup',
    'white bean soup',
    'Cannellini bean/Garlic/Olive oil',
    'Kale/Tomato|Leek/Celery|Potato/Rosemary|Carrot/Onion|Spinach/Lemon|Sweet pepper/Paprika|Pumpkin/Thyme|Chard/Cumin|Courgette/Basil|Cabbage/Black pepper',
  ],
  [
    'Soup',
    'roast soup',
    'Onion/Olive oil/Black pepper',
    'Tomato/Garlic|Sweet potato/Paprika|Beetroot/Cumin|Carrot/Coriander|Aubergine/Tahini|Red pepper/Basil|Butternut squash/Sage|Parsnip/Apple|Pumpkin/Ginger|Cauliflower/Turmeric',
  ],
  [
    'Pot',
    'noodle broth',
    'Pasta/Spring onion/Ginger',
    'Spinach/Garlic|Mushroom/Sesame|Carrot/Coriander|Sweetcorn/Black pepper|Cabbage/Garlic|Egg/Sesame|Broccoli/Onion|Garden pea/Mint|Bok choy/Lime|Snow pea/Sesame',
  ],
  [
    'Pot',
    'vegetable broth',
    'Onion/Celery/Parsley',
    'Barley/Carrot|Potato/Leek|Tomato/Courgette|Turnip/Cabbage|Garden pea/Carrot|Sweetcorn/Potato|Lentil/Garlic|Spelt/Kale|Chickpea/Lemon|Cannellini bean/Thyme|Chard/Rice|Pumpkin/Millet',
  ],
  [
    'Pot',
    'tomato stew',
    'Tomato/Onion/Garlic',
    'Okra/Coriander|Green bean/Cinnamon|Potato/Paprika|Aubergine/Chickpea|Courgette/Mint|Lima bean/Cumin|Garden pea/Carrot|Lentil/Black pepper|Cauliflower/Turmeric|Cabbage/Dill|Chard/Bulgur|Pumpkin/Cinnamon',
  ],
  [
    'Braise',
    'chickpea stew',
    'Chickpea/Tomato paste/Onion',
    'Spinach/Cumin|Sweet potato/Coriander|Aubergine/Cinnamon|Courgette/Parsley|Carrot/Ginger|Pumpkin/Turmeric|Potato/Paprika|Kale/Lemon|Butternut squash/Apricot|Okra/Garlic',
  ],
  [
    'Braise',
    'vegetable tagine',
    'Onion/Cumin/Ginger/Olive oil',
    'Carrot/Olives|Pumpkin/Chickpea|Aubergine/Tomato|Potato/Lemon|Sweet potato/Dried apricot|Courgette/Garden pea|Cauliflower/Almond|Parsnip/Date|Artichoke/Lemon|Turnip/Carrot|Green bean/Tomato|Butternut squash/Raisins',
  ],
  [
    'Braise',
    'coconut curry',
    'Coconut milk/Ginger/Turmeric/Onion',
    'Sweet potato/Spinach|Cauliflower/Garden pea|Chickpea/Carrot|Lentil/Tomato|Pumpkin/Coriander|Potato/Green bean|Aubergine/Garlic|Okra/Tomato|Butternut squash/Lime|Spinach/Chickpea|Cabbage/Cumin|Jackfruit/Sweet pepper',
  ],
  [
    'Braise',
    'dal',
    'Cumin/Turmeric/Garlic/Onion',
    'Red lentil/Tomato|Green lentil/Carrot|Brown lentil/Spinach|Black lentil/Cream|Yellow lentil/Ginger|Yellow split pea/Lemon|Mung bean/Coriander|Chickpea/Tomato|Kidney bean/Butter|Pigeon pea/Ginger',
  ],
  [
    'Steam',
    'stuffed leaves',
    'Rice/Lemon/Parsley',
    'Cabbage/Tomato|Chard/Onion|Savoy cabbage/Carrot|Collard greens/Chickpea|Napa cabbage/Ginger|Kale/Red lentil|Red cabbage/Apple|Pointed cabbage/Dill|Mustard greens/Spring onion|White cabbage/Mint',
  ],
  [
    'Steam',
    'dumplings',
    'Flour/Salt/Spring onion',
    'Cabbage/Ginger|Pumpkin/Chives|Potato/Onion|Mushroom/Garlic|Sweetcorn/Carrot|Spinach/Cheese|Leek/Black pepper|Sweet potato/Sesame|Bok choy/Carrot|Garden pea/Coriander',
  ],
  [
    'Rice',
    'pilaf',
    'Rice/Onion/Butter',
    'Carrot/Raisins|Almond/Cardamom|Pistachio/Saffron|Spinach/Dill|Tomato/Chickpea|Sweetcorn/Garden pea|Aubergine/Cinnamon|Lentil/Cumin|Mushroom/Parsley|Pumpkin/Sage|Dried apricot/Pine nut|Fava bean/Dill',
  ],
  [
    'Rice',
    'spiced rice',
    'Basmati rice/Cardamom/Cinnamon/Onion',
    'Chickpea/Carrot|Cauliflower/Garden pea|Potato/Turmeric|Tomato/Coriander|Cashew/Raisins|Saffron/Almond|Lentil/Ginger|Sweet pepper/Cumin|Pumpkin/Clove|Green bean/Garlic|Date/Walnut|Aubergine/Pine nut',
  ],
  [
    'Rice',
    'risotto',
    'Arborio rice/Onion/Butter/Cheese',
    'Pumpkin/Sage|Asparagus/Lemon|Mushroom/Thyme|Tomato/Basil|Garden pea/Mint|Leek/Parsley|Butternut squash/Rosemary|Spinach/Garlic|Beetroot/Chives|Courgette/Lemon|Artichoke/Black pepper|Sweetcorn/Thyme',
  ],
  [
    'Rice',
    'bulgur pot',
    'Bulgur/Olive oil/Onion',
    'Tomato/Paprika|Aubergine/Cumin|Courgette/Chickpea|Red pepper/Parsley|Spinach/Dill|Lentil/Coriander|Carrot/Almond|Pumpkin/Chard|Mushroom/Garlic|Green bean/Tomato',
  ],
  [
    'Rice',
    'fried rice',
    'Rice/Egg/Oil/Spring onion',
    'Carrot/Garden pea|Sweetcorn/Cabbage|Mushroom/Ginger|Broccoli/Sesame|Pineapple/Cashew|Red pepper/Garlic|Spinach/Black pepper|Bok choy/Garlic|Edamame/Carrot|Snow pea/Chives',
  ],
  [
    'Pan',
    'hash',
    'Potato/Onion/Olive oil',
    'Tomato/Egg|Sweet pepper/Chives|Sweet potato/Paprika|Cabbage/Caraway|Leek/Parsley|Beetroot/Dill|Carrot/Cumin|Courgette/Garlic|Mushroom/Thyme|Chickpea/Spinach',
  ],
  [
    'Pan',
    'stir fry',
    'Garlic/Ginger/Oil',
    'Bok choy/Sesame|Cabbage/Spring onion|Broccoli/Carrot|Snow pea/Mushroom|Green bean/Peanut|Aubergine/Red pepper|Sweetcorn/Cashew|Spinach/Sesame|Edamame/Mushroom|Courgette/Onion|Snap pea/Carrot|Asparagus/Spring onion',
  ],
  [
    'Pan',
    'patties',
    'Egg/Onion/Bread',
    'Chickpea/Cumin|Cannellini bean/Parsley|Kidney bean/Paprika|Lentil/Coriander|Potato/Garden pea|Sweetcorn/Carrot|Courgette/Dill|Sweet potato/Black bean|Cauliflower/Garlic|Spinach/Cheese|Quinoa/Parsley|Pumpkin/Sage',
  ],
  [
    'Pan',
    'skillet',
    'Egg/Olive oil/Garlic',
    'Tomato/Cumin|Asparagus/Dill|Chard/Lemon|Green bean/Onion|Potato/Sweet pepper|Spinach/Cheese|Mushroom/Parsley|Courgette/Mint|Aubergine/Tomato|Sweetcorn/Paprika',
  ],
  [
    'Pasta',
    'tomato pasta',
    'Pasta/Tomato/Garlic/Olive oil',
    'Aubergine/Basil|Courgette/Olives|Red pepper/Parsley|Sweetcorn/Oregano|Spinach/Cheese|Lentil/Onion|Chickpea/Rosemary|Mushroom/Thyme|Broccoli/Lemon|Olives/Paprika',
  ],
  [
    'Pasta',
    'cream pasta',
    'Pasta/Cream/Black pepper',
    'Mushroom/Parsley|Leek/Cheese|Asparagus/Lemon|Pumpkin/Sage|Spinach/Garlic|Garden pea/Mint|Courgette/Basil|Broccoli/Cheese|Sweetcorn/Chives|Tomato/Oregano',
  ],
  [
    'Pasta',
    'pesto pasta',
    'Pasta/Garlic/Olive oil/Cheese',
    'Basil/Pine nut|Rocket/Walnut|Spinach/Almond|Parsley/Pistachio|Coriander/Cashew|Kale/Walnut|Mint/Garden pea|Red pepper/Almond|Tomato/Sunflower seed|Broccoli/Pumpkin seed',
  ],
  [
    'Grill',
    'skewers',
    'Olive oil/Lemon/Black pepper',
    'Courgette/Red onion|Aubergine/Tomato|Sweet pepper/Onion|Mushroom/Thyme|Pineapple/Paprika|Potato/Rosemary|Sweetcorn/Paprika|Cheese/Cherry tomato|Sweet potato/Cumin|Peach/Cheese',
  ],
  [
    'Roast',
    'tray roast',
    'Olive oil/Garlic/Salt',
    'Potato/Rosemary|Carrot/Thyme|Sweet potato/Paprika|Beetroot/Cumin|Parsnip/Honey|Pumpkin/Sage|Cauliflower/Turmeric|Cabbage/Caraway|Broccoli/Lemon|Aubergine/Onion|Courgette/Tomato|Butternut squash/Cinnamon',
  ],
  [
    'Roast',
    'gratin',
    'Milk/Butter/Cheese/Flour',
    'Potato/Garlic|Leek/Thyme|Cauliflower/Black pepper|Broccoli/Onion|Pumpkin/Sage|Courgette/Basil|Sweet potato/Rosemary|Asparagus/Parsley|Celeriac/Thyme|Spinach/Leek',
  ],
  [
    'Roast',
    'stuffed bake',
    'Rice/Tomato paste/Onion',
    'Sweet pepper/Parsley|Courgette/Dill|Aubergine/Chickpea|Tomato/Pine nut|Onion/Sumac|Acorn squash/Walnut|Pumpkin/Carrot|Marrow/Lentil|Red pepper/Olives|Butternut squash/Cranberry',
  ],
  [
    'Mash',
    'mash',
    'Butter/Milk',
    'Potato/Chives|Sweet potato/Cinnamon|Carrot/Cumin|Swede/Carrot|Parsnip/Thyme|Celeriac/Garlic|Pumpkin/Sage|Cauliflower/Black pepper|Turnip/Potato|Garden pea/Mint|Butternut squash/Ginger|Purple potato/Rosemary',
  ],
  [
    'Mash',
    'bean purée',
    'Olive oil/Lemon/Garlic',
    'Cannellini bean/Thyme|Chickpea/Paprika|Fava bean/Cumin|Lima bean/Parsley|Garden pea/Mint|Black bean/Coriander|Red lentil/Turmeric|Edamame/Sesame|Yellow split pea/Onion|Kidney bean/Cumin',
  ],
  [
    'Salad',
    'garden salad',
    'Olive oil/Lemon/Salt',
    'Cucumber/Tomato|Radish/Mint|Rocket/Parsley|Cabbage/Dill|Sweet pepper/Red onion|Beetroot/Carrot|Courgette/Basil|Watercress/Orange|Celery/Apple|Spinach/Pomegranate|Lettuce/Cucumber|Spring onion/Tomato',
  ],
  [
    'Salad',
    'grain salad',
    'Bulgur/Parsley/Olive oil/Lemon',
    'Tomato/Mint|Pomegranate/Walnut|Red pepper/Chickpea|Cucumber/Dill|Aubergine/Red onion|Beetroot/Pumpkin seed|Green bean/Basil|Carrot/Cumin|Courgette/Sumac|Florence fennel/Orange',
  ],
  [
    'Salad',
    'chickpea salad',
    'Chickpea/Olive oil/Parsley',
    'Tomato/Cucumber|Sweet pepper/Onion|Carrot/Cumin|Spinach/Lemon|Radish/Chives|Pumpkin seed/Beetroot|Olives/Cheese|Celery/Dill|Sweetcorn/Paprika|Rocket/Pomegranate|Aubergine/Tahini|Courgette/Mint',
  ],
  [
    'Salad',
    'potato salad',
    'Potato/Olive oil/Lemon',
    'Dill/Cucumber|Egg/Chives|Onion/Sumac|Radish/Parsley|Green bean/Olives|Celery/Apple|Beetroot/Dill|Garden pea/Mint|Sweetcorn/Paprika|Spinach/Garlic',
  ],
  [
    'Salad',
    'slaw',
    'Cabbage/Carrot/Lemon',
    'Apple/Walnut|Coriander/Lime|Red cabbage/Sesame|Pineapple/Mint|Raisins/Yoghurt|Orange/Sunflower seed|Radish/Spring onion|Mango/Ginger|Beetroot/Parsley|Florence fennel/Dill',
  ],
  [
    'Salad',
    'fruit cup',
    'Orange/Mint',
    'Strawberry/Kiwi|Mango/Pineapple|Apple/Pear|Pomegranate/Date|Banana/Coconut|Watermelon/Cucumber|Honeydew melon/Red grape|Peach/Blueberry|Apricot/Plum|Fig/Walnut|Guava/Lime|Raspberry/Blackberry',
  ],
  [
    'Salad',
    'quinoa bowl',
    'Quinoa/Lemon/Olive oil',
    'Chickpea/Cucumber|Tomato/Parsley|Sweetcorn/Black bean|Sweet potato/Pumpkin seed|Beetroot/Spinach|Carrot/Almond|Avocado/Lime|Mango/Red pepper|Broccoli/Sesame|Pomegranate/Mint',
  ],
  [
    'Salad',
    'bread salad',
    'Bread/Olive oil/Lemon',
    'Tomato/Basil|Cucumber/Mint|Radish/Sumac|Red pepper/Olives|Rocket/Cheese|Aubergine/Pine nut|Cherry tomato/Red onion|Watercress/Orange|Pomegranate/Parsley|Peach/Cucumber',
  ],
  [
    'Dip',
    'hummus',
    'Chickpea/Tahini/Lemon/Garlic',
    'Beetroot/Cumin|Sweet pepper/Paprika|Carrot/Ginger|Pumpkin/Cinnamon|Spinach/Parsley|Aubergine/Sumac|Olives/Thyme|Basil/Pine nut|Coriander/Lime|Sweet potato/Cumin|Tomato paste/Paprika|Fava bean/Parsley',
  ],
  [
    'Dip',
    'yoghurt dip',
    'Yoghurt/Garlic/Salt',
    'Cucumber/Mint|Beetroot/Dill|Carrot/Cumin|Aubergine/Olive oil|Spinach/Walnut|Radish/Chives|Courgette/Parsley|Red pepper/Paprika|Tomato/Coriander|Sweetcorn/Black pepper',
  ],
  [
    'Dip',
    'spread',
    'Olive oil/Garlic',
    'Aubergine/Pomegranate molasses|Red pepper/Walnut|Olives/Lemon|Tomato/Basil|Carrot/Tahini|Mushroom/Thyme|Pumpkin/Cumin|Courgette/Mint|Chickpea/Parsley|Cannellini bean/Rosemary',
  ],
  [
    'Sandwich',
    'wrap',
    'Bread/Yoghurt/Lemon',
    'Chickpea/Cumin|Aubergine/Tahini|Potato/Parsley|Cheese/Cucumber|Spinach/Onion|Mushroom/Thyme|Sweet pepper/Olives|Egg/Dill|Tomato/Mint|Black bean/Sweetcorn',
  ],
  [
    'Sandwich',
    'sandwich',
    'Bread/Butter',
    'Cucumber/Dill|Cheese/Tomato|Egg/Cress|Banana/Peanut|Tomato/Basil|Avocado/Lime|Spinach/Cheese|Onion/Chives|Pear/Walnut|Mushroom/Parsley',
  ],
  [
    'Sweet',
    'milk pudding',
    'Milk/Cornflour/Sugar',
    'Cardamom/Pistachio|Rose water/Almond|Orange blossom water/Coconut|Cocoa/Hazelnut|Coffee/Vanilla|Mango/Lime|Date/Walnut|Orange/Cinnamon|Strawberry/Cream|Saffron/Almond|Banana/Honey|Passion fruit/Coconut',
  ],
  [
    'Sweet',
    'rice pudding',
    'Rice/Milk/Sugar',
    'Cinnamon/Raisins|Pistachio/Rose water|Almond/Cardamom|Mango/Coconut milk|Date/Saffron|Apple/Vanilla|Orange/Cocoa|Fig/Walnut|Pear/Honey|Apricot/Coconut',
  ],
  [
    'Sweet',
    'compote',
    'Sugar/Lemon',
    'Apple/Cinnamon|Pear/Ginger|Apricot/Vanilla|Plum/Cardamom|Peach/Orange|Blueberry/Apple|Strawberry/Mint|Cherry/Almond|Fig/Honey|Quince/Clove|Cranberry/Orange|Blackberry/Pear',
  ],
  [
    'Sweet',
    'semolina pudding',
    'Semolina/Milk/Butter',
    'Date/Honey|Saffron/Pistachio|Orange/Almond|Coconut/Cardamom|Fig/Walnut|Cinnamon/Raisins|Apricot/Orange blossom water|Cocoa/Hazelnut|Banana/Vanilla|Rose water/Sugar',
  ],
  [
    'Frozen',
    'ice cream',
    'Milk/Cream/Sugar',
    'Pistachio/Rose water|Coffee/Cardamom|Cocoa/Hazelnut|Mango/Lime|Strawberry/Vanilla|Mint/Cocoa|Banana/Walnut|Coconut/Pineapple|Cherry/Almond|Raspberry/Lemon|Date/Tahini|Saffron/Pistachio',
  ],
  [
    'Frozen',
    'fruit ice',
    'Sugar/2*Lime',
    'Watermelon/Mint|Pineapple/Coconut|Mango/Passion fruit|Strawberry/Basil|Raspberry/Orange|Peach/Ginger|Blackberry/Apple|Lemon/Mint|Pomegranate/Rose water|Guava/Pineapple|Pear/Kiwi|Lychee/Raspberry',
  ],
  [
    'Frozen',
    'frozen yoghurt',
    'Yoghurt/Honey/Lemon',
    'Strawberry/Vanilla|Blackberry/Apple|Peach/Almond|Mango/Coconut|Pineapple/Mint|Banana/Cocoa|Cherry/Pistachio|Apricot/Ginger|Blueberry/Orange|Raspberry/Lime',
  ],
  [
    'Roll',
    'date bites',
    'Date/Oat',
    'Almond/Coconut|Pistachio/Orange blossom water|Walnut/Cinnamon|Sesame/Tahini|Peanut/Cocoa|Cashew/Cardamom|Dried apricot/Orange|Hazelnut/Coffee|Pumpkin seed/Sunflower seed|Dried fig/Anise|Coconut/Lime|Pecan/Vanilla',
  ],
  [
    'Roll',
    'nut clusters',
    'Honey/Sesame',
    'Almond/Cinnamon|Pecan/Oat|Pistachio/Rose water|Walnut/Raisins|Cashew/Cardamom|Peanut/Coconut|Hazelnut/Cocoa|Macadamia/Coconut|Pine nut/Orange|Brazil nut/Date',
  ],
  [
    'Jam',
    'jam',
    '2*Sugar/Lemon',
    'Strawberry/Vanilla|Apricot/Almond|Plum/Cinnamon|Peach/Ginger|Blackberry/Apple|Raspberry/Rose water|Fig/Cardamom|Orange/Clove|Pear/Ginger|Cherry/Orange|Blueberry/Lime|Mango/Passion fruit',
  ],
  [
    'Jam',
    'fruit butter',
    '2*Apple/Sugar',
    'Pear/Cinnamon|Peach/Vanilla|Plum/Ginger|Pumpkin/Cinnamon|Fig/Cardamom|Dried apricot/Clove|Cherry/Almond|Blueberry/Lemon|Quince/Ginger|Cranberry/Orange',
  ],
  [
    'Chutney',
    'chutney',
    'Onion/Ginger/Lemon/Sugar',
    'Mango/Cumin|Tomato/Coriander|Apple/Raisins|Pear/Cinnamon|Plum/Cardamom|Peach/Paprika|Pineapple/Lime|Beetroot/Apple|Date/Tamarind|Apricot/Garlic|Carrot/Orange|Fig/Black pepper',
  ],
  [
    'Syrup',
    'cordial',
    '2*Sugar/2*Lemon',
    'Raspberry/Mint|Strawberry/Basil|Blackcurrant/Apple|Ginger/Lime|Pomegranate/Rose water|Orange/Cinnamon|Lime/Mint|Tamarind/Date|Apricot/Orange blossom water|Cherry/Almond',
  ],
  [
    'Tea',
    'tea',
    'Black tea',
    'Mint/Sugar|Cardamom/Milk|Cinnamon/Honey|Ginger/Lemon|Clove/Orange|Lemon/Thyme|Saffron/Cardamom|Peach/Vanilla|Apple/Cinnamon|Rose water/Milk|Raspberry/Mint|Anise/Honey',
  ],
  [
    'Tea',
    'green tea',
    'Green tea',
    'Mint/Sugar|Lemon/Ginger|Orange/Cinnamon|Honey/Lime|Pomegranate/Mint|Peach/Basil|Apple/Vanilla|Mango/Lime|Raspberry/Lemon|Pear/Ginger',
  ],
  [
    'Tea',
    'herbal infusion',
    'Honey',
    'Mint/Lemon|Ginger/Lime|Cinnamon/Apple|Thyme/Lemon|Rosemary/Orange|Lemon balm/Ginger|Fennel seed/Anise|Cardamom/Cinnamon|Lemongrass/Mint|Sage/Lemon|Clove/Orange|Basil/Lime',
  ],
  [
    'Tea',
    'milk tea',
    'Tea/Milk/Sugar',
    'Cardamom/Ginger|Saffron/Cardamom|Cinnamon/Clove|Anise/Ginger|Vanilla/Cinnamon|Rose water/Pistachio|Ginger/Black pepper|Fennel seed/Cardamom|Cocoa/Vanilla|Date/Cinnamon',
  ],
  [
    'Coffee',
    'coffee',
    'Coffee',
    'Cardamom/Saffron|Cinnamon/Clove|Cocoa/Milk|Vanilla/Cream|Date/Milk|Cardamom/Rose water|Orange/Cocoa|Coconut milk/Vanilla|Honey/Cinnamon|Pistachio/Milk',
  ],
  [
    'Cooler',
    'lemonade',
    '2*Lemon/Sugar',
    'Mint/Lime|Strawberry/Basil|Ginger/Honey|Cucumber/Mint|Watermelon/Lime|Raspberry/Orange|Mango/Ginger|Pineapple/Mint|Peach/Basil|Pomegranate/Rose water|Blueberry/Thyme|Blackberry/Sage',
  ],
  [
    'Cooler',
    'lime cooler',
    'Lime/Mint',
    'Cucumber/Honey|Pineapple/Ginger|Watermelon/Coconut milk|Guava/Apple|Kiwi/Lemon|Orange/Pomegranate|Mango/Passion fruit|Lychee/Rose water|Strawberry/Blueberry|Pear/Ginger',
  ],
  [
    'Juice',
    'fresh juice',
    'Lemon',
    'Carrot/Orange|Beetroot/Apple|Pomegranate/Orange|Pineapple/Ginger|Watermelon/Mint|Pear/Cucumber|Apple/Celery|Guava/Pineapple|Grapefruit/Orange|Cantaloupe/Lime|Mango/Carrot|Tomato/Celery',
  ],
  [
    'Shake',
    'smoothie',
    'Yoghurt/Banana',
    'Strawberry/Vanilla|Mango/Ginger|Pineapple/Coconut|Blueberry/Oat|Date/Cinnamon|Raspberry/Lime|Spinach/Apple|Peach/Orange|Cocoa/Peanut|Kiwi/Mint|Blackberry/Pear|Avocado/Honey',
  ],
  [
    'Shake',
    'milkshake',
    'Milk/Vanilla',
    'Banana/Honey|Strawberry/Cream|Date/Tahini|Cocoa/Hazelnut|Coffee/Cardamom|Mango/Saffron|Raspberry/Coconut|Avocado/Pistachio|Peach/Almond|Cherry/Cocoa',
  ],
  [
    'Shake',
    'lassi',
    'Yoghurt/Cardamom',
    'Mango/Sugar|Rose water/Pistachio|Banana/Honey|Strawberry/Lime|Peach/Vanilla|Pineapple/Coconut|Date/Almond|Saffron/Sugar|Pomegranate/Mint|Apricot/Cinnamon',
  ],
];

// Named house specials, with their own combinations independent of the
// seasonal variations above. These are abbreviated household game dishes.
const specials = [
  ['Carrot and tomato soup', 'Soup', 'Carrot/Tomato/Onion/Salt/Oil'],
  ['Onion skillet bread', 'Flatbread', 'Onion/2*Flour/Oil/Salt'],
  ['Mujaddara', 'Rice', '2*Lentil/Rice/2*Onion/Olive oil/Cumin'],
  ['Koshari', 'Rice', 'Rice/Lentil/Pasta/Chickpea/Onion/Tomato paste/Garlic'],
  ['Vegetable maqluba', 'Rice', 'Aubergine/Cauliflower/2*Rice/Tomato/Cinnamon/Pine nut'],
  ['Vegetable kabsa', 'Rice', 'Basmati rice/Tomato/Carrot/Cardamom/Cinnamon/Clove/Raisins'],
  ['Rice with vermicelli', 'Rice', '2*Rice/Pasta/Butter/Salt'],
  ['Persian herb rice', 'Rice', 'Basmati rice/Dill/Parsley/Coriander/Spring onion/Butter'],
  ['Saffron rice', 'Rice', '2*Basmati rice/Saffron/Butter/Almond'],
  ['Lemon rice', 'Rice', 'Rice/Lemon/Turmeric/Peanut/Cumin'],
  ['Coconut rice', 'Rice', 'Jasmine rice/Coconut milk/Salt'],
  ['Vegetable biryani', 'Rice', 'Basmati rice/Potato/Garden pea/Onion/Yoghurt/Cardamom/Mint'],
  ['Chana masala', 'Braise', '2*Chickpea/Tomato/Onion/Ginger/Cumin/Coriander'],
  ['Aloo gobi', 'Pan', 'Potato/Cauliflower/Turmeric/Ginger/Cumin/Tomato'],
  ['Saag aloo', 'Braise', 'Spinach/Potato/Garlic/Ginger/Turmeric/Onion'],
  ['Ratatouille', 'Braise', 'Aubergine/Courgette/Tomato/Sweet pepper/Garlic/Thyme'],
  ['Foul medames', 'Pot', '2*Fava bean/Olive oil/Lemon/Cumin/Parsley'],
  ['Vegetable harira', 'Soup', 'Tomato/Chickpea/Lentil/Celery/Coriander/Ginger/Pasta'],
  ['Shorbat adas', 'Soup', 'Red lentil/Cumin/Carrot/Onion/Lemon'],
  ['Fasolada', 'Pot', 'Cannellini bean/Tomato/Celery/Carrot/Olive oil'],
  ['Minestrone', 'Pot', 'Tomato/Courgette/Carrot/Pasta/Cannellini bean/Celery'],
  ['Potage Parmentier', 'Soup', 'Potato/Leek/Butter/Cream'],
  ['Tomato and bread soup', 'Soup', 'Tomato/Bread/Garlic/Olive oil/Basil'],
  ['Shakshuka', 'Eggs', 'Tomato/2*Egg/Onion/Red pepper/Cumin/Paprika'],
  ['Spanish tortilla', 'Eggs', '2*Potato/2*Egg/Onion/Olive oil'],
  ['Courgette frittata', 'Eggs', 'Courgette/2*Egg/Cheese/Mint/Olive oil'],
  ['Herb kuku', 'Eggs', 'Parsley/Dill/Coriander/Spring onion/Egg/Walnut'],
  ['Potato rösti', 'Pan', '2*Potato/Butter/Salt'],
  ['Falafel', 'Pan', 'Chickpea/Parsley/Coriander/Garlic/Onion/Cumin/Oil'],
  ['Taameya', 'Pan', 'Fava bean/Leek/Coriander/Dill/Sesame/Oil'],
  ['Baba ganoush', 'Dip', 'Aubergine/Tahini/Lemon/Garlic/Olive oil'],
  ['Traditional hummus', 'Dip', '2*Chickpea/Tahini/Lemon/Garlic/Olive oil'],
  ['Muhammara', 'Dip', 'Red pepper/Walnut/Bread/Pomegranate molasses/Cumin'],
  ['Labneh with mint', 'Dip', '2*Yoghurt/Olive oil/Salt/Mint'],
  ['Cucumber raita', 'Dip', 'Cucumber/Yoghurt/Cumin/Coriander'],
  ['Guacamole', 'Dip', 'Avocado/Lime/Onion/Tomato/Coriander'],
  ['Basil pesto', 'Dip', 'Basil/Pine nut/Garlic/Olive oil/Cheese'],
  ['Fattoush', 'Salad', 'Bread/Tomato/Cucumber/Radish/Lettuce/Mint/Sumac/Lemon'],
  ['Tabbouleh', 'Salad', '2*Parsley/Bulgur/Tomato/Mint/Lemon/Olive oil'],
  ['Greek salad', 'Salad', 'Cucumber/Tomato/Olives/Red onion/Cheese/Oregano'],
  ['Caprese salad', 'Salad', 'Tomato/Cheese/Basil/Olive oil'],
  ['Kisir', 'Salad', 'Bulgur/Tomato paste/Parsley/Pomegranate molasses/Spring onion'],
  ['Carrot and orange salad', 'Salad', 'Carrot/Orange/Cinnamon/Orange blossom water'],
  ['Chickpea fatteh', 'Bowl', 'Chickpea/Bread/Yoghurt/Tahini/Pine nut/Garlic'],
  ['Balaleet', 'Pan', 'Pasta/Egg/Sugar/Saffron/Cardamom'],
  ['Porotta', 'Flatbread', '2*Flour/Butter/Oil/Salt'],
  ['Pita bread', 'Bread', '2*Flour/Yeast/Salt/Olive oil'],
  ['Khobz', 'Bread', 'Semolina/Flour/Yeast/Salt'],
  ['Sesame ring bread', 'Bread', 'Flour/Yeast/Sesame/Date syrup'],
  ['Za’atar manakish', 'Flatbread', 'Thyme/Sumac/Sesame/Olive oil/Flour/Yeast'],
  ['Cheese manakish', 'Flatbread', 'Cheese/Flour/Yeast/Nigella/Oil'],
  ['Spinach fatayer', 'Dough', 'Spinach/Onion/Sumac/Lemon/Flour/Yeast/Olive oil'],
  ['Cheese sambousek', 'Dough', 'Cheese/Parsley/Flour/Butter/Nigella'],
  ['Vegetable samosas', 'Dough', 'Potato/Garden pea/Cumin/Ginger/Flour/Oil'],
  ['Potato paratha', 'Flatbread', 'Potato/Flour/Cumin/Coriander/Butter'],
  ['Msemen', 'Flatbread', 'Semolina/Flour/Butter/Oil'],
  ['Baghrir', 'Pancake', 'Semolina/Flour/Yeast/Baking powder/Honey'],
  ['Date maamoul', 'Biscuit', 'Date/Semolina/Butter/Orange blossom water/Cinnamon'],
  ['Ghraybeh', 'Biscuit', 'Flour/Butter/Sugar/Pistachio'],
  ['Barazek', 'Biscuit', 'Sesame/Pistachio/Flour/Butter/Honey'],
  ['Basbousa', 'Cake', 'Semolina/Yoghurt/Almond/Sugar/Butter/Lemon'],
  ['Sfouf', 'Cake', 'Semolina/Turmeric/Flour/Sugar/Tahini/Pine nut'],
  ['Carrot halwa', 'Sweet', '2*Carrot/Milk/Butter/Cardamom/Sugar/Pistachio'],
  ['Muhallabia', 'Sweet', 'Milk/Cornflour/Rose water/Sugar/Pistachio'],
  ['Umm Ali', 'Sweet', 'Bread/Milk/Cream/Almond/Raisins/Coconut/Sugar'],
  ['Kheer', 'Sweet', 'Rice/Milk/Sugar/Cardamom/Cashew/Raisins'],
  ['Mango sticky rice', 'Sweet', 'Sticky rice/Mango/Coconut milk/Sugar/Sesame'],
  ['Pistachio kulfi', 'Frozen', 'Milk/Cream/Pistachio/Cardamom/Saffron/Sugar'],
  ['Banana ice', 'Frozen', '2*Banana/Cocoa'],
  ['Stuffed dates', 'Roll', 'Date/Almond/Tahini/Sesame'],
  ['Pomegranate syrup', 'Syrup', '2*Pomegranate/Lemon/Sugar'],
  ['Apricot nectar', 'Juice', 'Dried apricot/Orange blossom water/Sugar'],
  ['Ayran', 'Shake', 'Yoghurt/Salt/Mint'],
  ['Limonana', 'Cooler', 'Lemon/Mint/Sugar'],
  ['Tamarind and date cooler', 'Cooler', 'Tamarind/Date/Sugar'],
  ['Ginger and lemon brew', 'Tea', '2*Ginger/Lemon/Honey'],
  ['Mint tea', 'Tea', 'Green tea/2*Mint/Sugar'],
  ['Karak tea', 'Tea', 'Black tea/Milk/Sugar/Cardamom/Ginger'],
  ['Cardamom coffee', 'Coffee', 'Coffee/Cardamom'],
  ['Saffron milk', 'Tea', 'Milk/Saffron/Honey/Cardamom'],
  ['Spiced hot cocoa', 'Tea', 'Milk/Cocoa/Cinnamon/Vanilla/Sugar'],
];

const legacyMethods = {
  Roast: 'Roast',
  Stew: 'Pot',
  Mash: 'Mash',
  Tart: 'Pie',
  Preserve: 'Jam',
  Cooler: 'Cooler',
  Grill: 'Grill',
  Flatbread: 'Flatbread',
  Broth: 'Soup',
  Fritters: 'Pan',
  'Rice bowl': 'Rice',
  Compote: 'Sweet',
  Sorbet: 'Frozen',
  Marmalade: 'Jam',
  Cake: 'Cake',
  Patties: 'Pan',
  Porridge: 'Porridge',
  Loaf: 'Bread',
  Crackers: 'Biscuit',
  Pilaf: 'Rice',
  Soup: 'Soup',
  Biscuits: 'Biscuit',
  Crumble: 'Pie',
};
function measure(base) {
  const amounts = {};
  for (const token of base.split('/')) {
    const [k, name] = token.split('*');
    const item = name || k;
    amounts[item] = (amounts[item] || 0) + (name ? Number(k) : 1);
  }
  return amounts;
}
export function cookbook(crops) {
  const prices = { ...Object.fromEntries(crops.map((c) => [c.name, c.price])), ...pantryPrices };
  const add = (name, method, line, source) => {
    const ingredients = measure(line);
    const ingredient = Object.keys(ingredients)[0];
    const fee = entries(ingredients).reduce(
      (sum, [n, k]) => sum + (n === ingredient ? 0 : prices[n] * k),
      0
    );
    const value = prices[ingredient] * ingredients[ingredient] + fee + (source === 'House' ? 5 : 2);
    return {
      name,
      method,
      ingredients,
      ingredient,
      fee,
      value,
      source,
      category: techniques[method][0],
    };
  };
  const classics = specials.map(([name, method, line]) => add(name, method, line, 'House'));
  const seasons = families.flatMap(([method, title, base, pairs]) =>
    pairs.split('|').map((line) => {
      const pair = line.split('/');
      const name =
        [pair[0], ...pair.slice(1).map((n) => n.toLowerCase())].join(' and ') + ' ' + title;
      return add(name, method, line + '/' + base, 'Seasonal');
    })
  );
  // Preserve both old cookbook titles and their order for saved dish counts.
  const originals = crops.flatMap((c) =>
    c.methods.map((method) => {
      // Substitute an adjacent pantry staple if the garnish would also
      // consume a second portion of the family's main harvest.
      const supplies = sideList[method]
        .split('/')
        .map((item) => {
          if (c.name === 'Wheat' && method === 'Porridge' && item === 'Cinnamon') return 'Cardamom';
          if (c.name === 'Lemon' && method === 'Marmalade' && item === 'Apple') return 'Ginger';
          if (item !== c.name) return item;
          return (
            {
              Onion: 'Cumin',
              Garlic: 'Coriander',
              Rosemary: 'Thyme',
              Lemon: 'Orange',
              Lime: 'Ginger',
              Orange: 'Lemon',
              Apple: 'Pear',
              Mint: 'Basil',
              Cinnamon: 'Ginger',
              Sesame: 'Nigella',
              Potato: 'Carrot',
              Cumin: 'Coriander',
            }[item] || 'Salt'
          );
        })
        .join('/');
      return add(
        c.name + ' ' + method.toLowerCase(),
        legacyMethods[method],
        c.name + '/' + supplies,
        'Simple'
      );
    })
  );
  return [
    ...originals,
    ...classics,
    ...seasons,
    ...bakerAndTea.map(([name, method, line]) => add(name, method, line, 'House')),
  ];
}
