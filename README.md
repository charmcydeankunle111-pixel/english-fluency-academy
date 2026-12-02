# English Fluency Academy — first working version

## What's included
- One adult profile plus four child profiles (editable names and ages)
- Separate progress counters for each profile on the same browser/device
- British English conversation practice using guided scenarios (text and optional microphone input)
- British English phrase playback using the device's available `en-GB` speech voice
- Writing studio with basic rule-based feedback
- Vocabulary practice with examples and speech playback
- Public-speaking prompts, planning and a one-minute timer
- Four-question grammar and vocabulary assessment with score history
- PWA manifest and service worker for installation/offline shell when hosted correctly

## Start using it
1. Extract the ZIP.
2. Open `index.html` in a modern browser to try the app immediately.
3. For installable PWA behaviour, publish the folder to a static HTTPS host (for example GitHub Pages) and open the published HTTPS address on each device.
4. Use the browser menu and choose **Install app** or **Add to Home Screen** if offered.

## Important limitations of version 1
- Data is saved in browser local storage on each device. It does not synchronise between phones/computers and can be lost if browser data is cleared.
- Voice input depends on browser support and microphone permission. Speech recognition may use an online browser service.
- British speech playback depends on the voices installed on the device. The app requests `en-GB`, but cannot guarantee a particular regional accent.
- The writing coach is a basic offline checker, not a full AI writing tutor.
- Accent scoring, live open-ended AI conversation, teacher/parent cloud dashboard, secure sign-in and cross-device sync are not included yet.
- For children's use, have a parent/guardian supervise microphone use and avoid entering sensitive personal information.

## Suggested next development
Add secure cloud accounts and sync, richer age-banded learning paths, teacher-reviewed speaking rubrics, full writing feedback, and an optional AI conversation service with clear cost controls.
