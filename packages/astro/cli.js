#!/usr/bin/env node
import { getAgentGuide } from "@fumapress/core/agent";

const [command, guide] = process.argv.slice(2);

if (command === "agent") {
  console.log(await getAgentGuide("astro", guide));
} else {
  console.log(`
Usage: fumapress <command>

Commands:
  agent       List the guides for AI agents (plan, write, design, features)
`);
}
