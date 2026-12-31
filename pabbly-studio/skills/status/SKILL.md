---
name: status
description: Show what is live and what is not live yet on a Pabbly Studio app. Use when the user asks whether their change is live or what is waiting.
allowed-tools: mcp__plugin_pabbly-studio_studio__list_apps, mcp__plugin_pabbly-studio_studio__get_app, mcp__plugin_pabbly-studio_studio__list_versions
---

# Status of a Pabbly Studio app

1. If the app is not named, use `list_apps`. Ask only if more than one fits.
2. Call `get_app`.
3. Report the address and live version, the latest build (with its reason if it failed), and everything under `notLiveYet`: whose it is and which files.
4. If something is waiting, offer to deploy it.
