/**
 * MeltValue.com Live Precious Metals Custom Functions for Google Sheets
 * Powered by free no-API-key JSON endpoints: https://meltvalue.com/data
 *
 * Install: Extensions -> Apps Script -> Paste this file -> Save.
 *
 * Formulas:
 *   =MELTVALUE("gold")                    -> Live gold spot price (USD / troy oz)
 *   =MELTVALUE("silver", "EUR", "gram")   -> Live silver price per gram in EUR
 *   =COINMELT("morgan")                   -> Live Morgan silver dollar melt value (USD)
 *   =COINMELT("1964 quarter", "CAD")      -> Live 1964 quarter melt value in CAD
 *   =GOLDKARAT(14, 10, "gram", "USD")     -> Live melt value of 10 grams of 14K gold
 */

var MV_BASE = 'https://meltvalue.com';
var MV_TTL_SECONDS = 60;

function _mvFetchCached_(url) {
  var cache = CacheService.getScriptCache();
  var cached = cache.get(url);
  if (cached) return JSON.parse(cached);
  var res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) {
    throw new Error('MeltValue API HTTP ' + res.getResponseCode());
  }
  var text = res.getContentText();
  cache.put(url, text, MV_TTL_SECONDS);
  return JSON.parse(text);
}

/**
 * Returns the live spot price for gold, silver, platinum, or palladium.
 *
 * @param {string} metal Metal name: "gold", "silver", "platinum", or "palladium" (or XAU/XAG/XPT/XPD).
 * @param {string} [currency="USD"] 3-letter ISO currency code (e.g. USD, EUR, GBP, CAD, AUD).
 * @param {string} [unit="troy_ounce"] "troy_ounce" or "gram".
 * @return {number} Live spot price from MeltValue.com.
 * @customfunction
 */
function MELTVALUE(metal, currency, unit) {
  var alias = { xau: 'gold', xag: 'silver', xpt: 'platinum', xpd: 'palladium' };
  var m = String(metal || 'gold').trim().toLowerCase();
  m = alias[m] || m;
  var cur = String(currency || 'USD').trim().toUpperCase();
  var u = String(unit || 'troy_ounce').trim().toLowerCase();
  var qs = [];
  if (cur && cur !== 'USD') qs.push('currency=' + encodeURIComponent(cur));
  if (u === 'gram' || u === 'g') qs.push('unit=gram');
  var data = _mvFetchCached_(MV_BASE + '/api/v1/spot' + (qs.length ? '?' + qs.join('&') : ''));
  if (!data.metals || !data.metals[m]) throw new Error('Unknown metal: ' + metal);
  return data.metals[m].price;
}

/**
 * Returns the live melt value of a U.S. coin (e.g. "morgan", "peace", "kennedy", "quarter", "dime", "eagle").
 *
 * @param {string} query Coin name or year search string.
 * @param {string} [currency="USD"] 3-letter ISO currency code.
 * @return {number} Live coin melt value from MeltValue.com.
 * @customfunction
 */
function COINMELT(query, currency) {
  var q = String(query || '').trim();
  if (!q) throw new Error('Enter a coin name such as "morgan" or "silver eagle"');
  var cur = String(currency || 'USD').trim().toUpperCase();
  var qs = ['q=' + encodeURIComponent(q)];
  if (cur && cur !== 'USD') qs.push('currency=' + encodeURIComponent(cur));
  var data = _mvFetchCached_(MV_BASE + '/api/v1/coins?' + qs.join('&'));
  if (!data.coins || !data.coins.length) throw new Error('No coin matched: ' + q);
  return data.coins[0].melt_value;
}

/**
 * Calculates live scrap gold melt value for a karat and weight.
 *
 * @param {number} karat Gold karat (e.g. 10, 14, 18, 22, 24).
 * @param {number} weight Weight in grams, dwt, or troy ounces.
 * @param {string} [unit="gram"] "gram", "dwt", or "troy_ounce".
 * @param {string} [currency="USD"] 3-letter ISO currency code.
 * @return {number} Live gold melt value from MeltValue.com.
 * @customfunction
 */
function GOLDKARAT(karat, weight, unit, currency) {
  var k = Number(karat);
  var w = Number(weight);
  if (!k || k <= 0 || k > 24) throw new Error('Karat must be between 1 and 24');
  if (isNaN(w) || w < 0) throw new Error('Weight must be non-negative');
  var u = String(unit || 'gram').trim().toLowerCase();
  var spotOz = MELTVALUE('gold', currency || 'USD', 'troy_ounce');
  var oz = (u === 'gram' || u === 'g') ? w / 31.1035 : (u === 'dwt') ? w / 20 : w;
  return Math.round(oz * (k / 24) * spotOz * 100) / 100;
}
