# Remote browser input check

Open the same browser tab from a live viewer and a CDP client. The sample button records pointer, focus, and activation events in chronological time so you can check whether the page received both types of input after a handoff.

1. Choose **Live View**, then click or tap **Send test input** from your viewer.
2. Hand control to your CDP client. Choose **CDP**, tab to the sample button, and press Enter or Space.
3. Compare the event rows under the two labels. The label comes from the menu. The latest 24 events stay in the tab until you clear the log or reload the page.

Serve this directory with a static server to run the same test locally. The page uses two files, `index.html` and `app.js`, and runs in Chrome with standard browser APIs.

This diagnostic was made by the Cloudbrowser team.
