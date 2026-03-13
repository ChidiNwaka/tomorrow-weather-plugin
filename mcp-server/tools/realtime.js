import { fetchTomorrow } from "../lib/client.js";

export const realtimeTool = {
  name: "get_realtime_weather",
  description:
    "Get current real-time weather conditions for a location. Returns temperature, humidity, wind, UV index, precipitation, visibility, and more.",
  inputSchema: {
    type: "object",
    properties: {
      location: {
        type: "string",
        description:
          "Location as a city name (e.g. 'London'), address, or 'lat,lon' coordinates (e.g. '51.5074,-0.1278')",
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
        description:
          "Specific data fields to return. Defaults to a standard set if omitted.",
      },
    },
    required: ["location"],
  },
  async handler({ location, units = "metric", fields }) {
    const defaultFields = [
      "temperature",
      "temperatureApparent",
      "humidity",
      "dewPoint",
      "windSpeed",
      "windDirection",
      "windGust",
      "precipitationIntensity",
      "precipitationProbability",
      "precipitationType",
      "pressureSurfaceLevel",
      "visibility",
      "cloudCover",
      "uvIndex",
      "weatherCode",
    ];

    const body = {
      location,
      fields: fields && fields.length > 0 ? fields : defaultFields,
      units,
    };

    return fetchTomorrow("/weather/realtime", body);
  },
};
