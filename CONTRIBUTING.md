# Contributing to CloudSeven AI

CloudSeven AI is a learning project built around Sevi, an airline assistant for a fictional airline. At the current planning stage, documentation corrections, questions about the architecture, and feedback on the [development roadmap](README.md#development-roadmap) are welcome.

## Reporting issues

Open a [GitHub issue](https://github.com/riyons/cloudseven-ai/issues) for a question, bug report, or proposal. For documentation feedback, link to the relevant section. For a bug, describe what you expected, what happened, and how to reproduce it. Use fictional passenger and booking data in examples.

## Submitting a change

1. Fork [CloudSeven AI](https://github.com/riyons/cloudseven-ai) on GitHub. Copy the clone URL from **Code** on your fork.
2. Clone your fork, enter the project directory, and create a descriptive branch from `main`. Replace `YOUR-USERNAME` with your GitHub username in this example.

   ```bash
   git clone https://github.com/YOUR-USERNAME/cloudseven-ai.git
   cd cloudseven-ai
   git switch -c clarify-roadmap main
   ```

3. Make your change and check it. For documentation, preview the Markdown and verify any links or images you changed. The repository currently has no application test suite.
4. Commit your changes and push the branch to your fork. For the example above, run `git push -u origin clarify-roadmap` after committing.
5. Open a pull request from your branch into `riyons/cloudseven-ai` on `main`. Explain what changed, why, and how you checked it. Link any related issue and respond to review feedback.

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) when participating.
