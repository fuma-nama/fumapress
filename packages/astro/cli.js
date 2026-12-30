#!/usr/bin/env node
import { getAgentGuide } from "@fumapress/core/agent";

const [command, guide] = process.argv.slice(2);

if (command === "agent") {
  console.log(await getAgentGuide("astro", guide));
} else {
  console.log(`
Usage: fumapress <command>

Commands:
  agent       Print a guide for AI agents to build the site (plan, write, design, features)
`);
}
