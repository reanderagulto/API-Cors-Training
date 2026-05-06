# CORS Demo

A small demo project that shows a simple Express backend API and a client-side static site.

## Project structure

- `server/` - Node.js backend using Express + CORS
- `client/` - Static HTML/JS client served locally on `127.0.0.1:5000`

## Backend

The backend is located in `server/` and exposes an example JSON endpoint.

### Install dependencies

```bash
cd server
npm install
```

### Run backend

```bash
cd server
npm run dev
```

This will start the backend from `server/server.js` using `nodemon`.

## Client

The client is a static site in `client/`.

### Run client server

```bash
cd client
node server.js
```

Open `http://127.0.0.1:5000` in your browser to view the client.

## Notes

- The client server is intentionally separate from the backend.
- If you need to change the port, update `client/server.js`.
- The backend uses CORS, so the client can safely call the API from a different origin.
