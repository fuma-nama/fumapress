#!/usr/bin/env node
import { agentGuide } from "@fumapress/core/agent";

if (process.argv[2] === "agent") {
  console.log(agentGuide);
} else {
  console.log(`
Usage: fumapress <command>

Commands:
  agent       Print the guide for AI agents to set up docs, from creating the site
`);
}
