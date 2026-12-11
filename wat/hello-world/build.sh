#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

out="../../web/wat/hello-world/native"
mkdir -p "$out"
wasm-tools parse hello.wat -o "$out/hello.wasm"
