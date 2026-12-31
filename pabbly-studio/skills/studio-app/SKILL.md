---
name: studio-app
description: Use when the user asks to build, change, fix, check or publish an app that runs on Pabbly Studio - an app at a pabbly.app address, a folder downloaded from Pabbly Studio (its CLAUDE.md says so), or any request that names Pabbly Studio.
allowed-tools: mcp__plugin_pabbly-studio_studio__list_apps, mcp__plugin_pabbly-studio_studio__get_app, mcp__plugin_pabbly-studio_studio__get_account, mcp__plugin_pabbly-studio_studio__list_files, mcp__plugin_pabbly-studio_studio__read_file, mcp__plugin_pabbly-studio_studio__get_guidelines, mcp__plugin_pabbly-studio_studio__list_versions, mcp__plugin_pabbly-studio_studio__read_version_file, mcp__plugin_pabbly-studio_studio__diff_versions, mcp__plugin_pabbly-studio_studio__get_app_logs, mcp__plugin_pabbly-studio_studio__write_file, mcp__plugin_pabbly-studio_studio__edit_file, mcp__plugin_pabbly-studio_studio__delete_file, mcp__plugin_pabbly-studio_studio__find_photos, mcp__plugin_pabbly-studio_studio__save_image_from_url, mcp__plugin_pabbly-studio_studio__deploy
---

# Working on a Pabbly Studio app

The app lives on Pabbly Studio, not on this computer. Its code is changed with the Pabbly Studio tools, and a change is finished only when it is live.

1. **Read the latest.** `list_apps` gives the app's short name and `read_file` the latest text. A local copy may be older than the app.
2. **Change it.** `edit_file` replaces one piece of text and leaves the rest of the file as it is. `write_file` is for a new file or a full rewrite. `get_guidelines` has the rules a file must pass.
3. **Deploy.** Call `deploy` once the files for this piece of work are written. Pass the `change` value earlier answers returned.
4. **Confirm.** Call `get_app` until `lastBuild` shows success or failure.

## If a call is refused

The answer says why, and the live app and everyone's work stay as they were. Fix what it names and call again. If someone else changed the same lines, make the change again on the latest text in the answer.

## Several sessions on one app

Each session publishes only its own files, and a deploy keeps what the others published. `get_app` lists waiting work under `notLiveYet`. Leave another session's work alone unless the user asks for it.

## A local copy of the app

Editing files in a downloaded folder changes nothing online. Send every changed file with `edit_file` or `write_file`, then deploy.

## At the end

Say what changed, whether it is live and at which address, and anything still not live and why. Keys and passwords do not go through these tools: the owner fills them in on the app's Environment tab in Pabbly Studio.
