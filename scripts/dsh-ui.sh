#!/usr/bin/env bash
set -euo pipefail
umask 077
root="$(cd "$(dirname "$0")/.." && pwd -P)"
: "${DSH_MODULES:?Provide the DSH runtime node_modules directory}"
: "${CL_QA:?Provide an isolated QA directory}"
dsh="$DSH_MODULES/.bin/dsh"
pkg="$(realpath "$1")"
mkdir -p "$CL_QA"
run=$(mktemp -d "$CL_QA/web.XXXXXXXX")
echo "Using $run"
mkdir -p "$run"/{tmp,home,work}
cd "$run/work"
profile=chemlens-check
isolated() {
  env -i PATH="$PATH" LANG=C.UTF-8 TZ=Asia/Shanghai HOME="$run/home" DSH_HOME="$run/profile" \
    TMPDIR="$run/tmp" XDG_CONFIG_HOME="$run/home/config" XDG_CACHE_HOME="$run/home/cache" \
    npm_config_offline=true npm_config_cache="$run/cache" npm_config_update_notifier=false \
    DEEPSEEK_BASE_URL=http://127.0.0.1:1/anthropic DEEPSEEK_API_KEY="test-$(node -p 'crypto.randomUUID()')" \
    NO_COLOR=1 CI=1 "$@"
}
isolated "$dsh" --profile "$profile" --from-default-profile web --dump-config >/dev/null
isolated "$dsh" plugin --profile "$profile" add --offline "$pkg" >"$run/install.log" 2>&1 || { tail -15 "$run/install.log"; exit 1; }
isolated "$dsh" --profile "$profile" --dump-config | grep -F 'dsh-chemlens'
env -i PATH="$PATH" LANG=C.UTF-8 TZ=Asia/Shanghai HOME="$run/home" DSH_HOME="$run/profile" \
    TMPDIR="$run/tmp" XDG_CONFIG_HOME="$run/home/config" XDG_CACHE_HOME="$run/home/cache" \
    npm_config_offline=true npm_config_cache="$run/cache" npm_config_update_notifier=false \
    DEEPSEEK_BASE_URL=http://127.0.0.1:1/anthropic DEEPSEEK_API_KEY="test-$(node -p 'crypto.randomUUID()')" \
    NO_COLOR=1 CI=1 node "$DSH_MODULES/@deepseek-ai/dsh/lib/bin.js" --profile "$profile" \
    --host 127.0.0.1 --port 0 --no-open > "$run/server.log" 2>&1 </dev/null &
pid=$!
cleanup(){ kill "$pid" 2>/dev/null || true; wait "$pid" 2>/dev/null || true; : > "$run/server.log"; }
trap cleanup EXIT
url=''
for i in {1..210}; do
  kill -0 "$pid" 2>/dev/null || break
  url=$(grep -Eo 'http://127\.0\.0\.1:[0-9]+/\?token=[a-zA-Z0-9._~%+-]+' "$run/server.log" 2>/dev/null |head -1||true)
  [[ -n "$url" ]] && break
  sleep .20
done
if [[ -z "$url" ]]; then tail -14 "$run/server.log" | sed -E 's/(token=)[^[:space:]]+/\1[redacted]/g';exit 1;fi
export CL_HOST="$url"
cd "$root"
node scripts/ui.mjs 2>&1 |sed -u -E 's/(token=)[^[:space:]]+/\1[redacted]/g'
