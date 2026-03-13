---
description: Retrieve historical weather data for any location and date range using Tomorrow.io (back to year 2000)
---

Use the `tomorrow-weather` MCP server to fetch historical weather data.

Call the `get_historical_weather` tool with:
- The location the user provides (city name, coordinates, or address)
- A start date (required)
- An end date (optional, defaults to start date for a single day)
- A timestep: "1d" for daily, "1h" for hourly

Return a clear summary of the historical conditions including:
- Temperature (high, low, average)
- Precipitation totals
- Wind conditions
- Humidity
- Notable weather events (storms, extreme temperatures)

If the user asks a comparative question (e.g. "was it hotter last July than this July?"), gather both datasets and compare them side by side.

Note: historical data is available from January 2000 onwards. If the user requests data before that, inform them of the limitation.
