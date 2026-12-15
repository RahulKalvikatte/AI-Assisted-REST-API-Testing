# MCP and AI Agent-Assisted API Testing

## Overview

This module demonstrates the integration of Model Context Protocol (MCP) with an existing REST API automation framework.

It enables an AI assistant to execute predefined Newman test suites using natural language instructions and analyze the returned execution results.

## Technology Stack

- Model Context Protocol (MCP)
- MCP JavaScript SDK
- Node.js
- JavaScript
- Postman
- Newman
- MCP Inspector
- GitHub Copilot Agent Mode
- Visual Studio Code

## Architecture

```text
User Instruction
       |
GitHub Copilot Agent
       |
MCP Server (STDIO)
       |
Newman Test Execution
       |
Restful Booker REST API
       |
Execution Results
       |
AI-Assisted Result Analysis
```

## Available MCP Tools

| Tool | Description |
|---|---|
| run_crud_tests | Executes CRUD and negative API tests |
| run_boundary_tests | Executes CSV-driven boundary value tests |
| run_all_tests | Executes the complete API regression suite |

## Installation

Install project dependencies from the project root:

```bash
npm ci
```

## Start MCP Server

```bash
node mcp/server.mjs
```

## Test Using MCP Inspector

```bash
npx @modelcontextprotocol/inspector node mcp/server.mjs
```

Connect to the server, navigate to the Tools section, list available tools, and execute the required test suite.

## GitHub Copilot Integration

Configure the MCP server using `.vscode/mcp.json`.

```json
{
    "servers": {
        "restful-booker-testing": {
            "type": "stdio",
            "command": "node",
            "args": [
                "${workspaceFolder}/mcp/server.mjs"
            ]
        }
    }
}
```

Start the MCP server through Visual Studio Code and enable the available tools in GitHub Copilot Agent mode.

## Sample AI Agent Prompts

### CRUD Testing

Use the run_crud_tests MCP tool to execute CRUD and negative API tests. Summarize the actual execution results.

### Boundary Value Testing

Use the run_boundary_tests MCP tool to execute boundary value tests and identify potential input validation gaps.

### Complete Regression Testing

Use the run_all_tests MCP tool to execute the complete regression suite and generate a QA execution summary based on actual tool output.

## Validation Results

| Validation Activity | Status |
|---|---|
| MCP server startup | Passed |
| MCP Inspector connection | Passed |
| MCP tool discovery | Passed |
| CRUD tool execution | Passed |
| Boundary tool execution | Passed |
| Complete regression tool execution | Passed |
| GitHub Copilot integration | Passed |
| AI agent-assisted tool execution | Passed |

## Automation Baseline

| Metric | CRUD Suite | Boundary Suite | Total |
|---|---:|---:|---:|
| Request executions | 14 | 15 | 29 |
| Assertion executions | 49 | 30 | 79 |
| Passed assertions | 49 | 30 | 79 |
| Failed assertions | 0 | 0 | 0 |

These figures represent the previously successful Newman automation baseline. Results may vary between executions because the application is a shared public demo API.

## Security and Reliability

- Only predefined test execution commands are exposed.
- Arbitrary command execution is not exposed as an MCP tool.
- Test execution timeouts are configured.
- Execution errors are returned to the MCP client.
- Test results are based on actual Newman output.
- AI-generated analysis requires human review.

## Limitations

- The framework depends on public API availability.
- GitHub Copilot availability and usage limits depend on the user's account.
- The AI agent invokes predefined test suites rather than independently generating automation scripts.
- Potential defects require business requirement confirmation.
- Screenshot evidence was not captured during the MCP demonstration.

## Conclusion

This module demonstrates practical MCP integration and AI agent-assisted software testing by connecting an AI assistant to an existing API automation framework.

The implementation supports natural language-driven test execution, automated regression testing, and AI-assisted result analysis while maintaining deterministic test execution through Newman.