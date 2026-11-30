# GitHub Helpers

A small Chrome extension on wxt

It adds a few buttons to the bottom right corner of GitHub pages:

- Copy link (issues and PRs): copies a markdown link like `[#2798 PR title](url)`
- Copy branch and Copy checkout (PRs): the branch name, or `git fetch origin && git switch <branch>`
- Copy permalink (files): a link pinned to a commit, with the selected lines if you picked any

There's also a focus mode. You can hide the star button, the repo sidebar, emoji reactions and bot comments. Turn them on in the extension options and reload the page.

Before, a PR page looks like this:

![PR page without the extension](screenshots/before.png)

With the extension, the buttons sit in the corner:

![PR page with the copy buttons](screenshots/after.png)

The options:

![Focus mode options](screenshots/options.png)

## Install

Download the zip from the [latest release](https://github.com/Mark-Lch22/Extension/releases/latest) and unzip it. Then open `chrome://extensions` (or `arc://extensions` in Arc), turn on Developer mode, click Load unpacked and pick the unzipped folder.

## Build 

```bash
npm install
npm run build
```

The extension ends up in `.output/chrome-mv3`. Load that folder the same way.
