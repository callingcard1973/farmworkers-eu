# Deploy Checklist - farmworkers.eu

Since you own the domain, here's the exact sequence to go live.

---

## 1. Cloudflare Setup (5 min)

```bash
# 1. Login to Cloudflare dashboard
# 2. Add site: farmworkers.eu
# 3. Choose Free plan
# 4. Copy nameservers (e.g., nina.ns.cloudflare.com, tom.ns.cloudflare.com)
# 5. Go to your registrar (Namecheap/Porkbun/GoDaddy/Cloudflare Registrar)
# 6. Replace nameservers with Cloudflare's
# 7. Wait for propagation (usually 5-30 min)
# 8. In Cloudflare: SSL/TLS → Full (strict)
# 9. Speed → Auto Minify: CSS, JS, HTML ON
# 10. Caching → Browser Cache TTL: 4 hours
```

---

## 2. GitHub Repo & Cloudflare Pages (10 min)

```bash
# Create repo locally
mkdir farmworkers-eu && cd farmworkers-eu

# Structure
mkdir -p public/assets/{css,js,images/partners}
mkdir -p functions/api

# Copy files from /home/tudor/FREEBUFF/FARMWORKERS/
cp /home/tudor/FREEBUFF/FARMWORKERS/about.html public/
# Create index.html, exhibitor.html, jobseeker.html, contact.html from templates
# Create assets/css/style.css, assets/js/main.js

# Git init
git init
git add .
git commit -m "Initial landing page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/farmworkers-eu.git
git push -u origin main
```

**In Cloudflare Pages:**
1. Pages → Create a project → Connect to Git → Select repo
2. Build settings:
   - Framework preset: **None**
   - Build command: `echo "static site"`
   - Build output directory: `public`
   - Root directory: `/`
3. Environment variables (if any): none needed for v1
4. Deploy → get `*.pages.dev` URL

**Custom domain:**
- Pages → Custom domains → Add `farmworkers.eu` + `www.farmworkers.eu`
- Cloudflare auto-provisions SSL

---

## 3. Cloudflare Workers (Forms API) - Optional for v1

```bash
# In repo root: wrangler.toml
name = "farmworkers-api"
main = "functions/api/[[path]].js"
compatibility_date = "2026-12-13"

[[d1_databases]]
binding = "DB"
database_name = "farmworkers-db"
database_id = "xxx"  # after `wrangler d1 create farmworkers-db`
```

```bash
# Create D1 database
wrangler d1 create farmworkers-db
# Copy database_id to wrangler.toml

# Create schema
wrangler d1 execute farmworkers-db --command="
CREATE TABLE exhibitors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company_name TEXT, cui TEXT, contact_name TEXT, contact_role TEXT,
  phone TEXT, email TEXT, activities TEXT, workers_needed TEXT,
  package TEXT, message TEXT, gdpr INTEGER, created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE jobseekers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT, last_name TEXT, phone TEXT, email TEXT,
  locality TEXT, experience_years INTEGER, previous_roles TEXT,
  availability TEXT, license_categories TEXT, gdpr INTEGER,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT, email TEXT, subject TEXT, message TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
"
```

---

## 4. Email Routing (2 min)

**Cloudflare → Email → Email Routing:**
1. Enable Email Routing
2. Create custom address: `contact@farmworkers.eu`
3. Destination: your existing email (e.g., `tudor@interjob.ro` or `office@freebuff.ro`)
4. Verify via link sent to destination

**For sending (Brevo):**
- Add domain `farmworkers.eu` in Brevo → Senders & IPs
- Verify DNS (TXT, DKIM, SPF, DMARC) - Cloudflare DNS makes this easy
- Sender: `noreply@farmworkers.eu` for auto-replies

---

## 5. DNS Records (Cloudflare DNS tab)

| Type | Name | Content | Proxy |
|------|------|---------|-------|
| A | @ | 192.0.2.1 (dummy for Pages) | 🟠 Proxied |
| CNAME | www | farmworkers-eu.pages.dev | 🟠 Proxied |
| TXT | @ | v=spf1 include:spf.brevo.com ~all | 🔴 DNS only |
| TXT | brevo._domainkey | [DKIM from Brevo] | 🔴 DNS only |
| TXT | _dmarc | v=DMARC1; p=quarantine; rua=mailto:dmarc@farmworkers.eu | 🔴 DNS only |

---

## 6. Analytics

**Cloudflare → Analytics → Web Analytics:**
- Enable for `farmworkers.eu`
- No code needed (automatic via proxy)
- GDPR-friendly, no cookie banner

---

## 7. Files to Create (from templates)

### public/index.html (Hero + CTA)
### public/exhibitor.html (Form + details)
### public/jobseeker.html (Form + details)
### public/contact.html (Form + info)
### public/assets/css/style.css (shared styles)
### public/assets/js/main.js (form handling, smooth scroll)
### functions/api/exhibitor-register.js
### functions/api/jobseeker-register.js
### functions/api/contact.js

---

## 8. Go Live Checklist

- [ ] Domain resolves to Cloudflare nameservers
- [ ] SSL certificate active (Full strict)
- [ ] Pages deploy successful (green check)
- [ ] Custom domains `farmworkers.eu` + `www` active
- [ ] `about.html` accessible at `/about.html`
- [ ] Forms submit → check D1 / email forwarding
- [ ] Email routing `contact@farmworkers.eu` → your inbox works
- [ ] Brevo sender verified + test email sent
- [ ] Analytics showing visits
- [ ] Sitemap submitted to Google Search Console
- [ ] Social preview (og:image) renders correctly

---

## 9. Cost Summary

| Item | Cost |
|------|------|
| Domain .eu (renewal) | ~50 RON/an |
| Cloudflare Pages/Workers/D1/Analytics | **Free** |
| Email Routing | **Free** |
| Brevo (300 emails/day) | **Free** |
| **Total** | **~50 RON/an** |

---

## Next Action

**You do:** Nameserver change at registrar → tell me when done.

**I do:** Scaffold repo + push → Cloudflare Pages connect → Workers + D1 → DNS + Email → test.

Ready when you are.