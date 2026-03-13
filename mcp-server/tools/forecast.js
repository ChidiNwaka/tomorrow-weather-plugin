import { fetchTomorrow } from "../lib/client.js";

export const forecastTool = {
  name: "get_forecast",
  description:
    "Get a weather forecast for a location using Tomorrow.io's Timeline API. Supports daily, hourly, or minute-level forecasts up to 14 days ahead.",
  inputSchema: {
    type: "object",
    properties: {
      location: {
        type: "string",
        description:
          "Location as a city name, address, or 'lat,lon' coordinates",
      },
      timestep: {
        type: "string",
        enum: ["1m", "1h", "1d"],
        description:
          "Forecast resolution. '1m' = per minute (6h range), '1h' = hourly (108h range), '1d' = daily (up to 14 days). Default: '1d'",
        default: "1d",
      },
      startTime: {
        type: "string",
        description:
          "ISO 8601 start time (e.g. '2024-01-15T00:00:00Z'). Defaults to now.",
      },
      endTime: {
        type: "string",
        description:
          "ISO 8601 end time. Defaults to the maximum range for the selected timestep.",
      },
      units: {
        type: "string",
        enum: ["metric", "imperial"],
        description: "Unit system. Default: metric",
        default: "metric",
      },
      fields: {
        type: "array",
        items: { type: "string" },
        description: "Specific data fields to return.",
      },
    },
    required: ["location"],
  },
  async handler({ location, timestep = "1d", startTime, endTime, units = "metric", fields }) {
    const defaultFields =
      timestep === "1d"
        ? [
            "temperatureMin",
            "temperatureMax",
            "temperatureAvg",
            "humidity",
            "precipitationProbability",
            "precipitationIntensityAvg",
            "windSpeedAvg",
            "windDirectionAvg",
            "uvIndex",
            "weatherCodeMax",
            "sunriseTime",
            "sunsetTime",
          ]
        : [
            "temperature",
            "temperatureApparent",
            "humidity",
            "precipitationProbability",
            "precipitationIntensity",
            "windSpeed",
            "windDirection",
            "cloudCover",
            "uvIndex",
            "weatherCode",
          ];

    const body = {
      location,
      fields: fields && fields.length > 0 ? fields : defaultFields,
      units,
      timesteps: [timestep],
      ...(startTime && { startTime }),
      ...(endTime && { endTime }),
    };

    return fetchTomorrow("/timelines", body);
  },
};
