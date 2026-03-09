import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { chromium, Browser, Page } from "playwright";
import { z } from "zod";
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SCREENSHOT_DIR = path.join(__dirname, 'screenshots');

// Create folder
if (!fs.existsSync(SCREENSHOT_DIR)){
    fs.mkdirSync(SCREENSHOT_DIR);
}


// Global variables to hold browser instance
let browser: Browser | null = null;
let page: Page | null = null;

// Server Setup
const server = new Server(
  {
    name: "playwright-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// 🛠️ TOOLS DEFINE 

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "launch_browser",
        description: "Opens a new browser window (Visible/Headed mode)",
        inputSchema: { type: "object", properties: {} },
      },
      {
        name: "navigate",
        description: "Go to a specific URL",
        inputSchema: {
          type: "object",
          properties: {
            url: { type: "string", description: "The URL to visit" },
          },
          required: ["url"],
        },
      },
      {
        name: "click_element",
        description: "Click on an element using a selector",
        inputSchema: {
          type: "object",
          properties: {
            selector: { type: "string", description: "CSS or XPath selector" },
          },
          required: ["selector"],
        },
      },

{
  name: "fill_element",
  description: "Fill a text input element with a specific value",
  inputSchema: {
    type: "object",
    properties: {
      selector: { type: "string", description: "CSS or XPath selector for the input field" },
      value: { type: "string", description: "The text to type into the field" }
    },
    required: ["selector", "value"]
  }
},

{
  name: "press_key",
  description: "Press a specific key (e.g., 'Enter', 'Tab', 'Escape')",
  inputSchema: {
    type: "object",
    properties: {
      key: { type: "string", description: "Name of the key (e.g., 'Enter')" },
      selector: { type: "string", description: "Optional: Selector to focus before pressing" }
    },
    required: ["key"]
  }
}
,

      {
        name: "take_screenshot",
        description: "Take a screenshot of the current page",
        inputSchema: {
          type: "object",
          properties: {
            name: { type: "string", description: "Name of the screenshot file" },
          },
        },
      },
      {
        name: "close_browser",
        description: "Close the browser",
        inputSchema: { type: "object", properties: {} },
      },
    ],
  };
});

// ⚙️ TOOLS LOGIC (Implementation)
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  
  // 1. Browser Launch
  if (request.params.name === "launch_browser") {
    if (!browser) {
      browser = await chromium.launch({ headless: false }); // Headless: false ta ke hum dekh sakein
      const context = await browser.newContext();
      page = await context.newPage();
      return { content: [{ type: "text", text: "Browser launched successfully!" }] };
    }
    return { content: [{ type: "text", text: "Browser is already open." }] };
  }

  if (!page) {
    return { content: [{ type: "text", text: "Error: Please run 'launch_browser' first." }] };
  }

  try {
    // 2. Navigate
    if (request.params.name === "navigate") {
      const { url } = request.params.arguments as { url: string };
      await page.goto(url);
      return { content: [{ type: "text", text: `Mapsd to ${url}` }] };
    }

    // 3. Click
    if (request.params.name === "click_element") {
      const { selector } = request.params.arguments as { selector: string };
      await page.click(selector);
      return { content: [{ type: "text", text: `Clicked on ${selector}` }] };
    }

if (request.params.name === "fill_element") {
  const args = request.params.arguments as { selector: string; value: string };
  
  await page.fill(args.selector, args.value);
  
  return {
    content: [{ type: "text", text: `Successfully filled '${args.value}' into selector: '${args.selector}'` }],
  };
}

if (request.params.name === "press_key") {
  const args = request.params.arguments as { key: string; selector?: string };
  if (args.selector) {
    await page.press(args.selector, args.key);
  } else {
    await page.keyboard.press(args.key);
  }
  return { content: [{ type: "text", text: `Pressed key: ${args.key}` }] };
}

    // 4. Screenshot
 if (request.params.name === "take_screenshot") {
  const args = request.params.arguments as { name?: string };
  const filename = args.name ? `${args.name}.png` : `screenshot-${Date.now()}.png`;

  const filePath = path.join(SCREENSHOT_DIR, filename);

  await page.screenshot({ path: filePath });
  return { content: [{ type: "text", text: `Screenshot saved at: ${filePath}` }] };
}

    // 5. Close
    if (request.params.name === "close_browser") {
      await browser?.close();
      browser = null;
      page = null;
      return { content: [{ type: "text", text: "Browser closed." }] };
    }

    throw new Error("Tool not found");
  } catch (error) {
    return { 
        content: [{ type: "text", text: `Error: ${(error as Error).message}` }],
        isError: true,
    };
  }
});

// Server Start
async function runServer() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Playwright MCP Server running on Stdio...");
}

runServer().catch(console.error);