# Skill: Sync Email Update to Jira

## Description
Finds a specific Jira-related email in Outlook, compares it to the Jira story, and updates Jira after user confirmation.

## Instructions
1. **Navigate to Outlook:** Go to `https://outlook.office.com/mail/`.
2. **Locate Email:** Find the latest email containing a Jira ID (e.g., PROJ-1) in the subject or body.
3. **Extract Content:** Copy the email body and the Jira ID.
4. **Navigate to Jira:** Go to your Jira domain: `https://balrog126.atlassian.net/browse/SCRUM-1` followed by the extracted Jira ID.
5. **Analyze & Compare:**
    - Read the current Jira Description.
    - Compare the Email requirements against the Jira Description.
    - Identify any conflicts (e.g., different numbers) or additions.
6. **Present Findings:** Display a "Comparison Summary" to the user using a table format. 
7. **Request Permission:** Ask: "Would you like me to update the Jira story with these changes?"
8. **Execute Update:** - If user says "Yes" or "Approve", click the Description area in Jira to enter edit mode.
    - Update the text to reflect the email's requirements.
    - Click the 'Save' (checkbook icon) or 'Tick' button.