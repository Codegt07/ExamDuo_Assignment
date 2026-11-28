# ExamDuo – React Native Android App

A React Native Android application developed as part of the **ExamDuo App Developer Intern Assignment**. The app recreates the ExamDuo home screen UI and provides an in-app course enrollment experience.

## Features

- **Home Screen UI:** Designed to closely match the provided ExamDuo Figma reference.
- **Course Listings:** Displays recommended courses, categories, pricing, discounts, and enrollment options.
- **In-App Enrollment:** Opens the ExamDuo practice page inside the application using WebView.
- **Navigation:** Provides a way to return to the Home screen from the practice page using Android back navigation.
- **Wi-Fi Connectivity Notifications:** Displays a popup when Wi-Fi connectivity changes:
  - Connected to Wi-Fi Network
  - Not Connected to Wi-Fi Network
- **Bottom Navigation:** Includes Home, My Courses, Scoreboard, Community, and Profile tabs.

## Tech Stack

- **React Native** – Mobile application development
- **Expo** – Development and build workflow
- **NativeWind** – Tailwind CSS styling for React Native
- **React Native WebView** – In-app web page integration
- **@react-native-community/netinfo** – Network connectivity monitoring
- **React Native SVG** – Custom SVG icons
- **Lucide React Native** – Icon components

## Project Structure

```text
ExamDuo/
├── src/
│   ├── assets/
│   │   └── images/
│   └── components/
│       ├── Header.js
│       ├── SearchBar.js
│       ├── HeroBanner.js
│       ├── CategoryFilters.js
│       ├── CourseCard.js
│       ├── CourseSection.js
│       ├── SelectionStats.js
│       ├── StudentCard.js
│       └── BottomTabBar.js
├── App.js
├── app.json
├── babel.config.js
├── metro.config.js
├── tailwind.config.js
├── global.css
├── eas.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js and npm
- Expo-compatible development environment
- Android device with Expo Go or an Android emulator

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Codegt07/ExamDuo_Assignment.git
```

2. Navigate to the project directory:

```bash
cd ExamDuo_Assignment
```

3. Install dependencies:

```bash
npm install
```

4. Start the Expo development server:

```bash
npx expo start
```

5. Open the application using Expo Go or an Android emulator.

## Android APK Build

This project uses **EAS Build** to generate an Android APK.

Install EAS CLI:

```bash
npm install -g eas-cli
```

Log in to your Expo account:

```bash
eas login
```

Generate the Android APK:

```bash
eas build -p android --profile preview
```

Once the cloud build completes, download the generated APK from the Expo build page.

## Enrollment URL

The application opens the following page inside its WebView when the user taps an Enroll button:

https://examduo.ai/cat/practice

## Assignment Details

**Project:** ExamDuo React Native Android Application  
**Purpose:** App Developer Intern Recruitment Assignment  
**Platform:** Android

---

Developed as part of the ExamDuo App Developer Intern selection process.