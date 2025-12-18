import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

export function activate(context: vscode.ExtensionContext) {
    console.log('Approved Meme extension is now active!');

    // Register the command to show approved meme
    let disposable = vscode.commands.registerCommand('approved-meme.showApprovedMeme', () => {
        showApprovedMeme(context);
    });

    context.subscriptions.push(disposable);

    // Listen for GitHub PR events if GitHub Pull Requests extension is available
    setupGitHubPRListener(context);
}

function showApprovedMeme(context: vscode.ExtensionContext) {
    // Create and show webview panel
    const panel = vscode.window.createWebviewPanel(
        'approvedMeme',
        'Approved! 🎉',
        vscode.ViewColumn.One,
        {
            enableScripts: true,
            localResourceRoots: [vscode.Uri.file(context.extensionPath)]
        }
    );

    // Get custom video path from settings
    const config = vscode.workspace.getConfiguration('approvedMeme');
    const customVideoPath = config.get<string>('videoPath', '');

    // Set webview content
    panel.webview.html = getWebviewContent(panel.webview, context, customVideoPath);

    // Show notification
    vscode.window.showInformationMessage('🎉 PR Approved! 🎉');
}

function getWebviewContent(webview: vscode.Webview, context: vscode.ExtensionContext, customVideoPath: string): string {
    let videoHtml = '';
    
    if (customVideoPath && fs.existsSync(customVideoPath)) {
        // Use custom video if provided and exists
        const videoUri = webview.asWebviewUri(vscode.Uri.file(customVideoPath));
        const fileExtension = path.extname(customVideoPath).toLowerCase();
        const mimeType = getMimeType(fileExtension);
        
        videoHtml = `
            <video id="approvedVideo" controls autoplay style="max-width: 100%; height: auto;">
                <source src="${videoUri}" type="${mimeType}">
                Your browser does not support the video tag.
            </video>
        `;
    } else {
        // Show placeholder when no video is configured
        videoHtml = `
            <div style="text-align: center; padding: 50px;">
                <h1 style="font-size: 72px; margin: 0;">🎉</h1>
                <h2 style="color: #4CAF50; margin: 20px 0;">APPROVED!</h2>
                <p style="color: #666; font-size: 18px;">
                    The pull request has been approved!
                </p>
                <p style="color: #999; font-size: 14px; margin-top: 30px;">
                    To add your own video meme, set the video path in settings:<br>
                    <code style="background: #f5f5f5; padding: 5px 10px; border-radius: 3px;">
                        approvedMeme.videoPath
                    </code>
                </p>
            </div>
        `;
    }

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Approved!</title>
    <style>
        body {
            font-family: var(--vscode-font-family);
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            background: var(--vscode-editor-background);
            color: var(--vscode-editor-foreground);
        }
        .container {
            max-width: 800px;
            width: 100%;
            text-align: center;
        }
        video {
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        }
        h1 {
            animation: bounce 1s ease infinite;
        }
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
    </style>
</head>
<body>
    <div class="container">
        ${videoHtml}
    </div>
    <script>
        const vscode = acquireVsCodeApi();
        
        // Auto-play video with sound
        const video = document.getElementById('approvedVideo');
        if (video) {
            video.volume = 0.7; // Set volume to 70%
            video.play().catch(err => {
                console.log('Video autoplay was blocked by browser. Click the video to play manually.', err);
            });
        }
    </script>
</body>
</html>`;
}

function getMimeType(extension: string): string {
    const mimeTypes: { [key: string]: string } = {
        '.mp4': 'video/mp4',
        '.webm': 'video/webm',
        '.ogg': 'video/ogg',
        '.mov': 'video/quicktime',
        '.avi': 'video/x-msvideo'
    };
    return mimeTypes[extension] || 'video/mp4';
}

function setupGitHubPRListener(context: vscode.ExtensionContext) {
    // Check if GitHub Pull Requests extension is available
    const githubPRExtension = vscode.extensions.getExtension('GitHub.vscode-pull-request-github');
    
    if (githubPRExtension) {
        console.log('GitHub Pull Requests extension found!');
        
        // Listen for commands that indicate PR approval
        // Note: This feature currently requires manual triggering via the command palette.
        // Automatic PR detection is not yet implemented. The GitHub PR extension API
        // would need to be integrated to automatically detect approval events.
        // For now, users can manually trigger the meme using the 'Show Approved Meme' command.
        // Register internal command for future GitHub PR integration
        // This is an internal hook that will be called when PR approval is detected.
        // It's not exposed in package.json contributes.commands as it's not meant for direct user invocation.
        // The GitHub PR extension or future webhook integration will call this command programmatically.
        const commandDisposable = vscode.commands.registerCommand(
            'approved-meme.onPRApproved',
            () => {
                const config = vscode.workspace.getConfiguration('approvedMeme');
                const autoPlay = config.get<boolean>('autoPlayOnApproval', true);
                
                if (autoPlay) {
                    showApprovedMeme(context);
                }
            }
        );
        
        context.subscriptions.push(commandDisposable);
    } else {
        console.log('GitHub Pull Requests extension not found. Manual triggering only.');
    }
}

export function deactivate() {
    console.log('Approved Meme extension is now deactivated');
}
