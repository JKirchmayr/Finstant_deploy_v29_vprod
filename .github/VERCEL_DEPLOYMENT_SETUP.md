# Vercel Deployment Setup via GitHub Actions

This guide will help you configure GitHub Actions to automatically deploy your application to Vercel on every push to any branch.

## Prerequisites

- Your project is already connected to Vercel
- You have admin access to both your GitHub repository and Vercel project

## Setup Instructions

### 1. Get Your Vercel Token

1. Go to [Vercel Account Settings → Tokens](https://vercel.com/account/tokens)
2. Click **Create Token**
3. Give it a name (e.g., "GitHub Actions Deploy")
4. Set the scope to your desired access level
5. Click **Create** and copy the token (you won't see it again!)

### 2. Get Your Vercel Project IDs

You need two IDs: `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`

**Option A: From `.vercel/project.json` (if you have deployed locally)**

If you've run `vercel` CLI locally, you'll find these in `.vercel/project.json`:

```bash
cat .vercel/project.json
```

**Option B: Using Vercel CLI**

```bash
# Install Vercel CLI globally if you haven't
npm install -g vercel

# Login to Vercel
vercel login

# Link your project (run this in your project directory)
vercel link

# This will create a .vercel directory with project.json
cat .vercel/project.json
```

You'll see something like:

```json
{
  "orgId": "team_xxxxxxxxxxxx",
  "projectId": "prj_xxxxxxxxxxxx"
}
```

**Option C: From Vercel Dashboard**

1. Go to your project on [Vercel Dashboard](https://vercel.com/dashboard)
2. Go to **Settings** → **General**
3. **Project ID** is shown in the settings
4. **Org ID**: Click on your team/account name in the top-left, then go to **Settings** → **General**

### 3. Add Secrets to GitHub Repository

1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add the following three secrets:

| Secret Name | Value | Description |
|-------------|-------|-------------|
| `VERCEL_TOKEN` | Your Vercel token from step 1 | Authentication token |
| `VERCEL_ORG_ID` | Your Vercel org/team ID | Organization identifier |
| `VERCEL_PROJECT_ID` | Your Vercel project ID | Project identifier |

### 4. Test the Workflow

Once you've added all three secrets:

1. Make a commit and push to any branch:
   ```bash
   git add .
   git commit -m "Add GitHub Actions deployment workflow"
   git push
   ```

2. Go to the **Actions** tab in your GitHub repository
3. You should see the "Deploy to Vercel" workflow running
4. Once complete, the deployment URL will appear in the workflow summary

## How It Works

### Branch Strategy

- **`main` branch** → Deploys to **Production**
- **All other branches** → Deploys to **Preview** (with unique URLs)

### Features

✅ Automatic deployment on every push  
✅ Preview deployments for all branches  
✅ Production deployment for `main` branch  
✅ Deployment URL commented on Pull Requests (when applicable)  
✅ Deployment summary in GitHub Actions output  
✅ Uses Vercel's pre-built deployment for faster builds  

### Workflow Triggers

The workflow triggers on:
- Push to any branch
- You can modify the trigger in `.github/workflows/deploy-vercel.yml`

## Troubleshooting

### Common Issues

**Problem:** Workflow fails with "Error: Invalid token"
- **Solution:** Double-check your `VERCEL_TOKEN` is correctly copied and added to GitHub Secrets

**Problem:** "Project not found" error
- **Solution:** Verify `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` match your Vercel project

**Problem:** Build fails during deployment
- **Solution:** Check the GitHub Actions logs for specific build errors. Ensure your project builds locally with `npm run build`

**Problem:** Deployment works but environment variables are missing
- **Solution:** Set environment variables in Vercel Dashboard under **Settings** → **Environment Variables**

### Manual Deployment

If you need to manually trigger a deployment, you can modify the workflow to include:

```yaml
on:
  push:
    branches:
      - '**'
  workflow_dispatch: # Allows manual triggering from GitHub UI
```

## Additional Configuration

### Deploy Specific Branches Only

If you want to deploy only specific branches instead of all branches, modify the workflow:

```yaml
on:
  push:
    branches:
      - main
      - dev
      - staging
```

### Skip Deployments

To skip a deployment, include `[skip ci]` or `[ci skip]` in your commit message:

```bash
git commit -m "Update documentation [skip ci]"
```

## Security Notes

- Never commit your Vercel token to the repository
- Keep your secrets in GitHub Secrets only
- Regularly rotate your Vercel tokens
- Use the minimum required scope for your Vercel token

## Support

For issues related to:
- **GitHub Actions**: Check the Actions tab in your repository
- **Vercel Deployments**: Visit [Vercel Dashboard](https://vercel.com/dashboard)
- **Vercel CLI**: See [Vercel CLI Documentation](https://vercel.com/docs/cli)

