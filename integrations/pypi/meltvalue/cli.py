"""CLI entrypoint for meltvalue Python package."""

from __future__ import annotations

import argparse
import json
from . import calculate_scrap_melt, get_coin_melt_values, get_spot_prices


def main() -> None:
    parser = argparse.ArgumentParser(prog="meltvalue", description="Live precious metals spot & melt value CLI via MeltValue.com")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_spot = sub.add_parser("spot", help="Fetch live gold, silver, platinum, palladium spot prices")
    p_spot.add_argument("--currency", default="USD")
    p_spot.add_argument("--unit", choices=["troy_ounce", "gram"], default="troy_ounce")

    p_coins = sub.add_parser("coins", help="Fetch live U.S. coin melt values")
    p_coins.add_argument("--metal", choices=["silver", "gold", "platinum", "palladium"])
    p_coins.add_argument("--q", help="Substring search (e.g. morgan, quarter)")
    p_coins.add_argument("--currency", default="USD")

    p_melt = sub.add_parser("melt", help="Calculate scrap melt value")
    p_melt.add_argument("--metal", default="gold", choices=["gold", "silver", "platinum", "palladium"])
    p_melt.add_argument("--weight", type=float, required=True)
    p_melt.add_argument("--unit", default="gram", choices=["gram", "dwt", "troy_ounce"])
    p_melt.add_argument("--purity", type=float, default=None, help="Karat for gold (default 14) or decimal fineness in (0, 1] (default 1.0 for other metals)")
    p_melt.add_argument("--currency", default="USD")

    args = parser.parse_args()
    if args.cmd == "spot":
        out = get_spot_prices(currency=args.currency, unit=args.unit)
    elif args.cmd == "coins":
        out = get_coin_melt_values(metal=args.metal, q=args.q, currency=args.currency)
    else:
        out = calculate_scrap_melt(metal=args.metal, weight=args.weight, unit=args.unit, purity=args.purity, currency=args.currency)
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
