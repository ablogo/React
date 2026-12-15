// In background.js or popup script
var newURL = chrome.runtime.getURL("index.html");
chrome.tabs.create({ url: newURL });