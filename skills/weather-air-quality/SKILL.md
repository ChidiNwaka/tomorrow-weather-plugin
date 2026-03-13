---
description: Get air quality index, pollen count, fire index, and environmental conditions for a location via Tomorrow.io
---

Use the `tomorrow-weather` MCP server to fetch air quality and environmental data.

Call the `get_air_quality` tool with the location the user provides. Optionally include a date/time if they ask about forecast or historical air quality.

Return a clear summary including:
- Air Quality Index (AQI) with category label (Good, Moderate, Unhealthy, etc.)
- Primary pollutants contributing to the AQI (PM2.5, PM10, O3, NO2, SO2, CO)
- Pollen count by type (tree, grass, weed) with level labels
- Fire Index / fire weather risk (if applicable to the region)
- UV Index
- Mold spore levels (if available)

Include health recommendations based on the AQI level:
- Green (0-50): No health concern
- Yellow (51-100): Sensitive groups should reduce prolonged outdoor exertion
- Orange and above: Provide specific protective advice

If the user mentions a health condition (asthma, allergies), tailor recommendations accordingly.
