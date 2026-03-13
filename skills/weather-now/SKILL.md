---
description: Get real-time current weather conditions for any location using Tomorrow.io
---

Use the `tomorrow-weather` MCP server to fetch current weather conditions.

Call the `get_realtime_weather` tool with the location the user provides (city name, coordinates, or address).

Return a clear summary including:
- Temperature (and feels-like temperature)
- Weather condition (sunny, cloudy, rainy, etc.)
- Humidity and dew point
- Wind speed and direction
- Visibility
- UV index
- Precipitation intensity (if any)

If the user doesn't specify units, default to metric. If they ask for imperial (Fahrenheit, mph), pass `units: "imperial"` to the tool.

Format the response in a clean, readable way. If coordinates are returned, mention the resolved location name.
