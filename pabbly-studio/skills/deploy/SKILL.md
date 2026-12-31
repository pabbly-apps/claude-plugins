---
name: deploy
description: Publish this session's waiting changes to a Pabbly Studio app and confirm they are live. Use when the user says deploy, publish or put it live for a Pabbly Studio app.
allowed-tools: mcp__plugin_pabbly-studio_studio__list_apps, mcp__plugin_pabbly-studio_studio__get_app, mcp__plugin_pabbly-studio_studio__read_file, mcp__plugin_pabbly-studio_studio__edit_file, mcp__plugin_pabbly-studio_studio__write_file, mcp__plugin_pabbly-studio_studio__deploy
---

# Deploy a Pabbly Studio app

1. Call `deploy`, with the `change` value this session's earlier answers returned, if there is one.
2. If it is refused, fix what the answer names and deploy again.
3. Call `get_app` until `lastBuild` shows success or failure.
4. Report the live version and the address. If `stillNotLive` lists other work, say whose it is and that it was left as it is.
