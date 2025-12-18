# Visual Guide

## What You'll See When Using the Extension

### 1. Command Palette Activation

When you open the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`), type "Show Approved Meme":

```
> Show Approved Meme
```

### 2. With No Video Configured (Default)

When no custom video is set, you'll see a celebratory placeholder:

```
┌─────────────────────────────────────────────┐
│                                             │
│                    🎉                       │
│                                             │
│                 APPROVED!                   │
│                                             │
│       The pull request has been approved!   │
│                                             │
│                                             │
│   To add your own video meme, set the      │
│   video path in settings:                  │
│                                             │
│         approvedMeme.videoPath             │
│                                             │
└─────────────────────────────────────────────┘
```

**Features:**
- Large celebration emoji (🎉)
- Green "APPROVED!" text
- Instructions for adding custom video
- Clean, centered design matching VSCode theme

### 3. With Custom Video Configured

When you've set a video path, you'll see:

```
┌─────────────────────────────────────────────┐
│                                             │
│   ┌───────────────────────────────────┐   │
│   │                                     │   │
│   │      [Your Video Playing Here]      │   │
│   │                                     │   │
│   │  ▶️  ━━━━━━━━━━━━━━━━━━━━━  🔊    │   │
│   │                                     │   │
│   └───────────────────────────────────┘   │
│                                             │
└─────────────────────────────────────────────┘
```

**Features:**
- Video plays automatically with sound
- Volume set to 70% by default
- Standard HTML5 video controls
- Responsive sizing (max 100% width)
- Rounded corners with shadow effect

### 4. Notification Toast

After triggering the command, a notification appears:

```
ℹ️  🎉 PR Approved! 🎉
```

This notification appears in the bottom-right corner of VSCode.

### 5. Settings Configuration UI

In VSCode Settings, you'll find:

```
┌─────────────────────────────────────────────┐
│ Approved Meme                               │
├─────────────────────────────────────────────┤
│                                             │
│ Video Path                                  │
│ ┌─────────────────────────────────────────┐│
│ │ /home/user/videos/approved.mp4          ││
│ └─────────────────────────────────────────┘│
│ Custom path to the approved meme video file │
│ Leave empty to use default.                 │
│                                             │
│ Auto Play On Approval                       │
│ ☑️ Automatically play the meme when         │
│    approving a GitHub PR                    │
│                                             │
└─────────────────────────────────────────────┘
```

## User Experience Flow

### First Time Use (No Video)
1. Install extension
2. Open Command Palette
3. Type "Show Approved Meme"
4. See celebration placeholder
5. Follow instructions to add video

### With Custom Video
1. Configure video path in settings
2. Open Command Palette
3. Type "Show Approved Meme"
4. Video opens in new panel
5. Video plays automatically with sound
6. Enjoy the celebration! 🎉

### From GitHub PR Approval (Future)
1. Review a pull request
2. Click "Approve"
3. Extension automatically shows meme
4. Video plays with sound
5. Continue working

## Keyboard Workflow

```
Ctrl/Cmd + Shift + P  →  Type "Show"  →  Select "Show Approved Meme"  →  Enter
```

**Result:** Instant celebration! 🎉

## Video Player Features

When a video is playing:

- **▶️ Play/Pause**: Click video to pause/play
- **🔊 Volume**: Adjust volume (default 70%)
- **⏩ Seek**: Drag progress bar to skip
- **⛶ Fullscreen**: Expand to fullscreen mode
- **🔁 Loop**: Video plays once (no loop)
- **🎵 Audio**: Sound enabled by default

## Desktop Integration

The webview panel integrates seamlessly with VSCode:

- **Tabs**: Opens as a new editor tab
- **Theme**: Matches your VSCode color theme
- **Resizable**: Drag panel edges to resize
- **Closable**: Click X to close
- **Movable**: Drag to different editor groups

## Supported Video Formats

The extension recognizes these file types:

- ✅ `.mp4` - Most compatible (recommended)
- ✅ `.webm` - Good compression
- ✅ `.ogg` - Open format
- ✅ `.mov` - QuickTime format
- ✅ `.avi` - Legacy format

## Error Handling

If autoplay is blocked:
```
Console: "Video autoplay was blocked by browser. 
Click the video to play manually."
```

The video controls remain accessible, so users can click play manually.

## Responsive Design

The webview adapts to different sizes:

**Wide Panel:**
```
┌────────────────────────────────────────────────┐
│  [          Video in full width            ]   │
└────────────────────────────────────────────────┘
```

**Narrow Panel:**
```
┌──────────────────┐
│  [  Video in    ]│
│  [  portrait   ]│
│  [  mode       ]│
└──────────────────┘
```

## Color Scheme

The UI uses VSCode theme variables:

- Background: `var(--vscode-editor-background)`
- Text: `var(--vscode-editor-foreground)`
- Font: `var(--vscode-font-family)`
- Accent: `#4CAF50` (green for "approved")

This ensures the extension looks native in any VSCode theme (dark, light, or custom).

---

**Enjoy your celebrations!** 🎉🎊🥳
