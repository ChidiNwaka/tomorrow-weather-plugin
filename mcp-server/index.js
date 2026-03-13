import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { realtimeTool } from "./tools/realtime.js";
import { forecastTool } from "./tools/forecast.js";
import { historicalTool } from "./tools/historical.js";
import { alertsTool } from "./tools/alerts.js";
import { airQualityTool } from "./tools/air_quality.js";
import { routesTool } from "./tools/routes.js";
import { locationsTool } from "./tools/locations.js";

const server = new McpServer({
  name: "tomorrow-weather",
  version: "1.0.0",
});

const tools = [
  realtimeTool,
  forecastTool,
  historicalTool,
  alertsTool,
  airQualityTool,
  routesTool,
  locationsTool,
];

/**
 * Convert a JSON Schema "properties" object to a zod shape.
 * Handles: string, number, boolean, array of strings/objects, object with nested properties.
 */
function jsonSchemaToZod(properties = {}, required = []) {
  const shape = {};

  for (const [key, schema] of Object.entries(properties)) {
    let zodType;

    if (schema.type === "string") {
      zodType = schema.enum ? z.enum(schema.enum) : z.string();
    } else if (schema.type === "number") {
      zodType = z.number();
    } else if (schema.type === "boolean") {
      zodType = z.boolean();
    } else if (schema.type === "array") {
      const itemSchema = schema.items;
      if (itemSchema?.type === "string") {
        zodType = z.array(z.string());
      } else if (itemSchema?.type === "object") {
        const innerShape = jsonSchemaToZod(
          itemSchema.properties || {},
          itemSchema.required || []
        );
        zodType = z.array(z.object(innerShape));
      } else {
        zodType = z.array(z.unknown());
      }
    } else if (schema.type === "object") {
      const innerShape = jsonSchemaToZod(
        schema.properties || {},
        schema.required || []
      );
      zodType = z.object(innerShape);
    } else {
      zodType = z.unknown();
    }

    if (schema.description) {
      zodType = zodType.describe(schema.description);
    }

    if (!required.includes(key)) {
      zodType = zodType.optional();
      if (schema.default !== undefined) {
        zodType = zodType.default(schema.default);
      }
    }

    shape[key] = zodType;
  }

  return shape;
}

// Register all tools
for (const tool of tools) {
  const { properties = {}, required = [] } = tool.inputSchema;
  const zodShape = jsonSchemaToZod(properties, required);

  server.tool(tool.name, tool.description, zodShape, async (args) => {
    try {
      const result = await tool.handler(args);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (err) {
      return {
        content: [
          {
            type: "text",
            text: `Error: ${err.message}`,
          },
        ],
        isError: true,
      };
    }
  });
}

// Start
const transport = new StdioServerTransport();
await server.connect(transport);
