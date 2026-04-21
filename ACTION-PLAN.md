# Action Plan SEO — AM Digital
**Data audit:** 2026-04-21  
**Score attuale:** 34/100  
**Score stimato post-fix:** 78/100

---

## CRITICI — Fix immediati

### 1. Correggere H1 (5 min)
- **File**: `components/blocks/scroll-expansion-hero.tsx`
- **Riga**: 308, 314
- **Fix**: Cambiare il primo `motion.h2` in `motion.h1`, il secondo in `motion.div`

### 2. Meta title keyword-rich (5 min)
- **File**: `app/layout.tsx`
- **Riga**: 9
- **Fix**: `"AM Digital | Studio Creativo — Web Design & Development"`

### 3. Meta description completa (5 min)
- **File**: `app/layout.tsx`
- **Riga**: 10
- **Fix**: `"Studio creativo specializzato in web development, UI/UX design e branding. Alessio Marcelli trasforma idee in esperienze digitali memorabili. Primo confronto gratuito."`

### 4. Aggiungere Open Graph + Twitter Card (20 min)
- **File**: `app/layout.tsx`
- Aggiungere proprietà `openGraph` e `twitter` all'oggetto `metadata`

### 5. Creare robots.ts (5 min)
- **File**: `app/robots.ts` (nuovo)
- Allow `/`, disallow `/api/`
- Riferimento sitemap

### 6. Creare sitemap.ts (10 min)
- **File**: `app/sitemap.ts` (nuovo)
- Includere homepage + pagine legali

### 7. Aggiungere JSON-LD schema (30 min)
- **File**: `app/layout.tsx`
- Schemi: `Person`, `WebSite`, `FAQPage`

---

## ALTA PRIORITÀ — Entro 1 settimana

### 8. Correggere anchor link mismatch (15 min)
- **File**: `components/ui/navbar.tsx`, `components/ui/footer-section.tsx`
- Aggiungere `id="come-lavoro"`, `id="servizi"`, `id="faq"`, `id="contatti"` ai rispettivi componenti

### 9. Convertire img in next/image nei servizi (20 min)
- **File**: `components/ui/services.tsx`
- Aggiungere `framerusercontent.com` a `next.config.ts` remotePatterns
- Convertire `<img>` → `<Image>` con `width`, `height`, `alt` appropriati

### 10. Aggiungere llms.txt (10 min)
- **File**: `public/llms.txt` (nuovo)
- Descrivere sito, autore, servizi per AI crawler

### 11. Creare pagine legali (2-4 ore)
- `/app/privacy/page.tsx`
- `/app/cookie/page.tsx`
- `/app/termini/page.tsx`

### 12. Aggiungere real social URLs (5 min)
- **File**: `components/ui/contact.tsx`, `components/ui/footer-section.tsx`
- Sostituire `href="#"` con URL reali

---

## MEDIA PRIORITÀ — Entro 1 mese

### 13. Canonical tag
### 14. Migliorare alt text hero image
### 15. Creare pagina /about
### 16. FAQPage schema dettagliato
### 17. Ottimizzare FluidParticlesBackground per mobile (ridurre particelle su dispositivi lenti)

---

## Deployment Checklist
- [ ] H1 corretto
- [ ] Meta title/description aggiornati
- [ ] Open Graph tags aggiunti
- [ ] robots.ts creato
- [ ] sitemap.ts creato
- [ ] JSON-LD schema aggiunto
- [ ] Anchor link corretti
- [ ] img → next/image nei servizi
- [ ] llms.txt creato
- [ ] Pagine legali create
- [ ] Social URL reali inseriti
- [ ] Lighthouse score SEO >= 90
- [ ] Google Search Console → sitemap inviato
