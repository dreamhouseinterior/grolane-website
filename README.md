# Grolane - MERN starter (Phase 1)

## Run it
Prerequisites: Node 18+ and MongoDB running locally (or a MongoDB Atlas URI).

### 1. Backend
cd server
npm install
cp .env.example .env      # then edit MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run seed              # creates the first superadmin
npm run dev               # http://localhost:5000/api/health

### 2. Frontend (new terminal)
cd client
npm install
cp .env.example .env
npm run dev               # http://localhost:5173

## Test the enquiry API
curl -X POST http://localhost:5000/api/enquiries -H "Content-Type: application/json" \
 -d '{"name":"Test User","phone":"+91 9876543210","email":"t@example.com","projectType":"Web Application","idea":"I want an app for my shop","consent":true}'

## Phase roadmap
1. (this) Backend enquiry + auth, Home sections, scope builder, i18n, contact form
2. Remaining public pages (About, Services, Industries, FAQ, Privacy, Terms), status tracker, WhatsApp
3. Admin panel UI (login, enquiries table, drawer, CSV)
4. Portfolio + SiteSettings models, uploads, admin CRUD
5. Deployment
