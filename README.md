# <img src="icons/32.png" width="32" height="32" alt=""> RTL Shortcut

By [@amirhpooladi](https://github.com/amirhpooladi)

Switch an entire webpage between right-to-left (RTL) and left-to-right (LTR) in Chrome or Microsoft Edge. Click the toolbar icon or press <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>. No text selection needed.

## Mixed-language text

A Persian paragraph that starts with an English term can end up on the left. RTL Shortcut lets you choose which side the paragraph starts on while keeping English words readable.

<table>
  <tr>
    <th scope="row">LTR</th>
    <td dir="ltr" align="left">Cold Start در AWS Lambda به چه معناست؟</td>
  </tr>
  <tr>
    <th scope="row">RTL</th>
    <td dir="rtl" align="right">Cold Start در AWS Lambda به چه معناست؟</td>
  </tr>
</table>

The switch also affects headings, lists, tables, text fields, and content that appears later on the same page.

## Install

1. On GitHub, choose **Code → Download ZIP** and extract the archive. If you already cloned the repository, use that folder.
2. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge.
3. Turn on **Developer mode** and click **Load unpacked**.
4. Select the folder that contains [manifest.json](manifest.json).
5. Open the browser’s **Extensions** menu and pin **RTL Shortcut** to the toolbar.

Keep the folder in place while the extension is installed. No build step or package installation is required.

## Switch direction

On a webpage, click the icon or press <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>. The icon briefly shows `RTL` or `LTR` to confirm the new direction. Repeat to switch back. Each tab works independently.

If the site uses different directions in different sections, **refresh the page** to restore its original formatting.

## Permissions and privacy

RTL Shortcut runs locally when you activate it. It makes no network requests, collects no browsing data, and saves no page content or site preferences.

| Permission | Why it’s needed |
| --- | --- |
| [`activeTab`](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) | Grants temporary access to the current tab when you click the icon or use the shortcut. |
| [`scripting`](https://developer.chrome.com/docs/extensions/reference/api/scripting) | Lets the extension check the page direction, change it, and apply styles to the page and accessible frames. |

## Troubleshooting

| Problem | What to try |
| --- | --- |
| The shortcut does nothing | Open `chrome://extensions/shortcuts` or `edge://extensions/shortcuts` and assign an available shortcut to RTL Shortcut. |
| The icon shows `!` | Try a regular webpage. Browsers restrict extensions on internal pages such as settings and extension management. |
| An embedded section stays unchanged | The browser may block access to content embedded from another site. If possible, open that content in its own tab. |
| A layout looks wrong after switching | Refresh the page to restore its original layout. Some sites use fixed positions that do not mirror with text direction. |

## Update an unpacked installation

Replace the files in the installed folder with the latest version. Open the browser’s extensions page, click **Reload** on RTL Shortcut, then refresh any open webpages where you used it.
