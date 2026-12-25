# Frontend CI Workflow Documentation

## 1. Overview

This document describes the GitHub Actions Continuous Integration (CI) workflow configured for the Travel Planner frontend application.

The purpose of this workflow is to automatically validate frontend code by installing project dependencies and executing a production build. This helps identify build-related issues before changes are merged into the development or main branches.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend application framework |
| Vite | Frontend build tool |
| Node.js 22 | JavaScript runtime |
| npm | Package and dependency management |
| GitHub Actions | CI automation platform |

## 3. Workflow File Structure

The workflow is maintained inside the frontend repository using the following directory structure:

```text
frontend/
├── .github/
│   └── workflows/
│       └── frontend-ci.yml
├── src/
├── public/
├── package.json
├── package-lock.json
└── vite.config.js
```

**Workflow file:** `.github/workflows/frontend-ci.yml`

## 4. Workflow Triggers

The workflow is configured to execute automatically under the following conditions:

- When a Pull Request is created targeting the `develop` branch.
- When a Pull Request is created targeting the `main` branch.
- When code is pushed directly to the `develop` branch.
- When code is pushed directly to the `main` branch.

These triggers help validate code changes before they are integrated into the main development branches.

## 5. GitHub Actions Configuration

The following YAML configuration is used to automate the frontend build process.

```yaml
name: Frontend CI

on:
  pull_request:
    branches:
      - main
      - develop

  push:
    branches:
      - main
      - develop

jobs:
  frontend-build:
    name: Build Frontend
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install Dependencies
        run: npm ci

      - name: Build Frontend
        run: npm run build
```

## 6. Workflow Execution Steps

### Step 1: Checkout Repository

The `actions/checkout@v4` action retrieves the frontend source code from the GitHub repository so that the workflow can access the project files.

### Step 2: Setup Node.js

The `actions/setup-node@v4` action configures Node.js version 22 in the GitHub Actions runner.

It also enables npm dependency caching to improve workflow execution time.

### Step 3: Install Dependencies

The following command installs the dependencies defined in `package-lock.json`.

```bash
npm ci
```

This ensures that the build uses the dependencies specified in the project's lock file.

### Step 4: Build Frontend

The following command executes the production build using Vite.

```bash
npm run build
```

This verifies that the frontend application can be compiled successfully.

If the build encounters an error, GitHub Actions marks the workflow as failed and displays the corresponding error logs.

## 7. Workflow Execution and Verification

The workflow can be verified through the following process:

1. Push the workflow configuration to the GitHub repository.
2. Create a feature branch or use the project setup branch.
3. Create a Pull Request targeting `develop`.
4. Navigate to the repository's **Actions** tab.
5. Open the Frontend CI workflow execution.
6. Check the status of each execution step.

### Expected Results

| Workflow Step | Expected Result |
|---|---|
| Checkout Repository | Successful |
| Setup Node.js | Successful |
| Install Dependencies | Successful |
| Build Frontend | Successful |

A green check mark indicates successful execution. If any step fails, GitHub Actions displays the failure details and logs.

## 8. Acceptance Criteria Mapping

| User Story Acceptance Criteria | Implementation |
|---|---|
| GitHub Actions workflow is configured | `frontend-ci.yml` |
| Frontend build executes successfully | `npm run build` |
| Workflow runs automatically when a PR is created | `pull_request` trigger |
| Build failures are visible in GitHub Actions | Workflow execution status and logs |

## 9. Conclusion

The frontend CI workflow automates dependency installation and production build validation for the Travel Planner frontend application.

By executing these checks automatically when Pull Requests are created, the development team can identify frontend build issues earlier and improve the reliability of code integration.

**Note:** This workflow validates the frontend production build. Separate linting and automated unit-test steps are not included in the current configuration.