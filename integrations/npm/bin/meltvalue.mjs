#!/usr/bin/env node
import { getSpotPrices, getCoinMeltValues, calculateScrapMelt } from '../index.mjs';

const args = process.argv.slice(2);
const cmd = args[0] || 'spot';

function flag(name, fallback) {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
}

try {
  if (cmd === 'spot') {
    const currency = flag('currency', 'USD');
    const unit = flag('unit', 'troy_ounce');
    const data = await getSpotPrices({ currency, unit });
    console.log(JSON.stringify(data, null, 2));
  } else if (cmd === 'coins') {
    const data = await getCoinMeltValues({
      metal: flag('metal', undefined),
      q: flag('q', undefined),
      currency: flag('currency', 'USD'),
    });
    console.log(JSON.stringify(data, null, 2));
  } else if (cmd === 'melt') {
    const data = await calculateScrapMelt({
      metal: flag('metal', 'gold'),
      weight: parseFloat(flag('weight', '10')),
      unit: flag('unit', 'gram'),
      purity: parseFloat(flag('purity', '14')),
      currency: flag('currency', 'USD'),
    });
    console.log(JSON.stringify(data, null, 2));
  } else {
    console.log('Usage:\n  meltvalue spot [--currency EUR] [--unit gram]\n  meltvalue coins [--metal silver] [--q morgan]\n  meltvalue melt --metal gold --weight 10 --unit gram --purity 14');
  }
} catch (err) {
  console.error(err.message || err);
  process.exit(1);
}
