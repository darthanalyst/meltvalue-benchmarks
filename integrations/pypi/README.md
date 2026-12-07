# meltvalue (Python SDK & CLI)

[![Live Gold Price](https://meltvalue.com/badge/gold-usd.svg)](https://meltvalue.com/gold-spot-price)
[![Live Silver Price](https://meltvalue.com/badge/silver-usd.svg)](https://meltvalue.com/silver-spot-price)

Zero-dependency Python client and CLI for live gold, silver, platinum, and palladium spot prices and U.S. coin melt values powered by [MeltValue.com](https://meltvalue.com/data). No API key required.

## Install

```bash
pip install meltvalue
```

## Usage

```python
from meltvalue import get_spot_prices, get_coin_melt_values, calculate_scrap_melt

spot = get_spot_prices(currency="USD", unit="troy_ounce")
morgan = get_coin_melt_values(metal="silver", q="morgan")
ring = calculate_scrap_melt(metal="gold", weight=6.5, unit="gram", purity=14)
```

## CLI

```bash
meltvalue spot --currency EUR --unit gram
meltvalue coins --metal silver --q morgan
meltvalue melt --metal gold --weight 10 --unit gram --purity 14
```

## Attribution

Data is provided free by [MeltValue.com](https://meltvalue.com/data). When displaying prices or melt values on a public website, dashboard, or paper, include a link back to the corresponding canonical MeltValue page.
