# CELE Review HQ 2027

One offline-first personal review PWA, combining the original CELE dashboard and review calendar with the study planner, subject library, focus timer, practice tools, and score tracker. No backend, Supabase, sign-in, subscription, build step, or API key is required.

## Update your existing GitHub Pages app

1. **Back up before updating.** Open each old app on the device/browser where you have been studying and export its data (JSON). Keep the files somewhere safe. Also keep a copy of the current GitHub repository, or make a backup branch.
2. Extract this ZIP. The extracted `index.html`, CSS and JavaScript files, `manifest.webmanifest`, `sw.js`, `.nojekyll`, and `icons/` folder must all be at the root of the Pages publishing branch, not within an extra folder.
3. In your existing repository, `littleannahasanidea/cele-review-hq`, select the branch currently used for GitHub Pages. Upload the extracted files and folder, replacing matching files. Commit the changes. (If using Git locally, do not delete the `.git` directory.) Files from the old app that are no longer referenced may be removed after you have a backup.
4. If Pages is not already configured, open the repository's **Settings → Pages**, select **Deploy from a branch**, choose the publishing branch (typically `main`) and **/(root)**, then save.
5. Wait for the GitHub Pages deployment to finish. Open https://littleannahasanidea.github.io/cele-review-hq/ and reload. If you already installed the PWA, close it fully and reopen it to pick up the new service worker and files.

## Start using it

- **Overview:** set your actual board exam target date, name, goal, photo or cover under the settings gear. Your next scheduled review examination is calculated from the original fixed dates. Review today's classes and personal tasks, log your streak, and manage reminders and due dates.
- **Schedule:** the original 2027 review calendar is read-only. My Study Planner is a separate editable calendar with a weekly plan and personal study sessions.
- **Subject Library:** flip the MSTE (green), HGE (blue), and PSAD (red) cards to see subjects. Edit topic checklists and nested topics; view upcoming examination deadlines.
- **Focus:** use a 25-minute Pomodoro (customizable), 5-minute short break, 15-minute long break, or stopwatch. Choose a subject, pause/resume, finish and log focus time, or log a manual session. Insights show daily, weekly, and monthly study time with a heatmap. A day with at least 25 minutes of logged focus counts toward your streak; you can also manually log a study day.
- **Practice:** create your own quiz or high-yield questions, practice, review results, and retry missed questions. Use CE Reference Exam Sheet to create each sitting, enter your answer keys by category, take the sheet, and review results. A blank reference sheet defaults to 75 items, but you can change it.
- **Exam Tracker:** enter category scores and targets for the seven preloaded examinations and compare your performance over time. These are personal review scores, not an official licensure rating.

## Original examination dates retained

The original schedule contains 36 class entries and seven fixed examinations:

- January 16, 2027
- February 6, 2027
- February 20, 2027
- March 13, 2027
- March 27, 2027
- April 24, 2027
- April 26, 2027

The final two dates were retained exactly from the original app, including the Monday date of April 26. They are the review calendar dates, not a claim about official PRC board dates. Confirm them with the review center. The board exam countdown uses the date you enter in Settings.

## Data, migration, and offline use

- Data is saved in your browser's local storage. It is not uploaded to GitHub or a cloud server. There is no automatic cross-device syncing.
- On the first launch, supported data from the original app and the companion PWA is migrated if their storage is available on the same website origin. The old storage keys are not deleted. If the companion app was hosted elsewhere, import its exported backup via Settings. For two separate backups, import the original CELE backup first and the companion app backup second. Always export the current backup before any import.
- Legacy information from retired features (such as the old notes or study workspace) and original custom official schedule records is preserved in the `legacyArchive` section of the unified JSON backup rather than displayed in the redesigned app. Some old logs have no start/end timestamps; those times are not fabricated. When an old timetable provided only a start time, migration may infer a one-hour personal session, retaining the original text.
- No fabricated practice questions, test results, focus hours, or personal schedule entries are preloaded in new installations. The original subjects and locked official calendar are included. Enter your actual data or migrate from a backup.
- Regularly use **Settings → Export backup** to save a JSON file. Clearing browser/site data or uninstalling the PWA can affect locally stored data. Back up before switching devices, browsers, or accounts.
- Under HTTPS, the service worker caches the app assets after the initial successful online visit. The app can then work offline. Use your browser's Install app or Add to Home Screen option if offered; iOS users may use Safari's Share → Add to Home Screen.
- Timer recovery uses stored timestamps. If a browser suspends the page while the device is locked, the timer is reconciled on reopening; background audio/OS notification delivery is not guaranteed. Focus sessions count toward the date they start. Completed practice attempts are saved; unfinished runs are not guaranteed to survive reload.

## Release checks

All JavaScript files pass syntax validation. Automated mocked-DOM integration tests cover initial state, original fixed calendar, personal planning and Overview, topic changes, focus countdown/pause/resume/recovery and logging, quizzes/retry, reference answer scoring, exam scores, reload storage, and legacy migration. The packaged assets and manifest are checked for completeness. An actual browser executable was unavailable for final visual and installation testing, so please perform a quick browser smoke test after deployment: open all six tabs, add a personal session, start a focus timer, reload, and verify your data persists.

