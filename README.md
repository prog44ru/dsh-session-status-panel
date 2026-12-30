English | [Русский](README.ru.md)

# Session status panel for DeepSeek Harness

Adds a compact session list to the left sidebar of DeepSeek Harness, under the New session button and above the Workspaces section.

![Session status panel](assets/screenshot-1.png)

## Features

The list has four groups, in this order:

1. Sessions that need action (approval, plan review, question, or another pending interaction).
2. Sessions that are unread (a finished turn or a manual unread mark).
3. Sessions that are running, shown with the same spinning ring indicator as the main session list.
4. Recent sessions: the last five sessions not shown in the first three groups.

Rows inside each group are sorted by the latest update time, newest first. Clicking a row opens that session. A row is assigned to the first matching group, so a session appears only once. Archived, blank, subagent, and side sessions are excluded.

Under each session title there is a smaller blue line with the Workspace name prefixed by `#`. For a session outside every Workspace the line falls back to the folder name of its working directory.

The list hides itself when no session matches and shows only while the sidebar is expanded. It uses the existing session list and status table, changes no session data, and makes no network requests.

## Pin and scroll

By default the list is unpinned: it sits at the top of the Workspaces list and scrolls away with it. The pin button in the list toolbar pins it under the New session button, where it stays in place while the Workspaces list scrolls. The pin state is saved in local storage.

The toolbar carries the "Current sessions" heading next to the pin button. The list has no scroller of its own: it expands inside the Workspaces list, which owns the scrolling.

## Install

From the DSH plugin market, search for `dsh-session-status-panel`.

From the command line:

```sh
dsh plugin --profile web add github:prog44ru/dsh-session-status-panel
```

Replace `web` with your profile name. In DSH Desktop, install through the Plugins page or the Plugin Market.

## Requirements

- DeepSeek Harness 0.4.0-rc.1 or newer in the 0.4 line.
- The sidebar expanded.

No build step is needed: the client bundle and the host stub are plain JavaScript.

## Development

```sh
node test.mjs
```

The test checks grouping, ordering, filtering, the recent limit, the workspace label, click handling, and the collapsed-sidebar fallback.

## License

MIT
