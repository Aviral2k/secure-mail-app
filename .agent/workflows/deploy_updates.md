---
description: How to push updates to GitHub and trigger deployments
---

# Deploying Updates

This workflow describes how to save your latest changes to GitHub, which will automatically trigger new builds on Vercel (Frontend) and Railway (Backend).

1.  **Check Status**: See which files have changed.
    ```bash
    git status
    ```

2.  **Stage Changes**: Add all modified files to the staging area.
    ```bash
    git add .
    ```

3.  **Commit Changes**: Save the changes with a descriptive message.
    ```bash
    git commit -m "Implement functional UI: Wallet, Search, Star, Logout"
    ```

4.  **Push to GitHub**: Upload the commits to the remote repository.
    ```bash
    git push origin main
    ```

## What happens next?

-   **Vercel**: Will detect the push to `main` and automatically rebuild the Frontend.
-   **Railway**: Will detect the push to `main` and automatically rebuild the Backend.

## Verification

-   Check the **Vercel Dashboard** to see the new deployment URL.
-   Check the **Railway Dashboard** to ensure the server restarted successfully.
