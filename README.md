# Foo News: a React Native App (Expo Router)

A mobile news-feed app built with **React Native**, **Expo** and **Expo Router** (file-based navigation with tabs, a dynamic `article/[id]` route and a login screen).

```
app/
├── login.js              login screen
└── (tabs)/
    ├── index.js          news feed
    ├── create.js         create an article
    ├── bookmarks.js      saved articles
    └── article/[id].js   article page
components/               Card, MainButton
data/articles.js          sample data
```

```bash
npm install
npx expo start            # open in Expo Go or an Android emulator
```

## My changes on top of the base app

1. Theme Color Change: Updated the main app header and active icons from blue to an elegant black.
2. Read Time: Added a dynamic "read time" label to all article cards in the news feed.
3. New Bookmarks Tab: Created a third navigation tab at the bottom called "Bookmarks" with its own screen.
4. Interactive Bookmark Button: Added a clickable "Bookmark" button to each article card that toggles state and shows a native popup alert.
5. Login Screen Upgrade: Improved the Login page by adding field borders, a "Forgot Password?" link, and updated text.

Screenshots from the emulator are in [`proof/`](proof).
