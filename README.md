# Insulation thickness chart

List the areas you are insulating with the R-value each one needs. You get the thickness for nine common materials and the framing it fits in.

**Use it here: https://surajjha13.github.io/insulation-thickness-chart/**

It runs in the browser with no dependencies, no analytics and no server.

## Reading the result

Typical inches is the R-value divided by a mid-range R per inch. The range runs from the best to the weakest product of that kind. Framing is the shallowest lumber whose real depth holds the typical thickness: a 2x6 is 5.5 inches deep, not 6.

Do not squash a thick batt into a shallow cavity to hit the number. Compressed insulation loses R-value.

## Bags of blown-in insulation

The second data file holds the attic coverage charts from four product labels: Owens Corning AttiCat, Knauf Jet Stream Ultra, Johns Manville Climate Pro and Greenfiber Sanctuary. Every row links to the chart it came from. Brand names only identify the source.

## Limits

- R per inch varies by product, density and temperature. The label on the product is the final word.
- This is the insulation alone, not a finished wall with its framing and drywall.

For that, use the [whole-wall R-value calculator](https://insulationcalculators.com/r-value-calculator/).

## Data files

| File | Rows | What it holds |
|---|---:|---|
| `data/thickness-by-r-value` (`.csv`, `.json`) | 99 | Inches for 11 common R-values in 9 materials |
| `data/blown-in-bags` (`.csv`, `.json`) | 37 | Bags per 1,000 sq ft and installed depth from four manufacturer charts |

## Use the code

Plain ES modules for browsers and Node 18+. `npm test` runs the tests.

```js
import { thickness } from './lib/thickness-chart.js';

thickness(38, 'Fiberglass batt'); // { typical: 10.9, min: 8.8, max: 13.1, framing: '2x12' }
```

## License

Code: [MIT](LICENSE). Data files in `data/`: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with credit to [Insulation Calculators](https://insulationcalculators.com/). Made by the author of [Insulation Calculators](https://insulationcalculators.com/).
