# React Native Supabase Notes

This project is a simple React Native application that implements email/password authentication using Supabase Auth and allows users to manage notes. Users can log in, view their notes, and add new notes to their collection.

## Features

- Email/password authentication using Supabase Auth
- Fetch and display logged-in user's notes
- Add new notes with timestamps
- Basic UI layout with a scrollable list of notes

## Project Structure

```
react-native-supabase-notes
├── src
│   ├── App.tsx                # Main entry point of the application
│   ├── screens
│   │   ├── AuthScreen.tsx     # Authentication screen for login/signup
│   │   └── NotesScreen.tsx    # Screen to display and manage notes
│   ├── components
│   │   ├── NoteItem.tsx       # Component to display individual notes
│   │   └── NoteInput.tsx      # Component for adding new notes
│   ├── navigation
│   │   └── index.tsx          # Navigation setup for the application
│   ├── services
│   │   └── supabase.ts        # Supabase client and CRUD operations
│   ├── hooks
│   │   └── useAuth.ts         # Custom hook for managing authentication
│   ├── types
│   │   └── index.ts           # TypeScript interfaces for data structures
│   └── utils
│       └── format.ts          # Utility functions for formatting data
├── package.json                # npm configuration file
├── tsconfig.json              # TypeScript configuration file
├── babel.config.js            # Babel configuration file
└── README.md                  # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd react-native-supabase-notes
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Supabase:**
   - Create a Supabase project at [Supabase.io](https://supabase.io).
   - Set up the authentication and notes table in your Supabase project.
   - Update the Supabase client configuration in `src/services/supabase.ts` with your Supabase URL and public API key.

4. **Run the application:**
   ```bash
   npm start
   ```

## Usage

- Launch the app on your device or emulator.
- Use the AuthScreen to log in or sign up.
- Once authenticated, you will be redirected to the NotesScreen where you can view and add notes.

## License

This project is licensed under the MIT License.