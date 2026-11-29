
#!/usr/bin/env bash
set -euo pipefail

MODE="${1:---dry-run}"
ROOT="."

if [[ "$MODE" != "--dry-run" && "$MODE" != "--delete" ]]; then
  echo "Usage: $0 [--dry-run|--delete]"
  exit 1
fi

TARGETS=(
  node_modules
  .next
  out
  dist
  build
  .angular
  .nuxt
  .output
  .vue-cli
  .svelte-kit
  .astro
  .cache
  .parcel-cache
  .turbo
  .nx
  .webpack
  .jest
  coverage
  storybook-static
)

# Find target directories, but never traverse .git or .venv.
# Prune matched targets so nested dependencies are not traversed.
FIND_ARGS=(
  "$ROOT"
  -type d
  \( -name .git -o -name .venv \) -prune
  -o
  -type d
  \(
)

for i in "${!TARGETS[@]}"; do
  (( i == 0 )) || FIND_ARGS+=( -o )
  FIND_ARGS+=( -name "${TARGETS[$i]}" )
done

FIND_ARGS+=( \) -prune -print0 )

while IFS= read -r -d '' dir; do
  if [[ "$MODE" == "--dry-run" ]]; then
    printf '[DRY-RUN] Would remove: %s\n' "$dir"
  else
    printf '[DELETE] %s\n' "$dir"
    rm -rf -- "$dir"
  fi
done < <(find "${FIND_ARGS[@]}")

# Remove TypeScript / ESLint cache files, excluding protected directories.
while IFS= read -r -d '' file; do
  if [[ "$MODE" == "--dry-run" ]]; then
    printf '[DRY-RUN] Would remove: %s\n' "$file"
  else
    rm -f -- "$file"
    printf '[DELETE] %s\n' "$file"
  fi
done < <(
  find "$ROOT" \
    \( -type d \( -name node_modules -o -name .git -o -name .venv \) -prune \) \
    -o -type f \( -name '*.tsbuildinfo' -o -name '.eslintcache' \) -print0
)

echo "Finished."
