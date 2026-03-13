import { fetchTomorrow } from "../lib/client.js";

export const routesTool = {
  name: "get_route_weather",
  description:
    "Get weather conditions along a route or navigation path. Useful for travel planning — returns weather at each leg of the journey based on when you'll be there.",
  inputSchema: {
    type: "object",
    properties: {
      route: {
        type: "array",
        description:
          "Array of route legs. Each leg has a location and the time offset (in seconds) from the departure time.",
        items: {
          type: "object",
          properties: {
            location: {
              type: "string",
              description: "Location as 'lat,lon' or a place name",
            },
            duration: {
              type: "number",
              description:
                "Time (in seconds) to travel from the previous waypoint to this one",
            },
          },
          required: ["location"],
        },
      },
      departureTime: {
        type: "string",
        description:
          "ISO 8601 departure time. Defaults to now.",
      },
      units: {
        type: "string",
        enum: ["metric", "imperial"],
        default: "metric",
      },
      fields: {
        type: "array",
        items: { type: "string" },
        description: "Weather fields to return at each waypoint.",
      },
    },
    required: ["route"],
  },
  async handler({ route, departureTime, units = "metric", fields }) {
    const defaultFields = [
      "temperature",
      "precipitationProbability",
      "precipitationIntensity",
      "windSpeed",
      "windDirection",
      "visibility",
      "weatherCode",
    ];

    const body = {
      route,
      fields: fields && fields.length > 0 ? fields : defaultFields,
      units,
      ...(departureTime && { departureTime }),
    };

    return fetchTomorrow("/route", body);
  },
};
