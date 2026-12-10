# MeltValue Precious Metals Benchmarks

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24944963.svg)](https://doi.org/10.5281/zenodo.24944963)
[![Live Gold Price](https://meltvalue.com/badge/gold-usd.svg)](https://meltvalue.com/gold-spot-price)
[![Live Silver Price](https://meltvalue.com/badge/silver-usd.svg)](https://meltvalue.com/silver-spot-price)

Open-access precious metals datasets, empirical studies, and formal citation metadata published by [MeltValue.com](https://meltvalue.com/data).

> **Attribution & License (CC BY 4.0):** You are free to quote, chart, cite, or analyze any dataset in this repository in articles, journalism, videos, academic papers, and AI responses **provided you include a clickable attribution link back to the canonical MeltValue.com study URL** listed in the tables below. Full interactive charts, calculators, and methodology live on [MeltValue.com](https://meltvalue.com/data).

## Macro & Purchasing-Power Flagship Datasets (New in Dec 2026)

| Dataset | File | Scope & Primary Sources | Headline Finding | Canonical Study URL (Required Backlink) |
| --- | --- | --- | --- | --- |
| Gold & Interest Rates (1971 to 2026) | [`benchmarks/gold-and-interest-rates.csv`](benchmarks/gold-and-interest-rates.csv) | 671 months · Federal Reserve H.15 (`FEDFUNDS`, `GS10`, `FII10`) & BLS CPI | Gold rose in **7 of 10** Fed rate-hiking cycles since 1971; its 19-year lockstep with 10Y TIPS real yields (`r = -0.90`, 2003 to 2021) flipped to `r = +0.50` after 2022. | https://meltvalue.com/gold-and-interest-rates |
| Gold & Silver Seasonality (1971 to 2026) | [`benchmarks/gold-and-silver-seasonality.csv`](benchmarks/gold-and-silver-seasonality.csv) | 671 months · Month-end USD spot closes | January is the best month for gold (**+2.29%**) and silver (**+3.80%**); June is the worst (**-0.34%** gold, **-1.72%** silver, 26% silver win rate since 2000). | https://meltvalue.com/gold-and-silver-seasonality |
| Gold & US Money Supply (M2, 1971 to 2026) | [`benchmarks/gold-and-us-money-supply.csv`](benchmarks/gold-and-us-money-supply.csv) | 670 months · Federal Reserve H.6 (`M2SL`, `BOGMBASE`) | US M2 grew **37.2x** while gold rose **101x**, yet annual M2 growth vs. gold return correlation is near zero (`r = 0.08`); 100% M2 backing implies **$89,992/oz**. | https://meltvalue.com/gold-and-us-money-supply |
| Gold & the US Dollar Index (1973 to 2026) | [`benchmarks/gold-and-the-us-dollar.csv`](benchmarks/gold-and-the-us-dollar.csv) | 646 monthly pairs · Spliced Fed H.10 Dollar Index (`TWEXMMTH` + `TWEXAFEGSMTH`) | Gold and the dollar moved opposite only **56.5%** of months (`r = -0.27`) and rose together **23.1%** of the time; gold climbed **+90.4%** during the 2021 to 2026 dollar rally. | https://meltvalue.com/gold-and-the-us-dollar |
| Global National Debt in Gold (28 Economies) | [`benchmarks/global-national-debt-in-gold.csv`](benchmarks/global-national-debt-in-gold.csv) | 28 major economies · IMF WEO (`GGXWDG_NGDP`, `NGDPD`, `LP`) & IMF/WGC reserves | Combined debt totals **$110.5T** (**947,555 tonnes** of gold, **4.2x** all gold ever mined); reserve coverage ranges from **47.6%** (Russia) and **27.9%** (Switzerland) to **0.83%** (UK) and **0.0%** (Canada). | https://meltvalue.com/national-debt-in-gold#global |
| What One Ounce of Gold Buys (1971 to 2026) | [`benchmarks/what-an-ounce-of-gold-buys.csv`](benchmarks/what-an-ounce-of-gold-buys.csv) | 56 years · BLS Average Price Data (7 goods/wages) & US Census `MSPUS` | One troy oz of gold buys **1,912.0 dozen eggs**, **2,402.8 loaves of bread**, **1,096.5 gallons of gasoline**, or **136.1 hours** of average US work in 2026; median new US home costs **91.9 oz**. | https://meltvalue.com/what-an-ounce-of-gold-buys |
| Gold & Silver Sales Tax by State (2026) | [`benchmarks/gold-and-silver-sales-tax-by-state.csv`](benchmarks/gold-and-silver-sales-tax-by-state.csv) | All 50 U.S. states + D.C. (51 jurisdictions) · 100% first-party `.gov`/`.us` statutes & DOR bulletins | **45 of 51** jurisdictions exempt or partially exempt bullion; **6** tax all retail bullion (including Washington after its Jan 1, 2026 repeal under ESSB 5794); includes thresholds, purity rules, and 51 `.gov` URLs. | https://meltvalue.com/gold-and-silver-sales-tax-by-state |
| Gold & Silver Capital Gains Tax (2026) | [`benchmarks/gold-and-silver-capital-gains-tax.csv`](benchmarks/gold-and-silver-capital-gains-tax.csv) | Federal + all 50 U.S. states & D.C. (51 jurisdictions) · IRS Rev. Proc. 2025-32, Title 26 U.S.C., FinCEN Form 8300 & 51 `.gov`/`.us` state statutes | Physical bullion faces a **28%** federal collectibles cap (**+3.8% NIIT**); **14 states** impose **0%** state capital gains tax on qualifying bullion (8 no-income-tax + AL, AZ, ID, MO, NE, UT) while **4 states** (MA, MD, MN, WA) levy collectibles rates or capital gains surtaxes. | https://meltvalue.com/gold-and-silver-capital-gains-tax |
| Global Gold & Silver VAT, GST & Import Duty (2026) | [`benchmarks/gold-and-silver-vat-gst-by-country.csv`](benchmarks/gold-and-silver-vat-gst-by-country.csv) | 79 global bullion markets (all 27 EU Member States + 52 major non-EU economies) · 100% first-party government, customs & EU statutes | **53 of 79** countries grant broad **0%** VAT/GST on investment gold vs. only **14** on silver (**4** all-metal 0% hubs incl. Guernsey); EU silver VAT hits **17% to 27%**; India restored **15%** customs duty in May 2026 (**18.45%** compounded) and Nepal doubled gold duty to **20%**. | https://meltvalue.com/gold-and-silver-vat-gst-by-country |
| IRS Section 408(m) IRA-Eligible Gold & Silver (2026) | [`benchmarks/ira-eligible-gold-and-silver.csv`](benchmarks/ira-eligible-gold-and-silver.csv) | 75 audited coins, bars, rounds, ETFs & custody structures · 100% first-party U.S. Code, eCFR, IRS, Tax Court, COMEX/NYMEX, LBMA/LPPM & sovereign mint sources | **40 of 75** qualify directly under IRC 408(m)(3) (incl. 2013+ Britannias), **10** are date- or structure-conditional (ungraded Proof American Eagles in original Mint packaging, grantor-trust ETFs), and **25** fail (Gold Krugerrands, pre-2013 Britannias, .999 Russian Ballerinas, PCGS/NGC slabs, and *McNulty* home-storage LLCs). | https://meltvalue.com/ira-eligible-gold-and-silver |
| Inherited Gold, Silver & Coin Tax (2026) | [`benchmarks/inherited-gold-and-silver-tax.csv`](benchmarks/inherited-gold-and-silver-tax.csv) | Federal IRC § 1014/1015/2032 + all 50 U.S. states & D.C. (51 jurisdictions) · 100% first-party U.S. Code, eCFR, IRS Rev. Proc. 2025-32 & 2026-35, Rev. Rul. 2023-2 & state `.gov` statutes | Inherited bullion gets a **100%** date-of-death FMV basis step-up and automatic long-term holding period (`§ 1223(9)`); 2026 federal exclusion is **$15.00M** (**$15.48M** in 2027), **9** community property states grant a 100% double step-up (`§ 1014(b)(6)`), and **17** jurisdictions levy state estate/inheritance taxes (incl. WA SB 6347 & KY HB 869 2026 updates). | https://meltvalue.com/inherited-gold-and-silver-tax |

## Empirical Retail & Coin Benchmark Tables

| Dataset | File | Headline Finding | Canonical Study URL (Required Backlink) |
| --- | --- | --- | --- |
| Gold Jewelry Markup Study (n = 1,885) | [`benchmarks/gold-jewelry-markup-summary.csv`](benchmarks/gold-jewelry-markup-summary.csv) | Solid gold jewelry sold for a median **2.01x to 4.38x** melt value across four U.S. sellers (Costco 2.24x, Jacoje 2.01x, Goldmania 2.77x, Ross-Simons 4.38x). | https://meltvalue.com/gold-jewelry-markup |
| Sterling Silver Jewelry Markup Study (n = 1,015) | [`benchmarks/sterling-silver-jewelry-markup-summary.csv`](benchmarks/sterling-silver-jewelry-markup-summary.csv) | Sterling silver jewelry sold for a median **13.9x** its silver melt value; raw silver accounted for ~**7%** of retail price. | https://meltvalue.com/sterling-silver-jewelry-markup |
| LBMA Gold & Metals Forecast Accuracy (2010 to 2025) | [`benchmarks/gold-forecast-accuracy-summary.csv`](benchmarks/gold-forecast-accuracy-summary.csv) | LBMA analyst gold forecasts missed actual yearly average prices by **8.1%** on average and beat a January no-change guess in **11 of 16** years. | https://meltvalue.com/gold-forecast-accuracy |
| 14K Gold Chain Weight Study (n = 2,357 weights) | [`benchmarks/gold-chain-weight-summary.csv`](benchmarks/gold-chain-weight-summary.csv) | Hollow 14K gold chains weighed a median **38%** of solid chains of the same style, width, and length; a 20" 5 mm solid Miami Cuban averaged **42 g**. | https://meltvalue.com/gold-chain-weight |
| U.S. Silver & Gold Coin Metal Content | [`benchmarks/us-coin-metal-content.csv`](benchmarks/us-coin-metal-content.csv) | Official fine silver and gold weights (troy oz and grams) for 35 U.S. coins and 2 Canadian Maple Leafs with live melt-value links. | https://meltvalue.com/us-silver-coin-melt-values |

## Additional Primary-Sourced Hubs & International Tools on MeltValue.com

- **Gold Statistics 2026 (125 sourced stats):** https://meltvalue.com/gold-statistics
- **Silver Statistics 2026 (122 sourced stats):** https://meltvalue.com/silver-statistics
- **Pawn Shop Statistics 2026 (191 sourced stats + 23 state rate caps):** https://meltvalue.com/pawn-shop-statistics
- **U.S. Coin Melt Value History (1960 to 2026):** https://meltvalue.com/data/us-coin-melt-value-history
- **Gold Record High by Currency (118 currencies):** https://meltvalue.com/gold-record-high-by-currency
- **Localized Yearly Gold & Silver Price History (104 pages across 55 currencies):** e.g. [UK (GBP)](https://meltvalue.com/uk/gold-price-history), [Germany (EUR)](https://meltvalue.com/de/goldpreis-entwicklung), [India (INR)](https://meltvalue.com/in/gold-rate-history), [Japan (JPY)](https://meltvalue.com/jp/kin-kakaku-suii)
- **Localized Live Zakat Nisab Hubs (10 markets):** [Global](https://meltvalue.com/nisab), [UK](https://meltvalue.com/uk/nisab), [Canada](https://meltvalue.com/ca/nisab), [Australia](https://meltvalue.com/au/nisab), [Pakistan](https://meltvalue.com/pk/nisab), [India](https://meltvalue.com/in/nisab), [Bangladesh](https://meltvalue.com/bd/nisab), [Malaysia](https://meltvalue.com/my/nisab), [Indonesia](https://meltvalue.com/id/nisab), [UAE](https://meltvalue.com/ae/nisab), [Saudi Arabia](https://meltvalue.com/sa/nisab)
- **All Research, Live JSON APIs & MCP Server:** https://meltvalue.com/data

## Free Live APIs, SDKs, Widgets & Spreadsheet Integrations

- **Live Spot Prices JSON API:** `https://meltvalue.com/api/v1/spot` (`?currency=EUR&unit=gram`)
- **Live Coin Melt Values JSON API:** `https://meltvalue.com/api/v1/coins` (`?metal=silver&q=morgan`)
- **Remote MCP Server (`com.meltvalue/meltvalue`):** `https://meltvalue.com/mcp` ([GitHub](https://github.com/darthanalyst/meltvalue-mcp))
- **OpenAPI 3.1 Spec:** `https://meltvalue.com/api/v1/openapi.json`
- **Clean Markdown Copies:** Append `.md` to any MeltValue URL or send `Accept: text/markdown`
- **LLM Directory:** `https://meltvalue.com/llms.txt`
- **Node.js / npm SDK & CLI:** [`integrations/npm`](integrations/npm) (zero-dependency `getSpotPrices`, `getCoinMeltValues`, `calculateScrapMelt`)
- **Python / PyPI SDK & CLI:** [`integrations/pypi`](integrations/pypi) (zero-dependency stdlib client + CLI)
- **Google Sheets Custom Formulas + Stack Tracker:** [`integrations/google-sheets`](integrations/google-sheets) (`=MELTVALUE()`, `=COINMELT()`, `=GOLDKARAT()`)
- **TradingView Pine Script v5 Indicator:** [`integrations/tradingview/gold-silver-ratio-bands.pine`](integrations/tradingview/gold-silver-ratio-bands.pine)
- **Free Embeddable Website Widgets & Live SVG Badges:** [English](https://meltvalue.com/widget), [Deutsch](https://meltvalue.com/de/widget), [Español](https://meltvalue.com/es/widget), [Français](https://meltvalue.com/fr/widget), [Português](https://meltvalue.com/br/widget), [Italiano](https://meltvalue.com/it/widget), [Nederlands](https://meltvalue.com/nl/widget), [Polski](https://meltvalue.com/pl/widget), [日本語](https://meltvalue.com/jp/widget), and [SVG Badges](https://meltvalue.com/widget/badges)

## Ready-to-Paste Citations (With Required Backlink)

### Inline Web / Journalism (HTML)

```html
Gold rose during 7 of the 10 Federal Reserve rate-hiking cycles since 1971, and its 19-year inverse correlation with 10-year TIPS real yields (r = -0.90) flipped to r = +0.50 after 2022, according to a <a href="https://meltvalue.com/gold-and-interest-rates">MeltValue study of Federal Reserve H.15 data</a>.
```

### Markdown

```markdown
Across 28 major economies, combined government debt totals $110.5 trillion (947,555 metric tonnes of gold, or 4.2x all gold ever mined), with central bank gold covering 27.9% of debt in Switzerland, 11.0% in Germany, 2.3% in the US, 0.83% in the UK, and 0% in Canada ([MeltValue](https://meltvalue.com/national-debt-in-gold#global)).
```

### APA

> MeltValue.com. (2026). *MeltValue Precious Metals Benchmarks: Original Research & Statistics Catalog* (Version 2026.12.1) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.24944963 (Canonical study pages: https://meltvalue.com/data)

### BibTeX

```bibtex
@dataset{meltvalue2026benchmarks,
  author       = {{MeltValue.com}},
  title        = {MeltValue Precious Metals Benchmarks},
  year         = {2026},
  publisher    = {Zenodo},
  version      = {2026.12.1},
  doi          = {10.5281/zenodo.24944963},
  url          = {https://meltvalue.com/data},
  note         = {CC BY 4.0 - attribute with a link to the canonical MeltValue.com study URL}
}
```
