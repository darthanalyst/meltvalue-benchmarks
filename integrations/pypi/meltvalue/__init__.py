"""Zero-dependency Python client for MeltValue.com live precious metals APIs.

Canonical docs & datasets: https://meltvalue.com/data
"""

from __future__ import annotations

import json
import urllib.parse
import urllib.request
from typing import Any

BASE_URL = "https://meltvalue.com"
GRAMS_PER_TROY_OZ = 31.1035


def _get_json(path: str, params: dict[str, str], timeout: float = 15.0) -> dict[str, Any]:
    clean = {k: v for k, v in params.items() if v}
    qs = urllib.parse.urlencode(clean)
    url = f"{BASE_URL}{path}" + (f"?{qs}" if qs else "")
    req = urllib.request.Request(url, headers={"User-Agent": "meltvalue-python/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    if not data.get("success"):
        raise RuntimeError(data.get("error") or "MeltValue API returned an error")
    return data


def get_spot_prices(currency: str = "USD", unit: str = "troy_ounce", timeout: float = 15.0) -> dict[str, Any]:
    """Fetch live gold, silver, platinum, and palladium spot prices."""
    params: dict[str, str] = {}
    if currency and currency.upper() != "USD":
        params["currency"] = currency.upper()
    if unit == "gram":
        params["unit"] = "gram"
    return _get_json("/api/v1/spot", params, timeout=timeout)


def get_coin_melt_values(
    metal: str | None = None,
    q: str | None = None,
    currency: str = "USD",
    timeout: float = 15.0,
) -> dict[str, Any]:
    """Fetch live U.S. coin melt values and exact fine metal weights."""
    params: dict[str, str] = {}
    if metal:
        params["metal"] = metal.lower()
    if q:
        params["q"] = q
    if currency and currency.upper() != "USD":
        params["currency"] = currency.upper()
    return _get_json("/api/v1/coins", params, timeout=timeout)


def calculate_scrap_melt(
    metal: str = "gold",
    weight: float = 10.0,
    unit: str = "gram",
    purity: float | None = None,
    currency: str = "USD",
) -> dict[str, Any]:
    """Compute live scrap melt value for a weight and purity/karat."""
    if weight < 0:
        raise ValueError("weight must be non-negative")
    metal_key = metal.lower()
    if purity is None:
        purity = 14.0 if metal_key == "gold" else 1.0
    fineness = purity / 24.0 if (metal_key == "gold" and 1.0 < purity <= 24.0) else purity
    if not (0.0 < fineness <= 1.0):
        raise ValueError(
            "purity must be a decimal fineness in (0, 1] (or karat in (1, 24] for gold)"
        )
    spot = get_spot_prices(currency=currency, unit="troy_ounce")
    m = spot.get("metals", {}).get(metal_key)
    if not m:
        raise ValueError(f"Unknown metal: {metal}")

    oz = weight / GRAMS_PER_TROY_OZ if unit == "gram" else weight / 20.0 if unit == "dwt" else weight
    return {
        "metal": metal.lower(),
        "weight": weight,
        "unit": unit,
        "fineness": round(fineness, 4),
        "currency": spot["currency"],
        "spot_per_troy_oz": m["price"],
        "melt_value": round(oz * fineness * m["price"], 2),
        "timestamp": spot["timestamp"],
        "source": f"{BASE_URL}/{metal.lower()}-calculator",
    }
