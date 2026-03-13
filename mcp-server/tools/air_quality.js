import { fetchTomorrow } from "../lib/client.js";

export const airQualityTool = {
  name: "get_air_quality",
  description:
    "Get air quality index (AQI), pollen counts, fire index, UV index, and environmental conditions for a location.",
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
          "ISO 8601 start time for forecasted or historical AQI data. Defaults to now.",
      },
      endTime: {
        type: "string",
        description: "ISO 8601 end time. Defaults to 24 hours from startTime.",
      },
      timestep: {
        type: "string",
        enum: ["1h", "1d"],
        description: "Data resolution. Default: '1h'",
        default: "1h",
      },
      units: {
        type: "string",
        enum: ["metric", "imperial"],
        default: "metric",
      },
    },
    required: ["location"],
  },
  async handler({ location, startTime, endTime, timestep = "1h", units = "metric" }) {
    const body = {
      location,
      fields: [
        "epaIndex",
        "epaHealthConcern",
        "epaPrimaryPollutant",
        "particulateMatter25",
        "particulateMatter10",
        "pollutantO3",
        "pollutantNO2",
        "pollutantSO2",
        "pollutantCO",
        "treeIndex",
        "grassIndex",
        "weedIndex",
        "mepIndex",
        "mepHealthConcern",
        "mepPrimaryPollutant",
        "uvIndex",
        "uvHealthConcern",
        "fireIndex",
      ],
      units,
      timesteps: [timestep],
      ...(startTime && { startTime }),
      ...(endTime && { endTime }),
    };

    return fetchTomorrow("/timelines", body);
  },
};
