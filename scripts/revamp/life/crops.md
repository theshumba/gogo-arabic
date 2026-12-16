# Seed library

The original 440 market labels cover crops, named cultivars, broad types and some overlapping names. They remain available so existing inventories, orders and recipes still work. The nursery adds 224 named selections across 33 seed groups. The full list has 664 seed labels. These include related market names.

Run `nice -n 15 node scripts/revamp/life/crops.mjs` for the conservative count of 426 crop and variety choices. It counts the 224 nursery selections and 202 other crop choices explicitly listed in the script. It leaves out the nursery parents, colour-only labels, alternate spellings and multiple uses of a single harvest. This count includes cultivars and culinary types.

The same report separates 145 house dishes, 1,104 seasonal combinations and 1,320 simple preparations. Each has a different ingredient bill. Of these, 913 use the oven, brewing pot or press. Those stations share eleven puzzle profiles.

## Nursery sources

The supplementary 96 entries for the kitchen garden have links beside their names in [marketSeeds.js](../../../src/revamp/life/marketSeeds.js). The following references support the first 128 names in `src/revamp/life/nursery.js`. Prices, bonus seasons, growth points and care goals are original game rules.

| Seed group | New varieties | Source |
| --- | ---: | --- |
| Apples | 12 | [Royal Horticultural Society](https://www.rhs.org.uk/fruit/apples/choosing-cultivars) |
| Pears | 8 | [Royal Horticultural Society](https://www.rhs.org.uk/fruit/pears/choosing-cultivars) |
| Plums | 10 | [Royal Horticultural Society](https://www.rhs.org.uk/fruit/plums/choosing-cultivars) |
| Cherries, broad beans, kale | 6, 6, 4 | [RHS fruit, vegetables and herbs list](https://www.rhs.org.uk/plants/pdfs/rhs-recommended-award-of-garden-merit-fruit-veg.pdf) |
| Tomatoes | 12 | [Iowa State University Extension](https://yardandgarden.extension.iastate.edu/how-to/recommended-cultivars-and-types-tomatoes-home-garden) |
| Aubergines, sweet peppers | 6, 6 | [Utah State University Extension](https://extension.usu.edu/vegetableguide/tomato-pepper-eggplant/varietal-selection) |
| Potatoes | 12 | [Colorado State University Extension](https://extension.colostate.edu/tissue-culture-lab/2025-lts-potato-cultivar-list/) |
| Carrots | 10 | [Iowa State University Extension](https://yardandgarden.extension.iastate.edu/faq/what-are-some-good-carrot-varieties-iowa) |
| Beetroot | 8 | [Iowa State University Extension](https://yardandgarden.extension.iastate.edu/how-to/growing-beets-home-garden) |
| Strawberries | 12 | [University of Minnesota Extension](https://extension.umn.edu/agriculture/specialty-crops/commercial-fruit-production/strawberry-farming/strawberry-varieties-and-purchasing-plants) |
| Blueberries | 8 | [University of Minnesota Extension](https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-blueberries-in-the-home-garden) |
| Raspberries | 8 | [University of Minnesota Extension](https://extension.umn.edu/agriculture/specialty-crops/commercial-fruit-production/raspberry-farming/raspberry-types-and-varieties) |
