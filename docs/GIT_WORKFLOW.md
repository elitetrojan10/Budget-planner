# Tripwise Git walkthrough

## Inspect the project

Run these commands in Git Bash from a folder that does not already contain Budget-planner.

```sh
git clone https://github.com/elitetrojan10/Budget-planner.git
cd Budget-planner
git branch -a
git log --oneline --graph --decorate --all -10
```

- `clone` downloads the repository and names the GitHub remote `origin`.
- `branch -a` shows local branches and remote-tracking branches. The star marks your current branch.
- `log` shows commits and the branches pointing to them. Two lines can share a starting commit and then diverge.

For an existing clone, run `git fetch origin` inside the project before listing branches. Fetch updates the remote-tracking branches and leaves your working files alone.

## Review a change before merging

While the two review branches are available, compare each with main.

```sh
git diff --stat origin/main...origin/docs/git-workflow
git diff origin/main...origin/test/day-trip
```

The three dots compare the shared starting point with the tip of the second branch. The first command summarizes file changes. The second shows the test code line by line. Press **q** to exit the viewer if needed.

Open [pull request #1](https://github.com/elitetrojan10/Budget-planner/pull/1). Check the target branch (`main`) and the source branch (`test/day-trip`). **Commits** shows the saved change. **Files changed** shows the same additions as the second diff above.

To run the tests in a fresh clone with Node.js 18 or newer:

```sh
git switch test/day-trip
node --test tests/budget.test.js tests/day-trip.test.js
git switch main
```

Check the arithmetic yourself. Two people at ₹350 each plus ₹100 for the group cost ₹800. Adding a third person raises the total to ₹1,150. The group fee stays the same.

## Make a new contribution

The following is an example for a future change. Start on an up-to-date main branch with a clean working tree.

```sh
git status
git switch main
git pull --ff-only origin main
git switch -c docs/example-calculation
```

Edit README.md to explain a calculation, save it, then review and publish your change.

```sh
git diff -- README.md
git add README.md
git diff --staged
git commit -m "Explain how group extras affect the trip total"
git push -u origin docs/example-calculation
```

`switch -c` creates a branch and switches to it. `add` stages the file, `commit` records the staged snapshot locally, and `push -u` publishes the branch and sets its upstream.

On GitHub, choose **Pull requests → New pull request**. Set the base to `main` and compare to `docs/example-calculation`. Review the diff, describe the change and create the pull request. Merging is a separate step after review.

A **git pull** updates your local branch from a remote. A **pull request** asks for a branch to be reviewed and merged. GitHub records commits and pull requests, but it does not provide a transcript of local terminal commands.
