# MindVault

A MERN knowledge base where teams write, search and ask questions about their documents, with Gemini summaries and tags.

## Setup
Needs Node.js 20 or newer and a MongoDB database.

1. `npm run setup` installs all dependencies.
2. Copy `server/.env.example` to `server/.env` and fill in your values.
3. `npm run server`, then in a second terminal `npm run client`.
4. `npm run check` makes a production build.

## Features
Register and log in, create, edit and delete documents, version history, tag filter, text and AI search, question answering, and a team activity feed.

The MongoDB database name is still `knowledge-hub`, so existing data stays available.
