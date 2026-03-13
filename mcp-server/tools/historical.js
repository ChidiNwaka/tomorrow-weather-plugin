import { fetchTomorrow } from "../lib/client.js";

export const historicalTool = {
  name: "get_historical_weather",
  description:
    "Retrieve historical weather data for a location and date range. Data is available back to January 2000.",
  inputSchema: {
    type: "object",
    properties: {
      location: {
        type: "string",
        description:
          "Location as a city name, address, or 'lat,lon' coordinates",
      },
      startTime: {
        type: "string",
        description:
          "ISO 8601 start datetime (e.g. '2023-06-01T00:00:00Z'). Required.",
      },
      endTime: {
        type: "string",
        description:
          "ISO 8601 end datetime. Defaults to end of startTime's day.",
      },
      timestep: {
        type: "string",
        enum: ["1h", "1d"],
        description: "Data resolution: hourly or daily. Default: '1d'",
        default: "1d",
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
    required: ["location", "startTime"],
  },
  async handler({ location, startTime, endTime, timestep = "1d", units = "metric", fields }) {
    const defaultFields =
      timestep === "1d"
        ? [
            "temperatureMin",
            "temperatureMax",
            "temperatureAvg",
            "humidity",
            "precipitationIntensityAvg",
            "windSpeedAvg",
            "windDirectionAvg",
            "weatherCodeMax",
          ]
        : [
            "temperature",
            "humidity",
            "precipitationIntensity",
            "windSpeed",
            "windDirection",
            "weatherCode",
          ];

    const body = {
      location,
      fields: fields && fields.length > 0 ? fields : defaultFields,
      units,
      timesteps: [timestep],
      startTime,
      endTime: endTime || startTime,
    };

    return fetchTomorrow("/timelines", body);
  },
};
