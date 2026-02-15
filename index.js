// ============================================
// Dev Notes MCP Server
// A simple MCP server that saves, lists, and
// reads markdown notes in ~/dev-notes/
// ============================================

const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const fs = require("fs");
const path = require("path");
const { z } = require("zod");

// --------------------------------------------
// Configuration
// --------------------------------------------

// All notes are saved to ~/dev-notes/ as .md files
const NOTES_DIR = path.join(require("os").homedir(), "dev-notes");

// Create the notes directory if it doesn't exist
if (!fs.existsSync(NOTES_DIR)) {
  fs.mkdirSync(NOTES_DIR, { recursive: true });
}

// --------------------------------------------
// Helper: Convert a title to a safe filename
// --------------------------------------------
// Replaces spaces with hyphens and removes
// characters that aren't letters, numbers, or hyphens
function titleToFilename(title) {
  return title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

// --------------------------------------------
// Create the MCP Server
// --------------------------------------------
const server = new McpServer({
  name: "dev-notes-mcp",
  version: "1.0.0",
});

// --------------------------------------------
// Tool: save_note
// Saves a markdown file to ~/dev-notes/
// --------------------------------------------
server.tool(
  "save_note",
  "Save a new developer note as a markdown file",
  {
    title: z.string().describe("The title of the note (used as filename)"),
    content: z.string().describe("The markdown content of the note"),
  },
  async ({ title, content }) => {
    // Build the full file path
    const filename = titleToFilename(title) + ".md";
    const filepath = path.join(NOTES_DIR, filename);

    // Write the note with a markdown heading
    const markdown = `# ${title}\n\n${content}\n`;
    fs.writeFileSync(filepath, markdown, "utf-8");

    return {
      content: [
        {
          type: "text",
          text: `Note saved: ${filename} (in ~/dev-notes/)`,
        },
      ],
    };
  }
);

// --------------------------------------------
// Tool: list_notes
// Returns all saved note filenames
// --------------------------------------------
server.tool(
  "list_notes",
  "List all saved developer notes",
  {},
  async () => {
    // Read the directory and filter for .md files
    const files = fs.readdirSync(NOTES_DIR).filter((f) => f.endsWith(".md"));

    // Handle empty notes folder
    if (files.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: "No notes found in ~/dev-notes/",
          },
        ],
      };
    }

    // Return the list of filenames
    return {
      content: [
        {
          type: "text",
          text: `Found ${files.length} note(s):\n${files.map((f) => `  - ${f}`).join("\n")}`,
        },
      ],
    };
  }
);

// --------------------------------------------
// Tool: read_note
// Reads and returns the contents of a note
// --------------------------------------------
server.tool(
  "read_note",
  "Read the contents of a saved developer note",
  {
    title: z.string().describe("The title of the note to read"),
  },
  async ({ title }) => {
    // Build the file path from the title
    const filename = titleToFilename(title) + ".md";
    const filepath = path.join(NOTES_DIR, filename);

    // Check if the note exists
    if (!fs.existsSync(filepath)) {
      return {
        content: [
          {
            type: "text",
            text: `Note not found: ${filename}. Use list_notes to see available notes.`,
          },
        ],
      };
    }

    // Read and return the file contents
    const content = fs.readFileSync(filepath, "utf-8");

    return {
      content: [
        {
          type: "text",
          text: content,
        },
      ],
    };
  }
);

// --------------------------------------------
// Start the server
// --------------------------------------------
// MCP servers communicate over stdin/stdout
// using the stdio transport
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Dev Notes MCP server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
