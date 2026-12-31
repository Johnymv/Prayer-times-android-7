# Salaat Times (Android app)

1. Create a new GitHub repository (private is fine) and upload everything in this folder,
   including the hidden `.github` folder.
2. Open the repository's Actions tab. The "Build APK" workflow runs automatically
   (or choose Build APK, then Run workflow).
3. When it finishes (about 5 minutes), open the run and download the `salaat-times-apk`
   artifact. Unzip it to get `app-debug.apk`.
4. Copy the APK to the tablet and open it. Allow "install unknown apps" when asked.

To change the app later, replace `www/index.html` and push; a new APK is built.
