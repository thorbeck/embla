---
name: issue
description: Create an implementation plan from a GitHub issue without modifying source files or the issue.
argument-hint: "[issue number or GitHub issue URL]"
disable-model-invocation: true
---

# Plan GitHub Issue

Retrieve the specified GitHub issue with the GitHub MCP server.

- Interpret the argument as the issue number. For example, use `24` from `/issue 24`.
- If no repository is specified, use the current workspace repository.
- Read the issue description and relevant comments.
- Inspect referenced issues and dependencies.
- Analyze the current codebase and repository instructions.
- Identify discrepancies between the specification and implementation.
- Resolve ambiguities before making assumptions.
- Produce an actionable implementation plan with testing requirements.

Do not modify source files.
Do not close or modify the issue.
