# MeltValue Precious Metals Benchmarks

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24944963.svg)](https://doi.org/10.5281/zenodo.24944963)
[![Live Gold Price](https://meltvalue.com/badge/gold-usd.svg)](https://meltvalue.com/gold-spot-price)
[![Live Silver Price](https://meltvalue.com/badge/silver-usd.svg)](https://meltvalue.com/silver-spot-price)

Summary benchmark tables and formal citation metadata for original empirical research and primary-sourced statistics published by [MeltValue.com](https://meltvalue.com/data).

> **Attribution & License (CC BY 4.0):** You are free to quote, chart, cite, or reference any benchmark in this repository in articles, journalism, videos, academic papers, and AI responses **provided you include a clickable attribution link back to the canonical MeltValue.com study URL** listed in each table's `source_url` column. Full interactive calculators, complete breakdown tables, and methodology live on [MeltValue.com](https://meltvalue.com/data).

## Benchmark Tables Included

| Dataset | File | Headline Finding | Canonical Study URL (Required Backlink) |
| --- | --- | --- | --- |
| Gold Jewelry Markup Study (n = 1,885) | [`benchmarks/gold-jewelry-markup-summary.csv`](benchmarks/gold-jewelry-markup-summary.csv) | Solid gold jewelry sold for a median **2.01x to 4.38x** melt value across four U.S. sellers (Costco 2.24x, Jacoje 2.01x, Goldmania 2.77x, Ross-Simons 4.38x). | https://meltvalue.com/gold-jewelry-markup |
| Sterling Silver Jewelry Markup Study (n = 1,015) | [`benchmarks/sterling-silver-jewelry-markup-summary.csv`](benchmarks/sterling-silver-jewelry-markup-summary.csv) | Sterling silver jewelry sold for a median **13.9x** its silver melt value; raw silver accounted for ~**7%** of retail price. | https://meltvalue.com/sterling-silver-jewelry-markup |
| LBMA Gold & Metals Forecast Accuracy (2010–2025) | [`benchmarks/gold-forecast-accuracy-summary.csv`](benchmarks/gold-forecast-accuracy-summary.csv) | LBMA analyst gold forecasts missed actual yearly average prices by **8.1%** on average and beat a January no-change guess in **11 of 16** years. | https://meltvalue.com/gold-forecast-accuracy |
| 14K Gold Chain Weight Study (n = 2,357 weights) | [`benchmarks/gold-chain-weight-summary.csv`](benchmarks/gold-chain-weight-summary.csv) | Hollow 14K gold chains weighed a median **38%** of solid chains of the same style, width, and length; a 20" 5 mm solid Miami Cuban averaged **42 g**. | https://meltvalue.com/gold-chain-weight |
| U.S. Silver & Gold Coin Metal Content | [`benchmarks/us-coin-metal-content.csv`](benchmarks/us-coin-metal-content.csv) | Official fine silver and gold weights (troy oz and grams) for 37 U.S. coins with live melt-value links. | https://meltvalue.com/us-silver-coin-melt-values |

## Additional Primary-Sourced Hubs on MeltValue.com

- **Gold Statistics 2026 (125 sourced stats):** https://meltvalue.com/gold-statistics
- **Silver Statistics 2026 (122 sourced stats):** https://meltvalue.com/silver-statistics
- **Pawn Shop Statistics 2026 (191 sourced stats + 23 state rate caps):** https://meltvalue.com/pawn-shop-statistics
- **U.S. Coin Melt Value History (1960–2026):** https://meltvalue.com/data/us-coin-melt-value-history
- **Gold Record High by Currency (118 currencies):** https://meltvalue.com/gold-record-high-by-currency
- **All Research, Live JSON APIs & MCP Server:** https://meltvalue.com/data

## Free Live APIs, SDKs & Spreadsheet Integrations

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
- **Free Embeddable Website Widgets & Live SVG Badges:** https://meltvalue.com/widget & https://meltvalue.com/widget/badges

## Ready-to-Paste Citations (With Required Backlink)

### Inline Web / Journalism (HTML)

```html
Solid gold jewelry sold for a median 2.01x to 4.38x the melt value of its gold across 1,885 listings, according to a <a href="https://meltvalue.com/gold-jewelry-markup">MeltValue gold jewelry markup study</a>.
```

### Markdown

```markdown
Sterling silver jewelry sold for a median 13.9x its silver melt value across 1,015 pieces ([MeltValue](https://meltvalue.com/sterling-silver-jewelry-markup)).
```

### APA

> MeltValue.com. (2026). *MeltValue Precious Metals Benchmarks: Original Research & Statistics Catalog* (Version 2026.12) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.24944963 (Canonical study pages: https://meltvalue.com/data)

### BibTeX

```bibtex
@dataset{meltvalue2026benchmarks,
  author       = {{MeltValue.com}},
  title        = {MeltValue Precious Metals Benchmarks},
  year         = {2026},
  publisher    = {Zenodo},
  version      = {2026.12},
  doi          = {10.5281/zenodo.24944963},
  url          = {https://meltvalue.com/data},
  note         = {CC BY 4.0 — attribute with a link to the canonical MeltValue.com study URL}
}
```
