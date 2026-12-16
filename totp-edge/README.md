# 2FA codes browser extension
------------------------------
This extension saves 2FA accounts and generates the codes every 30 seconds to authenticate, using the most common SHA algorithm (SHA-1), it works in most chromium-based browsers.

# How to use it
-----------------
1. Install dependencies
   ```bash
   npm install
   ```

2. Build the project or download the last release from the repository.
   ```bash
   npm run build
   ```

3. Install it in the browser (apply for Edge, but in other browsers like Chrome or Opera it must be something similar)
   
   * Use the 'dist' folder created on the previous step or unzip the file download on the previos step on a route on your computer.
   * Type edge://extensions in the address bar and press Enter.
   * Turn on Developer mode
   * Click on 'Load unpacked' and choose the unzipped folder containing manifest.json
   * Detailed instructions https://learn.microsoft.com/en-us/microsoft-edge/extensions/getting-started/extension-sideloading