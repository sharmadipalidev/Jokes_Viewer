# Jokes Viewer

`Jokes Viewer` is a simple React application that fetches and displays a random joke from the FreeAPI public jokes endpoint. The app loads one joke when the page opens and lets users request another joke by clicking the `Next Joke` button.

This project is built with `React` and `Vite`, so it starts quickly in development and produces a lightweight static build for deployment.

## Features

- Fetches a random joke from the FreeAPI endpoint
- Loads an initial joke on first render
- Lets users request a new joke without reloading the page
- Shows a fallback message if the API request fails
- Uses a clean single-card UI with responsive styling

## Tech Stack

- `React 19`
- `Vite 8`
- `JavaScript (ES Modules)`
- `CSS3`
- `ESLint`

## Project Structure

```text
Jokes_Viewer/
|-- public/
|   |-- favicon.svg          # Browser tab icon
|   `-- icons.svg            # Static SVG asset
|-- src/
|   |-- App.css              # Main application styling
|   |-- App.jsx              # Main UI component and API logic
|   `-- main.jsx             # React entry point
|-- .gitignore               # Git ignore rules
|-- eslint.config.js         # ESLint flat configuration
|-- index.html               # Vite HTML entry file
|-- package-lock.json        # Locked dependency versions
|-- package.json             # Project metadata and npm scripts
|-- README.md                # Project documentation
`-- vite.config.js           # Vite configuration
```

## File Responsibilities

### `src/main.jsx`

- Creates the React root
- Mounts the `App` component into the DOM element with id `root`

### `src/App.jsx`

- Stores the current joke in component state
- Calls the FreeAPI jokes endpoint using `fetch`
- Loads a joke on initial page render with `useEffect`
- Updates the UI when a new joke is received
- Displays an error message if the request fails

### `src/App.css`

- Resets default spacing
- Centers the app on the page
- Styles the card layout, title, joke text, and button
- Provides basic hover and active button states

### `public/`

- Holds static assets that can be served directly by Vite

## How It Works

1. The app starts in `src/main.jsx`.
2. `App.jsx` renders the page and initializes the `joke` state with `Loading joke...`.
3. Inside `useEffect`, the app calls `getrandomJoke()` after the first render.
4. The app sends a `GET` request to:

```text
https://api.freeapi.app/api/v1/public/randomjokes/joke/random
```

5. On success, the response is parsed and `data.data.content` is stored in state.
6. On failure, the UI shows `Failed to load joke!`.
7. Clicking `Next Joke` runs the same fetch flow again.

## API Details

### Endpoint

`GET https://api.freeapi.app/api/v1/public/randomjokes/joke/random`

### Request Headers

```json
{
  "accept": "application/json"
}
```

### Data Used by the App

The current implementation reads:

- `data.data.content`

That value is rendered as the visible joke text in the UI.

## ER Diagram

This project does not use a database. The ER diagram below is a conceptual data model showing the runtime entities involved in the app: the React component, its local joke state, and the joke payload returned by the external API.

```mermaid
erDiagram
    APP_COMPONENT ||--|| JOKE_STATE : manages
    APP_COMPONENT ||--o{ API_REQUEST : sends
    API_REQUEST ||--|| API_RESPONSE : returns
    API_RESPONSE ||--|| JOKE : contains
    JOKE_STATE ||--|| JOKE : displays

    APP_COMPONENT {
        string name
        string file_path
        string lifecycle
    }

    JOKE_STATE {
        string currentText
        string initialValue
        string errorFallback
    }

    API_REQUEST {
        string method
        string endpoint
        string acceptHeader
    }

    API_RESPONSE {
        boolean success
        string statusCode
        object data
    }

    JOKE {
        string content
    }
```

## Application Flow

```mermaid
flowchart TD
    A[App Loads] --> B[Initialize joke state]
    B --> C[useEffect runs]
    C --> D[Fetch random joke from FreeAPI]
    D --> E{Request successful?}
    E -->|Yes| F[Extract data.data.content]
    F --> G[Update state]
    G --> H[Render joke text]
    E -->|No| I[Set Failed to load joke!]
    I --> H
    H --> J[User clicks Next Joke]
    J --> D
```

## Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Jokes_Viewer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Open in browser

Vite will print a local development URL, usually:

```text
http://localhost:5173
```

## Available Scripts

- `npm run dev` starts the Vite development server
- `npm run build` creates a production build in `dist/`
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint on the project

## Current Behavior

- One joke is shown at a time
- Jokes are not stored permanently
- No backend server is used in this project
- No database is used in this project
- All data comes directly from the external API at runtime

## Possible Improvements

- Add loading and disabled button states during fetch
- Display joke metadata if the API provides more fields
- Add toast or inline error UI instead of plain text fallback
- Save previously viewed jokes in local state
- Add a favorites feature using `localStorage`
- Improve naming, for example renaming `getrandomJoke` to `getRandomJoke`
- Fix the visible title typo from `Generater` to `Generator`

## Deployment

Because this is a Vite frontend project, it can be deployed easily to platforms such as:

- Vercel
- Netlify
- GitHub Pages

Build the project with:

```bash
npm run build
```

The generated production files will be created in the `dist/` folder.

## Summary

This project is a beginner-friendly example of how to:

- Build a React single-page app
- Fetch data from a public API
- Manage component state with `useState`
- Trigger side effects with `useEffect`
- Render API data in a clean user interface
