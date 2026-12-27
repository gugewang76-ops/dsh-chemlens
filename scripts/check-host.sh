#!/usr/bin/env bash
# Linux. Set DSH_MODULES to an existing DSH installation's node_modules.
# Usage: bash scripts/check-host.sh [path/to/dsh-chemlens-0.1.0.tgz [sha256]]
set -euo pipefail
umask 077
project=$(cd "$(dirname "$0")/.." && pwd -P)
host="${CHEMLENS_HOST_ROOT:-${CHEMLENS_WORKSPACE:-$HOME/workspace/dsh-chemlens}/host}"
mkdir -p "$host"
host=$(cd "$host" && pwd -P)
modules=$(realpath -e "${DSH_MODULES:?Set DSH_MODULES to a DSH node_modules directory}")
dsh="$modules/.bin/dsh"
test -x "$dsh"
run=$(mktemp -d "$host/check.XXXXXXXX")
# Never use an inherited daily DSH profile. Only a test home inside the dedicated
# test root may be overridden, and each invocation always has a unique profile.
test_home="$run/dsh-home"
if [[ -n "${DSH_HOME:-}" ]]; then
  override=$(realpath -m "$DSH_HOME")
  if [[ "$override" == "$host/"* ]]; then test_home="$override"; fi
fi
profile="chemlens-test-${run##*.}"
profile="${profile,,}"
mkdir -p "$run"/{work,home,tmp,cache,config} "$test_home"
isolated() {
  env -i HOME="$run/home" TMPDIR="$run/tmp" XDG_CACHE_HOME="$run/cache" \
    XDG_CONFIG_HOME="$run/config" PATH="$PATH" LANG=C.UTF-8 TZ=UTC CI=1 NO_COLOR=1 \
    DSH_MODULES="$modules" DSH_HOME="$test_home" DSH_PROFILE_DIR="$test_home/profiles/$profile" \
    npm_config_cache="$run/cache/npm" npm_config_userconfig=/dev/null npm_config_offline=true \
    npm_config_ignore_scripts=true npm_config_update_notifier=false npm_config_audit=false \
    "$@"
}
if [[ -n "${1:-}" ]]; then
  archive=$(realpath -e "$1")
else
  file=$(cd "$project" && isolated npm pack --ignore-scripts --silent --pack-destination "$host")
  archive="$host/$file"
fi
test -f "$archive"
digest=$(sha256sum "$archive" | cut -d' ' -f1)
if [[ -n "${2:-}" && "${2,,}" != "$digest" ]]; then
  echo 'Package SHA-256 does not match the expected value.' >&2
  exit 1
fi
cd "$run/work"
printf 'ChemLens · isolated install %s\nPackage SHA-256 %s\n' "${run##*/}" "$digest"
isolated "$dsh" --profile "$profile" --from-default-profile headless --dump-config >/dev/null
isolated "$dsh" plugin --profile "$profile" add --offline "$archive" >../install.log 2>&1 || {
  echo 'Offline installation failed. Check install.log in the isolated test directory.' >&2
  exit 1
}
isolated "$dsh" --profile "$profile" --dump-config | grep -F 'dsh-chemlens' >/dev/null
isolated node "$project/scripts/check-host.mjs" "$archive" >../host.json
cat ../host.json
echo 'PASS ChemLens host'
