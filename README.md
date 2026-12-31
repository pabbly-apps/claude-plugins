# Pabbly Studio for Claude Code

Build, change and publish your Pabbly Studio apps from Claude Code.

## What it adds

- The Pabbly Studio connector, set up for you. You sign in once with your Pabbly account.
- The way a change gets live: read the latest code, change it, deploy it, confirm it.
- A check when Claude finishes: if something was written but is not live, or was changed only on your computer, Claude says so.
- `/pabbly-studio:status` shows what is live and what is waiting. `/pabbly-studio:deploy` publishes this session's work.

## Install

```
/plugin marketplace add pabbly-apps/claude-plugins
/plugin install pabbly-studio@pabbly
```

Then run `/mcp`, choose the Pabbly Studio server and sign in.

The check at the end needs Node.js on your computer. It reads only the current session on your computer and sends nothing anywhere.

If you added Pabbly Studio to Claude Code by hand before, remove that one so the tools are not listed twice.

## Privacy

Pabbly's privacy policy: https://www.pabbly.com/privacy-policy/

## License

Free to install and use with Pabbly's products. Changing or redistributing it is not allowed. See [LICENSE](LICENSE).
