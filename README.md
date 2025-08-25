# Node Starter Project

A minimal Express.js API with a simple file-based "database".  
Structure mirrors what you saw on GitHub:

```
db/                 # JSON data
src/                # source code
  controllers/
  middleware/
  routes/
.gitignore
README.md
index.js
package.json
package-lock.json   # created after install
```

## Quick start

```bash
# 1) install
npm install

# 2) run dev (auto-restart with nodemon)
npm run dev

# 3) or run prod
npm start
```

### API

- `GET /api/users` — list users
- `GET /api/users/:id` — get one
- `POST /api/users` — create `{ name, email, age }`
- `PUT /api/users/:id` — replace
- `PATCH /api/users/:id` — partial update
- `DELETE /api/users/:id` — remove