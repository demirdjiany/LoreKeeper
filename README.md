# Lorekeeper

Lorekeeper helps fantasy writers organize their world maps, group locations into regions, and keep lore for each location.

## Mock login credentials

Choose **Login** on the welcome screen and enter the demo account details.

- Email: `yervant@gmail.com`
- Password: `potato`

## Setup and testing

From the project folder, install the dependencies and start Expo:

```sh
npm install
npx expo start
```

To open Lorekeeper on an Android phone, connect the phone and computer to the same Wi-Fi network and scan the terminal's QR code with Expo Go. To use an Android emulator, start the emulator and press `a` in the Expo terminal.

Lorekeeper was tested with Expo Go on an Android phone and an Android emulator.

## Implemented features

- Sign in with the demo account, open World Map or Locations from World Overview, and log out from the header.
- Add a map from the device gallery, open it fullscreen, drag to explore it, and confirm before removing it.
- Create region folders and add locations inside them. Rename regions and locations or delete them after confirmation.
- Search regions by name or search locations within a region. The app shows a hint when a collection is empty and a message when a search has no matches.
- Open a location to write, edit, and save its lore. Maps, regions, locations, and lore are stored locally and restored when the app reopens.

## Known limitations

- Registration saves the entered email address on the device. Login accepts only the predefined demo credentials listed above, including after registration.
- Maps, regions, locations, and lore stay on the device where they were created. Opening Lorekeeper on another phone or emulator starts a separate local collection.

## Dependencies

Running `npm install` installs all packages listed in [package.json](./package.json), including the Ionicons used by the app. [package-lock.json](./package-lock.json) records the resolved versions.

- **Icons:** `@expo/vector-icons` supplies Ionicons for the Back button and form labels.
- **Navigation:** `expo-router` handles navigation between screens.
- **Local storage:** `@react-native-async-storage/async-storage` saves regions, locations, and lore between sessions.
- **Form validation:** `zod` checks login details and names entered in forms.
- **World maps:** `expo-image-picker`, `expo-file-system`, and `expo-image` let users choose, store, and display maps. `react-native-gesture-handler` and `react-native-reanimated` support dragging the fullscreen map.

## AI assistance

- The UI was done by the Codex, very minimal interference from me in editing the code (a few lines), but I did guide it into what I wanted.
- The AI assisted in teaching me how to use imports that we didn't cover in class, or parts that I could not recall.
- I used Codex to adapt features I had already implemented on one screen for use on another, such as location search. Codex also helped implement the shared Back button navigation and Zod validation for region and location names.
- Codex helped draft parts of this read me.

## Submitted version

The project ZIP matches the commit tagged [project-1-submission](https://github.com/demirdjiany/LoreKeeper/tree/project-1-submission).
