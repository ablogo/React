# 2FA codes browser extension
------------------------------
This extension saves your 2FA accounts and generates the codes every 30 seconds to authenticate, using the most common SHA algorithm (SHA-1), it works in most chromium-based browsers.

# How to use it
-----------------
1. Install dependencies
   ```bash
   npm install
   ```

2. Build the project
   ```bash
   npm run build
   ```

3. Install in the browser (apply for Edge, but in other browsers like Chrome or Opera it must be something similar)
   
   * Unzip the extension folder onto your computer.
   * Type edge://extensions in the address bar and press Enter.
   * Turn on Developer mode
   * Click Load unpacked and choose the unzipped folder containing manifest.json
   * Detail instructions for Edge browser https://learn.microsoft.com/en-us/microsoft-edge/extensions/getting-started/extension-sideloading