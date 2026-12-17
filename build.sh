#!/usr/bin/env bash

# Build a production-ready, self-contained version of the app in ./build.
#
# The app lives in ./main. This script assembles ./build from main/'s files,
# derives a standalone lockfile for it from the workspace lockfile (so the
# install stays reproducible), installs the dependencies, compiles the
# TypeScript (the compiler needs the devDependencies' type packages), prunes
# the tree back to production-only, and removes the .ts source files.

# Turn the workspace lockfile into a standalone one for ./build: keep the
# settings, packages and snapshots sections, and reduce the importers to the
# "main" importer, renamed to "." (the standalone project's importer key).
make-build-lock() {
  node <<'NODE' > build/pnpm-lock.yaml
const fs = require("fs");
const lines = fs.readFileSync("pnpm-lock.yaml", "utf8").split("\n");
const sep = lines.findIndex((l, i) => i > 0 && l === "---");
const doc = lines.slice(sep + 1);
const imp = doc.findIndex((l) => l === "importers:");
let impEnd = doc.length;
for (let i = imp + 1; i < doc.length; i++) {
  if (/^\S/.test(doc[i])) { impEnd = i; break; }
}
const block = doc.slice(imp + 1, impEnd);
const mi = block.findIndex((l) => l === "  main:");
let mEnd = block.length;
for (let i = mi + 1; i < block.length; i++) {
  if (/^  \S/.test(block[i])) { mEnd = i; break; }
}
const main = block.slice(mi + 1, mEnd);
const out = [
  ...doc.slice(0, imp),
  "importers:",
  "",
  "  .:",
  ...main,
  ...doc.slice(impEnd),
];
process.stdout.write(out.join("\n"));
NODE
}

rm -rf ./build && \
mkdir -p ./build/prisma && \
cp -ar ./main/src/. ./build/ && \
cp -ar ./main/prisma/. ./build/prisma && \
cp ./main/package.json ./main/tsconfig.json ./build/ && \
make-build-lock && \
printf 'packages:\n  - .\nallowBuilds:\n  "@prisma/client": true\n  "@prisma/engines": true\n  bcrypt: true\n  prisma: true\n' > ./build/pnpm-workspace.yaml && \
cd ./build && \
pnpm install --frozen-lockfile && \
./node_modules/.bin/tsc --project ./tsconfig.json && \
pnpm prune --prod && \
find ./ -name "*.ts" -type f -delete