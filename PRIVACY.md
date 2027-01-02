# Privacy Policy

**Trasm Studio** · Last updated: January 2027

Trasm Studio is a desktop application for writing, building and debugging assembly language programs. It is developed and published by Syntrojex.

**In short: Trasm Studio works on your computer. It does not collect your data, and it does not send your files or usage information to Syntrojex or to anyone else.**

## 1. Information we collect

None. Trasm Studio does not collect, transmit or store on any server:

- your source code or project files,
- personal information (name, email address, account details),
- usage statistics, analytics, telemetry or crash reports,
- advertising or tracking identifiers.

There are no user accounts, no sign-in, no advertising and no third-party tracking inside the application.

## 2. Data stored on your computer

The application stores the following only on your own device:

- **Your files.** Projects and source files are saved where you choose. The default workspace is `Documents\Trasm Studio`.
- **Settings and session.** Your theme, fonts, layout, recent folders, open tabs and bookmarks are kept in the application's local storage so that the app can restore them on the next start.
- **Application data folder.** `%LOCALAPPDATA%\TrasmStudio` holds the window's browser profile, temporary build files created while assembling your programs, and a local copy of the user guide.

You can remove all of this at any time: delete your project folders, uninstall the application, and delete the `TrasmStudio` folder in your local application data folder.

## 3. Network communication

Trasm Studio does not use background network connections for telemetry, analytics, automatic updates or data collection. The NASM assembler and the emulator run locally on your computer.

Network access may occur when you explicitly open the online guide or follow an external link (for example **Help → Trasm Studio Guide**, which opens a local copy of the guide and falls back to the online guide if that is not possible, or a link in the terminal). These requests are handled by your web browser and are subject to the privacy policies of the websites you visit.

The built-in terminal runs commands that you type, on your computer and with your permissions. What those commands do (for example a `git push`) is done by those programs and not by Trasm Studio.

## 4. Third-party components and services

- **NASM** is bundled and runs locally. It does not send any data.
- **Microsoft Edge WebView2** displays the application window. It is provided by Microsoft and is governed by Microsoft's terms and privacy statement.
- If you get Trasm Studio from the **Microsoft Store**, Microsoft may collect information about downloads and installs under the Microsoft Privacy Statement. Syntrojex does not control this.

A full list of third-party software is in `THIRD_PARTY_NOTICES.md`.

## 5. Children

Trasm Studio is a general-purpose developer tool. It does not knowingly collect information from anyone, including children.

## 6. Security

Your data stays on your device, so its safety depends on your device's security.

Trasm Studio applies restrictions to file operations performed through its application interface. These restrictions do not apply to commands you explicitly execute in the integrated terminal, which runs with your Windows user permissions.

The application runs build and assembly tools in response to your actions. Always review commands before executing them and keep your device protected. See `SECURITY.md` for how to report a vulnerability.

## 7. Changes to this policy

If the application ever changes how it handles data (for example by adding an update check or analytics), this policy will be updated before that version is released and the date above will change. The current version is always available in the project repository.

## 8. Contact

Privacy questions: **mustafaamir398a@gmail.com**

Syntrojex · Founder: Muhammad Mustafa Amir
