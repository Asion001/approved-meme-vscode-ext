# Approved Meme VSCode Extension 🎉

A fun VSCode extension that shows an approved video meme with sound when you approve a GitHub pull request!

## Features

- 🎬 **Video Playback**: Display a custom video meme with sound
- ⚙️ **Customizable**: Configure your own video file path
- 🎯 **Manual Trigger**: Use the command palette to show the approved meme anytime
- 🔧 **Auto-play Support**: Automatically show the meme when approving PRs (when configured)

## Installation

### Development Installation

1. Clone this repository
2. Open the folder in VSCode
3. Run `npm install` to install dependencies
4. Run `npm run compile` to compile the TypeScript code
5. Press `F5` to open a new VSCode window with the extension loaded

### From VSIX (Coming Soon)

Install the `.vsix` file using VSCode's Extensions view.

## Usage

### Quick Start

1. Open the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
2. Type "Show Approved Meme" and press Enter
3. Enjoy your celebration! 🎉

### Adding Your Own Video

1. Open VSCode Settings (`File > Preferences > Settings` or `Ctrl+,`)
2. Search for "Approved Meme"
3. Set `approvedMeme.videoPath` to the full path of your video file
   - Example: `/home/user/videos/approved.mp4`
   - Supported formats: MP4, WebM, OGG, MOV, AVI

### Configuration Options

- **`approvedMeme.videoPath`**: Path to your custom approved meme video file
  - Default: `""` (empty - shows placeholder)
  - Type: `string`
  
- **`approvedMeme.autoPlayOnApproval`**: Automatically play when approving a PR
  - Default: `true`
  - Type: `boolean`

### Example Video Setup

```json
{
  "approvedMeme.videoPath": "/home/user/memes/approved.mp4",
  "approvedMeme.autoPlayOnApproval": true
}
```

## GitHub PR Integration

This extension can integrate with the [GitHub Pull Requests and Issues](https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github) extension. When you approve a pull request and have `autoPlayOnApproval` enabled, the meme will automatically play.

**Note**: The current version requires manual triggering via the command palette. Full automatic PR approval detection is planned for future releases.

## Commands

- `approved-meme.showApprovedMeme` - Show the approved meme video

## Development

### Building

```bash
npm run compile
```

### Project Structure

```
.
├── src/
│   └── extension.ts          # Main extension code
├── out/                       # Compiled JavaScript output
├── package.json               # Extension manifest
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## Requirements

- VSCode 1.74.0 or higher
- A video file for the meme (optional - placeholder shown if not configured)

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## Future Enhancements

- [ ] Direct GitHub PR approval event integration
- [ ] Built-in default approved meme video
- [ ] Multiple video selection with random playback
- [ ] Sound volume control
- [ ] Animation effects and confetti
- [ ] Keyboard shortcuts

## License

ISC

## Credits

Created with ❤️ for making PR approvals more fun!