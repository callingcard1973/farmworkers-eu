# farmworkers.eu - Domain Setup & Landing Page Spec

---

## Domain Status
- **Domain**: farmworkers.eu
- **Status**: To be registered / configured
- **Nameservers**: TBD (recomand: Cloudflare pentru DNS + proxy + analytics)
- **SSL**: Let's Encrypt (auto via Cloudflare / Caddy / Nginx)

---

## Hosting Options

| Opțiune | Cost | Complexitate | Recomandat pentru |
|---------|------|--------------|-------------------|
| **GitHub Pages** + Cloudflare | Gratuit | Scăzut | Landing statică simplă |
| **Netlify** + Cloudflare | Gratuit (plan hobby) | Scăzut | Formulare, funcții serverless |
| **VPS propriu** (minipc/raspibig) | 0 RON (hardware existent) | Mediu | Control total, backend Python/Go |
| **Cloudflare Pages** | Gratuit | Scăzut | Static + Functions (Workers) |

> **Recomandare**: **Cloudflare Pages** (gratuit, deploy din Git, Functions pentru formulare, analytics built-in, DDoS protection). Repository: `farmworkers-eu` pe GitHub/GitLab.

---

## Landing Page Structure (v1 - Launch)

### Sections
1. **Hero**
   - Headline: "Târgul de Joburi Meserii Agricole - Buzău 2027"
   - Subheadline: "Conectăm fermierii din Buzău cu muncitori calificați. 2-3 Aprilie 2027."
   - CTA Buttons: "Înscrie-te ca Exposant" | "Vreau să particip ca Muncitor"
   - Countdown timer (opțional)

2. **Pentru Fermieri / Employers** (3 carduri)
   - Găsește muncitori pentru sezonul 2027
   - Prezentază ferma ta la 500+ candidați
   - Pachete de la 0 RON (pilot)

3. **Pentru Muncitori / Job Seekers**
   - Intrare liberă
   - Joburi: operator combine, tractorist, muncitor recoltă, zootehnician, mecanic agricol
   - Contracte sezoniere / permanente / zile

4. **Program Eveniment** (timeline vizual)

5. **Parteneri & Susținători** (logo-uri AJOFM, Consiliu Județean, etc.)

6. **Contact / FAQ**
   - Email: contact@farmworkers.eu
   - Telefon: +40 xxx xxx xxx
   - Formular întrebări

7. **Footer**
   - Links: Termeni, GDPR, Cookie Policy
   - Social: Facebook, LinkedIn
   - Organizator: INTERJOB / FREEBUFF

---

## Technical Stack (Cloudflare Pages)

```
farmworkers-eu/
├── public/
│   ├── index.html          # Landing page
│   ├── exhibitor.html      # Pagina exposanți
│   ├── jobseeker.html      # Pagina muncitori
│   ├── partners.html       # Parteneri
│   ├── assets/
│   │   ├── css/
│   │   │   └── style.css
│   │   ├── js/
│   │   │   └── main.js
│   │   └── images/
│   │       ├── hero-bg.jpg
│   │       ├── logo.svg
│   │       └── partners/
│   └── robots.txt
├── functions/              # Cloudflare Workers (serverless)
│   ├── api/
│   │   ├── exhibitor-register.js   # POST - înregistrare exposant
│   │   ├── jobseeker-register.js   # POST - înregistrare muncitor
│   │   └── contact.js              # POST - formular contact
│   └── _middleware.js              # CORS, rate limit, validation
├── wrangler.toml           # Config Cloudflare
├── package.json
└── README.md
```

---

## Forms & Data Collection

### Exposant Registration
- Nume fermă / companie
- CUI / CIF
- Persoană contact + funcție
- Telefon + Email
- Profil activitate (selectare multiplă: culturi/zootehnie/mecanizare/servicii)
- Număr muncitori căutați (pe categorii)
- Pachet dorit (Standard / Premium / Partner)
- Mesaj / cerințe speciale
- GDPR consent

### Job Seeker Registration (opțional, pentru headcount)
- Nume + Prenume
- Telefon
- Email
- Localitate
- Experiență agricola (ani)
- Funcții anterioare
- Disponibilitate (sezonier / permanent / zi)
- Permis categorie (B / C / Tractor / Combine)
- GDPR consent

### Data Storage
- **Cloudflare D1** (SQLite serverless) - gratuit până la 5GB
- Sau **Google Sheets** via Apps Script (simplu, vizibil echipă)
- Sau **Airtable** (gratuit 1000 records)
- Export CSV pentru CRM INTERJOB

---

## Email Setup (contact@farmworkers.eu)

| Provider | Cost | Setup |
|----------|------|-------|
| **Cloudflare Email Routing** | Gratuit | Forward către Gmail/Outlook existent |
| **Zoho Mail** | Gratuit (5 useri) | MX records, interfață web |
| **Brevo (Sendinblue)** | Gratuit 300 zi | Transactional + marketing |
| **Gmail alias** | Gratuit | Alias pe cont existent |

> **Recomandare**: Cloudflare Email Routing → forward la `office@interjob.ro` sau cont dedicat Gmail. Pentru trimitere: Brevo (free tier) cu sender `noreply@farmworkers.eu`.

---

## Analytics & Tracking

- **Cloudflare Web Analytics** (gratuit, privacy-first, nu cookie banner needed)
- **Plausible** (self-hosted pe VPS sau cloud, ~$9/lună) - dacă vrem detalii
- **Google Analytics 4** (gratuit) - standard, necesită consent

> **Recomandare**: Cloudflare Web Analytics (built-in, zero config, GDPR-friendly).

---

## SEO & Social

- `sitemap.xml` generat la build
- `robots.txt` allow all
- Open Graph tags pe toate paginile
- Twitter Cards
- JSON-LD Event schema pe `index.html` (pentru Google Events)

---

## Deployment Checklist

- [ ] Înregistrare domeniu farmworkers.eu
- [ ] Configurare Cloudflare (DNS, SSL, Proxy, Analytics)
- [ ] Repo GitHub `farmworkers-eu` + push cod
- [ ] Conectare Cloudflare Pages → repo
- [ ] Configurare variabile mediu (API keys, email forward)
- [ ] Test formulare (exposant, jobseeker, contact)
- [ ] Test deploy preview + production
- [ ] Configurare email routing `contact@farmworkers.eu`
- [ ] Submit sitemap la Google Search Console
- [ ] Anunț oficial (social media, email list ANOFM, AJOFM)

---

## Costuri Recurente (Anuale)

| Serviciu | Cost |
|----------|------|
| Domeniu .eu | ~40-60 RON/an |
| Cloudflare Pages / Workers / D1 / Analytics | **Gratuit** |
| Email routing | **Gratuit** |
| Brevo (transactional) | **Gratuit** (300/zi) |
| **TOTAL** | **~50 RON/an** |

---

## Next Steps ( După GO Tudor)

1. **Înregistrare domeniu** (Namecheap / Porkbun / Cloudflare Registrar)
2. **Setup Cloudflare** + DNS
3. **Scaffold repo** cu structura de mai sus
4. **Dezvoltare landing** (HTML/CSS/JS vanilla - zero dependencies)
5. **Deploy & test**
6. **Go live** + anunț

---

## Note

- Site-ul trebuie să fie **rapid, accesibil, mobile-first**
- Zero tracking invasive - respectăm GDPR by design
- Toate formularele au **honeypot + rate limit** (Cloudflare Turnstile gratuit opțional)
- Conținutul în **română** (primary), engleză (secondary - pentru muncitori străini)
- Imagini: stock photos agricultura Buzău / proprii (dacă avem)