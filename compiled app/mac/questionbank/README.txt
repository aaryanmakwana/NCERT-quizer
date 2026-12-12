NCERT Quiz - External Question Bank & User Data
===============================================

1. Expanding the Question Bank (questionbank/)
   - Drop any new chapter .js file anywhere inside this folder (for example:
     questionbank/class-9/mathematics/my-new-chapter.js).
   - New .js files are automatically discovered and loaded when the app starts.
   - You can also edit questionbank/registry.js to enable or disable classes
     (Class 1 through Class 12) or subjects, or add new subjects.
   - Chapter files call window.NCERTQuiz.registerChapter({ classLevel, subjectId, chapter, questions, templates }).

2. User Data (userdata/)
   - On first startup, the app asks for your name and creates your profile.
   - All subsequent launches sign you in automatically. You can also add and
     switch between multiple user profiles from the top-right profile menu.
   - Profiles and progress are automatically saved in:
       userdata/profiles.json
       userdata/profiles/<profile-id>.json
   - No manual upload or download is required.
