# BAN CHAT setup

The public page is at `chat.html`. It is deliberately locked until the private backend is configured.

## Required backend
- Create a Firebase project and register a web app.
- Enable Firebase Authentication and Cloud Firestore.
- Deploy an HTTPS Cloud Function called `joinRoom`. It must verify the room code on the server, then mint a Firebase custom token with a `roomId` claim and return `{ "customToken": "...", "roomId": "..." }`.
- Store only a salted hash of the room code in server-side configuration/secrets. Never put the code or its hash in `chat.html`.
- Restrict Firestore access to authenticated users whose custom token claim matches the room path.

Example Firestore rules (adapt before deployment):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /rooms/{roomId}/messages/{messageId} {
      allow read, create: if request.auth != null
        && request.auth.token.roomId == roomId
        && request.resource.data.text is string
        && request.resource.data.text.size() > 0
        && request.resource.data.text.size() <= 1000;
      allow update, delete: if false;
    }
  }
}
```

In `chat.html`, replace `firebaseConfig = null` with the Firebase web config object and set `JOIN_ROOM_URL` to the deployed function URL.

Do not publish the room code in this repository. Share it privately with the one friend you invite. Use a long, random code and rotate it if it leaks.

**Status:** Frontend created; live messaging will work only after the Firebase backend and secure code-verification function are deployed.
