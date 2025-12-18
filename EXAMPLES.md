# Usage Examples

## Example 1: Basic Setup with Custom Video

1. Download or create your approved meme video (e.g., `approved.mp4`)
2. Save it to a location on your computer
3. Open VSCode Settings (File > Preferences > Settings)
4. Search for "Approved Meme"
5. Set the video path:

```json
{
  "approvedMeme.videoPath": "/home/user/videos/approved.mp4"
}
```

6. Open Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
7. Type "Show Approved Meme" and press Enter

## Example 2: Windows Path Configuration

For Windows users, use forward slashes or escaped backslashes:

```json
{
  "approvedMeme.videoPath": "C:/Users/YourName/Videos/approved.mp4"
}
```

Or with escaped backslashes:

```json
{
  "approvedMeme.videoPath": "C:\\Users\\YourName\\Videos\\approved.mp4"
}
```

## Example 3: Disable Auto-Play

If you want to manually trigger the meme instead of auto-playing on PR approval:

```json
{
  "approvedMeme.videoPath": "/path/to/video.mp4",
  "approvedMeme.autoPlayOnApproval": false
}
```

## Example 4: Using Different Video Formats

The extension supports various video formats:

- **MP4**: `"approvedMeme.videoPath": "/path/to/video.mp4"`
- **WebM**: `"approvedMeme.videoPath": "/path/to/video.webm"`
- **OGG**: `"approvedMeme.videoPath": "/path/to/video.ogg"`
- **MOV**: `"approvedMeme.videoPath": "/path/to/video.mov"`

## Example 5: Testing Without a Video

You can test the extension without a video file:

1. Leave `approvedMeme.videoPath` empty
2. Run the "Show Approved Meme" command
3. You'll see a placeholder with celebration emoji

## Tips

- **Video size**: Keep videos under 50MB for best performance
- **Resolution**: 1080p or lower is recommended
- **Format**: MP4 with H.264 codec is most compatible
- **Audio**: Make sure your video has audio if you want sound!

## Keyboard Shortcuts (Future)

Currently, you need to use the Command Palette. Keyboard shortcuts can be added by:

1. Open Keyboard Shortcuts (File > Preferences > Keyboard Shortcuts)
2. Search for "Show Approved Meme"
3. Click the + icon to add a custom keybinding

Example keybinding in `keybindings.json`:

```json
{
  "key": "ctrl+shift+a",
  "command": "approved-meme.showApprovedMeme"
}
```
