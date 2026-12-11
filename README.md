# FocusBoard

A clean, responsive task tracker built with vanilla HTML, CSS, and JavaScript. Tasks stay saved in the browser using `localStorage`, so they are still there after a refresh.

## Features

- Add tasks and mark them complete
- Filter by all, active, or completed
- Delete individual tasks or clear all completed tasks
- Automatically saves tasks in the browser
- Responsive layout for mobile and desktop
- No framework, build step, or dependencies

## Run it

Open `index.html` in a browser. For the best local development experience, use VS Code's Live Server extension.

## Files

- `index.html` — page structure
- `style.css` — responsive design and styling
- `script.js` — task behavior and browser storage

## Upload to GitHub

Install and sign in to the [GitHub CLI](https://cli.github.com/), then run these commands from the project folder:

```bash
gh auth login
git config user.name "Your Name"
git config user.email "YOUR_GITHUB_EMAIL"
git add index.html style.css script.js README.md .gitignore LICENSE
git commit -m "Build FocusBoard task tracker"
gh repo create focusboard --source=. --remote=origin --push
```

GitHub will ask whether the new repository should be public or private. To publish it with GitHub Pages, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save. GitHub Pages will show the live URL when deployment finishes.

## Deploy on AWS

The `aws/` folder contains an AWS CloudFormation template for private S3 storage served over HTTPS through CloudFront. The bucket blocks public access; CloudFront receives read access through Origin Access Control.

Follow [the AWS deployment guide](aws/DEPLOY.md) to create the stack and upload the three website files. The deployed site URL appears in the stack outputs.

