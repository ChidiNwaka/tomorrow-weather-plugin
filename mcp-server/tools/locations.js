import { fetchTomorrow, fetchTomorrowRaw } from "../lib/client.js";

export const locationsTool = {
  name: "manage_locations",
  description:
    "Create, list, get, or delete saved locations (assets) in Tomorrow.io for easier repeated weather lookups.",
  inputSchema: {
    type: "object",
    properties: {
      action: {
        type: "string",
        enum: ["list", "get", "create", "delete"],
        description: "Action to perform on locations.",
      },
      locationId: {
        type: "string",
        description: "Location ID — required for 'get' and 'delete' actions.",
      },
      name: {
        type: "string",
        description: "Human-readable name for the location — used when creating.",
      },
      coordinates: {
        type: "object",
        description: "Lat/lon for the location — required when creating.",
        properties: {
          lat: { type: "number" },
          lon: { type: "number" },
        },
        required: ["lat", "lon"],
      },
    },
    required: ["action"],
  },
  async handler({ action, locationId, name, coordinates }) {
    switch (action) {
      case "list":
        return fetchTomorrowRaw("GET", "/locations");

      case "get":
        if (!locationId) throw new Error("locationId is required for 'get'");
        return fetchTomorrowRaw("GET", `/locations/${locationId}`);

      case "create":
        if (!name || !coordinates)
          throw new Error("'name' and 'coordinates' are required for 'create'");
        return fetchTomorrowRaw("POST", "/locations", {
          name,
          geometry: {
            type: "Point",
            coordinates: [coordinates.lon, coordinates.lat],
          },
        });

      case "delete":
        if (!locationId) throw new Error("locationId is required for 'delete'");
        return fetchTomorrowRaw("DELETE", `/locations/${locationId}`);

      default:
        throw new Error(`Unknown action: ${action}`);
    }
  },
};
