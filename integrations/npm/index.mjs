const BASE_URL = 'https://meltvalue.com';
const GRAMS_PER_TROY_OZ = 31.1035;

/**
 * Fetch live gold, silver, platinum, and palladium spot prices from MeltValue.com.
 * No API key required. Attribution: https://meltvalue.com/data
 *
 * @param {object} [options]
 * @param {string} [options.currency='USD'] 3-letter ISO currency code (e.g. USD, EUR, GBP, CAD, AUD, INR)
 * @param {'troy_ounce'|'gram'} [options.unit='troy_ounce'] Price unit
 */
export async function getSpotPrices({ currency = 'USD', unit = 'troy_ounce' } = {}) {
  const params = new URLSearchParams();
  if (currency && currency.toUpperCase() !== 'USD') {
    params.set('currency', currency.toUpperCase());
  }
  if (unit === 'gram') {
    params.set('unit', 'gram');
  }
  const qs = params.toString();
  const res = await fetch(`${BASE_URL}/api/v1/spot${qs ? `?${qs}` : ''}`);
  if (!res.ok) throw new Error(`MeltValue spot API error: HTTP ${res.status}`);
  const data = await res.json();
  if (!data?.success) throw new Error(data?.error || 'MeltValue spot API returned an error');
  return data;
}

/**
 * Fetch live U.S. coin melt values from MeltValue.com.
 *
 * @param {object} [options]
 * @param {'silver'|'gold'|'platinum'|'palladium'} [options.metal] Optional metal filter
 * @param {string} [options.q] Optional coin name or year substring filter (e.g. "morgan", "1964")
 * @param {string} [options.currency='USD'] 3-letter ISO currency code
 */
export async function getCoinMeltValues({ metal, q, currency = 'USD' } = {}) {
  const params = new URLSearchParams();
  if (metal) params.set('metal', metal);
  if (q) params.set('q', q);
  if (currency && currency.toUpperCase() !== 'USD') {
    params.set('currency', currency.toUpperCase());
  }
  const qs = params.toString();
  const res = await fetch(`${BASE_URL}/api/v1/coins${qs ? `?${qs}` : ''}`);
  if (!res.ok) throw new Error(`MeltValue coins API error: HTTP ${res.status}`);
  const data = await res.json();
  if (!data?.success) throw new Error(data?.error || 'MeltValue coins API returned an error');
  return data;
}

/**
 * Calculate live scrap melt value for a weight and purity (e.g. 14K gold = 0.5833, 925 silver = 0.925).
 *
 * @param {object} options
 * @param {'gold'|'silver'|'platinum'|'palladium'} options.metal
 * @param {number} options.weight
 * @param {'gram'|'dwt'|'troy_ounce'} [options.unit='gram']
 * @param {number} [options.purity=1] Decimal fineness (0 < purity <= 1) or karat if > 1 and <= 24 for gold
 * @param {string} [options.currency='USD']
 */
export async function calculateScrapMelt({ metal = 'gold', weight, unit = 'gram', purity = 1, currency = 'USD' }) {
  if (typeof weight !== 'number' || !Number.isFinite(weight) || weight < 0) {
    throw new Error('weight must be a non-negative number');
  }
  const metalKey = String(metal).toLowerCase();
  const fineness = metalKey === 'gold' && purity > 1 && purity <= 24 ? purity / 24 : purity;
  if (typeof fineness !== 'number' || !Number.isFinite(fineness) || fineness <= 0 || fineness > 1) {
    throw new Error('purity must be a decimal fineness in (0, 1] (or karat in (1, 24] for gold)');
  }
  const spot = await getSpotPrices({ currency, unit: 'troy_ounce' });
  const m = spot.metals?.[metalKey];
  if (!m) throw new Error(`Unknown metal: ${metal}`);

  const oz = unit === 'gram' ? weight / GRAMS_PER_TROY_OZ : unit === 'dwt' ? weight / 20 : weight;
  const meltValue = Math.round(oz * fineness * m.price * 100) / 100;

  return {
    metal,
    weight,
    unit,
    fineness: Math.round(fineness * 10000) / 10000,
    currency: spot.currency,
    spot_per_troy_oz: m.price,
    melt_value: meltValue,
    timestamp: spot.timestamp,
    source: `${BASE_URL}/${metal}-calculator`,
  };
}
