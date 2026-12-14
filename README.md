# FarmWorkers.eu - Târgul de Joburi Meserii Agricole Buzău 2027

> **Landing page + formulare + backend** pentru evenimentul care conectează muncitorii agricoli români cu empleatori din Germania, Olanda, Belgia, Danemarca, Austria.

**Live:** https://farmworkers.eu (după deploy)

---

## 📁 Structură Proiect

```
farmworkers-eu/
├── public/                    # Static site (Cloudflare Pages)
│   ├── index.html            # Homepage
│   ├── about.html            # Despre noi
│   ├── exhibitor.html        # Pentru employeri UE
│   ├── jobseeker.html        # Pentru muncitori RO
│   ├── contact.html          # Contact
│   ├── assets/
│   │   ├── css/style.css     # Shared styles
│   │   ├── js/main.js        # Shared JS (forms, smooth scroll, animations)
│   │   └── images/           # Logo, OG banner, partner logos
│   └── robots.txt
├── functions/api/            # Cloudflare Workers (serverless)
│   ├── exhibitor-register.js # POST /api/exhibitor-register
│   ├── jobseeker-register.js # POST /api/jobseeker-register
│   └── contact.js            # POST /api/contact
├── wrangler.toml             # Cloudflare config
├── schema.sql                # D1 database schema
├── DEPLOY_CHECKLIST.md       # Step-by-step deploy guide
└── README.md                 # This file
```

---

## 🚀 Quick Deploy

### Prerequisites
- Cloudflare account (free)
- GitHub account
- Domain `farmworkers.eu` (already owned)

### 1. Push to GitHub
```bash
cd /home/tudor/FREEBUFF/FARMWORKERS
git init
git add .
git commit -m "Initial commit: landing page + forms + workers"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/farmworkers-eu.git
git push -u origin main
```

### 2. Cloudflare Pages Setup
1. Dashboard → **Pages** → **Create a project** → **Connect to Git**
2. Select repo `farmworkers-eu`
3. Build settings:
   - Framework preset: **None**
   - Build command: `echo "static site"`
   - Build output directory: `public`
   - Root directory: `/`
4. **Deploy**

### 3. Custom Domain
- Pages → Project → **Custom domains** → Add `farmworkers.eu` + `www.farmworkers.eu`
- Cloudflare auto-provisions SSL

### 4. D1 Database
```bash
# Install Wrangler
npm install -g wrangler
wrangler login

# Create database
wrangler d1 create farmworkers-db
# Copy the database_id to wrangler.toml

# Run schema
wrangler d1 execute farmworkers-db --file=schema.sql
```

### 5. Workers (API)
- Workers are auto-deployed with Pages when in `functions/` directory
- Bind D1 in Pages project settings: **Settings** → **Functions** → **D1 databases** → Add binding `DB` → select `farmworkers-db`

### 6. Email Routing
- Cloudflare → **Email** → **Email Routing** → Enable
- Create `contact@farmworkers.eu` → forward to your email
- (Optional) Add `noreply@farmworkers.eu` for auto-replies via Brevo

### 7. DNS (Cloudflare DNS tab)
| Type | Name | Content | Proxy |
|------|------|---------|-------|
| A | @ | 192.0.2.1 | 🟠 Proxied |
| CNAME | www | farmworkers-eu.pages.dev | 🟠 Proxied |
| TXT | @ | v=spf1 include:spf.brevo.com ~all | 🔴 DNS only |
| TXT | brevo._domainkey | [DKIM from Brevo] | 🔴 DNS only |
| TXT | _dmarc | v=DMARC1; p=quarantine; rua=mailto:dmarc@farmworkers.eu | 🔴 DNS only |

---

## 🎯 Pages & Features

| Page | Path | Description |
|------|------|-------------|
| Home | `/` | Hero, value props, audience cards, program, CTA |
| Despre | `/about.html` | Misiune, de ce Buzău, employer benefits, worker benefits, model, organizers, history |
| Employeri | `/exhibitor.html` | Pachete (0/500/1500 RON), profiluri muncitori, formular înscriere, FAQ |
| Muncitori | `/jobseeker.html` | Joburi (6 categorii, salarii), beneficii, proces 4 pași, formular înscriere, FAQ |
| Contact | `/contact.html` | Formular contact, info contact, quick links, social |

**Forms:** Honeypot protection, client + server validation, GDPR checkbox, D1 storage

---

## 🎨 Design System

- **Fonts:** Inter (Google Fonts)
- **Colors:** Primary `#1B5E20` (green), Secondary `#F57F17` (amber)
- **Radius:** 12px cards, 8px inputs/buttons
- **Shadows:** Layered (0.08 → 0.12 → 0.15)
- **Responsive:** Mobile-first, breakpoints 1024/768/480px
- **Accessibility:** Semantic HTML, ARIA labels, focus states, prefers-reduced-motion

---

## 💰 Costs (Annual)

| Service | Cost |
|---------|------|
| Domain `.eu` renewal | ~50 RON |
| Cloudflare Pages/Workers/D1/Analytics | Free |
| Email Routing | Free |
| Brevo (300 emails/day) | Free |
| **Total** | **~50 RON/an** |

---

## 📝 Content Updates

Edit files in `public/` → commit → push → auto-deploy via Cloudflare Pages.

**Key content files:**
- `public/index.html` - Homepage copy
- `public/about.html` - About page
- `public/exhibitor.html` - Employer packages, roles
- `public/jobseeker.html` - Job listings, salaries
- `public/assets/css/style.css` - Visual tweaks

---

## 🔧 Local Development

```bash
# Install Wrangler
npm install -g wrangler

# Serve locally (static + functions)
wrangler pages dev public --binding DB=farmworkers-db

# Or just static
npx serve public
# or
python3 -m http.server 8000 -d public
```

---

## 📋 Pre-Launch Checklist

- [ ] Domain resolves to Cloudflare nameservers
- [ ] SSL certificate active (Full strict)
- [ ] Pages deploy successful
- [ ] Custom domains active
- [ ] All 5 pages accessible
- [ ] Forms submit → check D1 data
- [ ] Email routing works
- [ ] Brevo sender verified
- [ ] Analytics showing visits
- [ ] Sitemap submitted to GSC
- [ ] OG image renders on social

---

## 📄 License

Proprietar - INTERJOB / FREEBUFF. Toate drepturile rezervate.

---

## 🤝 Contact

**Organizator:** INTERJOB / FREEBUFF
**Email:** contact@farmworkers.eu
**Website:** https://farmworkers.eu
**Eveniment:** 2-3 Aprilie 2027, Buzău, România