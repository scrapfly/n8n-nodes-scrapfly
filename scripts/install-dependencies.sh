#!/usr/bin/env bash
# Installs the dev dependencies with n8n-workflow at the release named and every other one at the lowest or the
# highest release its range in package.json allows: lowest pins each to the oldest release of its range, their own
# dependencies resolved to the newest; highest resolves each to the newest. package.json and package-lock.json are
# rewritten in place, for a CI job.
#
# Usage: scripts/install-dependencies.sh lowest|highest N8N_WORKFLOW_VERSION
set -euo pipefail

mode=${1:?lowest or highest}
n8n_workflow=${2:?the n8n-workflow release}

case "$mode" in
  lowest | highest) ;;
  *) echo "unknown mode $mode: lowest or highest" >&2; exit 2 ;;
esac

if [ "$mode" = lowest ]; then
  for name in $(node -p 'Object.keys(require("./package.json").devDependencies).join(" ")'); do
    [ "$name" = n8n-workflow ] && continue
    range=$(node -p "require('./package.json').devDependencies['$name']")
    releases=$(npm view "$name" versions --json | node -e 'let s = ""; process.stdin.on("data", (d) => (s += d)).on("end", () => console.log([].concat(JSON.parse(s)).join(" ")))')
    # semver -r prints the releases the range takes, oldest first, prereleases left out.
    # shellcheck disable=SC2086
    lowest=$(npx --yes semver@7 -r "$range" $releases | head -1)
    if [ -z "$lowest" ]; then
      echo "$name: no release in $range" >&2
      exit 1
    fi
    npm pkg set "devDependencies.$name=$lowest"
  done
fi

npm pkg set "devDependencies.n8n-workflow=$n8n_workflow"
rm -f package-lock.json
npm install --no-audit --no-fund
