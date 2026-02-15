# Process Documentation

## What I Built
I built a simple MCP server called Dev Notes. It provides three tools: save_note, list_notes, and read_note. The server stores markdown files in a local ~/dev-notes/ folder. Titles are converted into safe filenames and saved as .md files. I chose this idea because it is simple but demonstrates file system interaction, multiple tools, and persistent data storage.

## How Claude Code Helped
Claude Code helped generate the initial server structure using the @modelcontextprotocol/sdk. I used a clear prompt describing each tool and its inputs. When I encountered issues registering the server, I asked for clarification and learned that the claude mcp add command must be run in my normal terminal, not inside Claude Code.

## Debugging Journey
The main issue I encountered was trying to register the MCP server inside a Claude Code session. This caused an error about nested sessions. I fixed it by running the command in my Mac Terminal instead. After that, the server registered correctly.

## How MCP Works
An MCP server runs locally and communicates with Claude Code using stdio transport. It exposes tools with defined inputs and outputs. When Claude uses a tool, it sends structured data to the server, which processes it and returns a response.

## What I’d Do Differently
Next time, I would carefully review the MCP documentation first to avoid configuration mistakes.
