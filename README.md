# Obsidian Shortcuts Recorder Plugin

Record and manage keyboard shortcuts inside Obsidian.

## BRAT

In Obsidian, enable [BRAT](https://github.com/TfTHacker/obsidian42-brat), choose **Add beta plugin**, enter `https://github.com/chupaniko/obsidian-shortcuts-recorder-plugin` and select the latest release. Enable **Shortcuts Recorder** in Community plugins.

For manual installation, copy the assets from the [latest release](https://github.com/chupaniko/obsidian-shortcuts-recorder-plugin/releases/latest) into `.obsidian/plugins/shortcuts-recorder/`. Keep any existing data.json.

Record and manage keyboard shortcuts inside Obsidian.

## Usage

- Place the cursor immediately after a `%` character in any Markdown file to reveal the **Record keyboard shortcut** command from the editor menu. This works even outside Markdown tables.

## Manual testing

To validate the shortcut capture flow, exercise the plugin manually in Obsidian 1.5 or newer on:

- macOS (for example, macOS Sonoma 14) – ensure Command/Option-based combinations render with platform-specific symbols such as `⌘`, `⌥`, and `⇧`.
- Windows 11 or a modern Linux distribution – ensure Control/Alt-based combinations render in the `Ctrl +`/`Alt +` format.

**Limitations:** Operating systems and Obsidian reserve some global shortcuts (for example, `Cmd+Tab`, `Ctrl+Alt+Delete`, or `Cmd+Space`). These combinations cannot be intercepted by plugins, so they will not be recordable through the modal.

## Development and releases

Use Node.js 22. Run `npm ci`, `npm run build` and `npm test`. For local deployment set `OBSIDIAN_VAULT` to the vault path, run `npm run deploy:local` and reload the plugin.

Update manifest.json, versions.json, package.json, package-lock.json and CHANGELOG.md together. Push a tag matching the version (for example `0.1.1`) without a v prefix. GitHub Actions builds and publishes the release assets.

[MIT License](LICENSE)
