# Backend by Sheryians

A Node.js and Express API for user authentication and artist music uploads. User, music, and album data is stored in MongoDB, and uploaded audio files are stored with ImageKit.

## Requirements

- Node.js and npm
- A MongoDB connection string
- An ImageKit private key

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=replace_with_a_long_random_secret
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   ```

3. Start the server:

   ```bash
   npm start
   ```

   The API listens on `http://localhost:3000`. For development, run `npm run dev`.

## API

Authentication uses a `token` cookie set when registering or logging in. Music and album creation require an authenticated account with the `artist` role.

### Register

`POST /api/auth/register`

```json
{
  "username": "artist-name",
  "email": "artist@example.com",
  "password": "your-password",
  "role": "artist"
}
```

The `role` field is optional and defaults to `user`. Supported roles are `user` and `artist`.

### Log in

`POST /api/auth/login`

```json
{
  "username": "artist-name",
  "password": "your-password"
}
```

You can provide `email` instead of `username`.

### Upload music

`POST /api/music/upload`

Send a `multipart/form-data` request with:

- `title`: track title
- `music`: audio file

Requires the `token` cookie for an artist account.

### Create an album

`POST /api/music/album`

```json
{
  "title": "Album title",
  "musicIds": ["music-document-id"]
}
```

Requires the `token` cookie for an artist account. `musicIds` is an array of music document IDs.

## Available scripts

- `npm start` — start the server
- `npm run dev` — start the server with nodemon

