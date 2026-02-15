# Dev Notes MCP Server

This MCP server allows Claude Code to save, list, and read development notes stored locally as markdown files. Notes are saved in the ~/dev-notes/ directory and are automatically created if the folder does not exist.

The server includes three tools:
- save_note: Saves a markdown note using a title and content.
- list_notes: Returns all saved note filenames.
- read_note: Reads and returns the content of a selected note.

Installation:
1. Run npm install
2. Register the server using:
   claude mcp add --transport stdio dev-notes node /full/path/to/index.js
3. Restart Claude Code and run /mcp

Example usage:
- “Save a note titled project ideas with content Brainstorm app features.”
- “List my dev notes.”
- “Read the note project ideas.”

