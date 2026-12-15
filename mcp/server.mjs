
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { exec } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { mkdir } from "node:fs/promises";

const execAsync = promisify(exec);

const projectRoot = fileURLToPath(
    new URL("../", import.meta.url)
);

// Initialize MCP server
const server = new McpServer({
    name: "restful-booker-testing",
    version: "1.0.0"
});

// Reusable test execution function
async function executeTests(command) {
    try {
        await mkdir(
            new URL("../reports/", import.meta.url),
            { recursive: true }
        );

        const { stdout } = await execAsync(command, {
            cwd: projectRoot,
            timeout: 180000,
            maxBuffer: 5 * 1024 * 1024
        });

        return {
            content: [
                {
                    type: "text",
                    text: `Test execution successful.\n\n${stdout}`
                }
            ]
        };

    } catch (error) {
        return {
            isError: true,
            content: [
                {
                    type: "text",
                    text: `Test execution failed.\n\n${
                        error.stdout || ""
                    }\n${error.stderr || error.message}`
                }
            ]
        };
    }
}

// Tool 1: CRUD and negative tests
server.registerTool(
    "run_crud_tests",
    {
        description: "Execute CRUD and negative API automation tests.",
        inputSchema: {}
    },
    async () => executeTests("npm run test:crud")
);

// Tool 2: Boundary value tests
server.registerTool(
    "run_boundary_tests",
    {
        description: "Execute CSV-driven boundary value API tests.",
        inputSchema: {}
    },
    async () => executeTests("npm run test:boundary")
);

// Tool 3: Complete regression suite
server.registerTool(
    "run_all_tests",
    {
        description: "Execute CRUD, negative and boundary API test suites.",
        inputSchema: {}
    },
    async () => executeTests("npm test")
);

// Start MCP server
const transport = new StdioServerTransport();

await server.connect(transport);

console.error("Restful Booker MCP Testing Server started.");
