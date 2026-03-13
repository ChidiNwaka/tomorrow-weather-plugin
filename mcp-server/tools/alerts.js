import { fetchTomorrow } from "../lib/client.js";

export const alertsTool = {
  name: "get_alerts",
  description:
    "Get active severe weather alerts and Tomorrow.io Insights events for a location.",
  inputSchema: {
    type: "object",
    properties: {
      location: {
        type: "string",
        description:
          "Location as a city name, address, or 'lat,lon' coordinates",
      },
    },
    required: ["location"],
  },
  async handler({ location }) {
    return fetchTomorrow("/events", {
      location,
      insights: "air,fires,wind,winter,thunderstorms,floods,temperature,tropical",
    });
  },
};
