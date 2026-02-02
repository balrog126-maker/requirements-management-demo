# Reproduction Guide: Sync Email to Jira Experiment

This experiment demonstrates an Agentic AI workflow where an AI assistant bridges the gap between communication (Outlook) and project management (Jira).

## 1. Setup Environment
- Ensure you have an AI agent (like Antigravity) with browser access.
- Have access to an Outlook account and a Jira instance (e.g., Atlassian Cloud).

## 2. Define the Skill
The core of the experiment is the instruction set defined in `SyncEmailToJira.md`. This file tells the agent exactly how to:
- Search for emails with Jira IDs.
- Format comparisons into a summary table.
- Ask for user permission before modifying any data.

## 3. Execution
1. **Trigger**: Provide the agent with a goal: *"Sync the latest requirements from my email to Jira ID SCRUM-1."*
2. **Phase 1 (Discovery)**: The agent searches `https://outlook.office.com/mail/` for relevant keywords.
3. **Phase 2 (Analysis)**: The agent opens the Jira story at `https://[your-domain].atlassian.net/browse/[ID]`.
4. **Phase 3 (Comparison)**: The agent identifies additions or conflicts between the email and Jira.
5. **Phase 4 (Review)**: The agent presents a table to the user.
6. **Phase 5 (Action)**: Upon "Approval", the agent updates the Jira description field.

## 4. Key Lessons
- **Guardrails**: Always require explicit user approval (`Step 7`) before performing write actions.
- **Structured Output**: Using a comparison table (`Step 6`) makes it easy for humans to verify AI logic at a glance.
