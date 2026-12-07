# meltvalue (JavaScript / Node.js SDK & CLI)

[![Live Gold Price](https://meltvalue.com/badge/gold-usd.svg)](https://meltvalue.com/gold-spot-price)
[![Live Silver Price](https://meltvalue.com/badge/silver-usd.svg)](https://meltvalue.com/silver-spot-price)

Zero-dependency client and CLI for live gold, silver, platinum, and palladium spot prices and U.S. coin melt values powered by [MeltValue.com](https://meltvalue.com/data). No API key required.

## Install

```bash
npm install meltvalue
```

## Usage

```js
import { getSpotPrices, getCoinMeltValues, calculateScrapMelt } from 'meltvalue';

const spot = await getSpotPrices({ currency: 'USD', unit: 'troy_ounce' });
const morgan = await getCoinMeltValues({ metal: 'silver', q: 'morgan' });
const ring = await calculateScrapMelt({ metal: 'gold', weight: 6.5, unit: 'gram', purity: 14 });
```

## CLI

```bash
npx meltvalue spot --currency EUR --unit gram
npx meltvalue coins --metal silver --q morgan
npx meltvalue melt --metal gold --weight 10 --unit gram --purity 14
```

## Attribution

Data is provided free by [MeltValue.com](https://meltvalue.com/data). When displaying prices or melt values on a public website or app, include a link back to the corresponding canonical MeltValue page.
