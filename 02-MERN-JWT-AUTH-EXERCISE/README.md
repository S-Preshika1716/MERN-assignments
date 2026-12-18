# Backend setup
Copy `.env.example` to `.env`. Generate JWT secret with:
`node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`
Run `npm install`, then `npm start`. Create the first ADMIN with `node scripts/createAdmin.js`.
