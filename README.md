1. Create a Firebase project and enable Google authentication + Firestore database (in test mode while developing).
2. Replace firebase config in `src/firebase.js` with your project's config.
3. Install dependencies:
npm install
4. Run dev server:
npm run dev


Firestore structure used:
- users (collection) -> userId (doc)
- chats (collection) -> chatId (doc) -> messages (subcollection)


ChatId is created by sorting user uids: smallerUid_largerUid