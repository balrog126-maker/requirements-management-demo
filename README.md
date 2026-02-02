# Requirements Management AI Sync Demo

This project is a high-fidelity demonstration of an Agentic AI workflow that synchronizes requirements from Outlook emails directly into Jira tickets.

## How to Reproduce the Experiment
1.  **Configure the Agent**: Use an AI agent with browser tools.
2.  **Define Instructions**: See `SyncEmailToJira.md` for the logic used.
3.  **Run the Sync**: Provide the agent with the Jira ID and Outlook source keyword.

## Deployment to Vercel
1.  **Push to GitHub**:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    # Create a new repo on GitHub and follow their instructions to link
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    git branch -M main
    git push -u origin main
    ```
2.  **Import to Vercel**:
    - Go to [vercel.com/new](https://vercel.com/new).
    - Link your GitHub account and select this repository.
    - Click **Deploy**.

## Local Development
```bash
npm install
npm run dev
```
