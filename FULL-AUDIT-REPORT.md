# SEO Audit Report — AM Digital
**Date:** 2026-04-21  
**Site:** AM Digital (portfolio personale di Alessio Marcelli)  
**Stack:** Next.js 16.2.4, React 19, Tailwind CSS 4, TypeScript  
**Status:** Pre-deployment (analisi del codice sorgente)

---

## Overall SEO Health Score: 34/100

| Categoria | Score | Peso | Contributo |
|-----------|-------|------|------------|
| Technical SEO | 20/100 | 22% | 4.4 |
| Content Quality | 68/100 | 23% | 15.6 |
| On-Page SEO | 25/100 | 20% | 5.0 |
| Schema / Structured Data | 0/100 | 10% | 0.0 |
| Performance (CWV) | 55/100 | 10% | 5.5 |
| AI Search Readiness | 15/100 | 10% | 1.5 |
| Images | 40/100 | 5% | 2.0 |

---

## Executive Summary

### Top 5 Critical Issues
1. **Nessun H1** — il titolo della pagina è suddiviso in due tag `<h2>`, struttura heading rotta
2. **Meta title e description inadeguati** — title "AM-Digital" (10 chars), description 32 chars, zero keyword
3. **Nessun Open Graph / Twitter Card** — zero ottimizzazione per la condivisione social
4. **Nessun robots.txt / sitemap.xml** — i crawler non hanno istruzioni esplicite
5. **Nessun JSON-LD schema** — nessun rich snippet, segnali AI-search assenti

### Top 5 Quick Wins
1. Aggiornare meta title + description → 15 minuti
2. Creare `app/robots.ts` → 5 minuti
3. Creare `app/sitemap.ts` → 10 minuti
4. Aggiungere Open Graph tags in `layout.tsx` → 20 minuti
5. Correggere struttura H1/H2 nel componente hero → 5 minuti

---

## Technical SEO

### Meta Tags (app/layout.tsx)
| Tag | Stato | Valore Attuale | Problema |
|-----|-------|----------------|----------|
| title | ⚠️ | "AM-Digital" | Solo 10 chars, nessuna keyword |
| description | ⚠️ | "Sito personale di Alessio Marcelli" | Solo 32 chars (ideale 150-160) |
| canonical | ❌ | Assente | Rischio duplicate content |
| og:title | ❌ | Assente | Nessuna anteprima social |
| og:description | ❌ | Assente | — |
| og:image | ❌ | Assente | — |
| og:url | ❌ | Assente | — |
| twitter:card | ❌ | Assente | — |
| lang | ✅ | "it" | Corretto |
| viewport | ✅ | Auto (Next.js) | Corretto |

### Crawling & Indexing
- **robots.txt**: ❌ ASSENTE — nessun file in `/public/robots.txt` né `app/robots.ts`
- **sitemap.xml**: ❌ ASSENTE — nessun file in `/public/sitemap.xml` né `app/sitemap.ts`
- **favicon**: ✅ Presente (`/app/favicon.ico`)

### next.config.ts
- ✅ `remotePatterns` configurato per Unsplash, Pexels, ufs.sh
- ❌ `framerusercontent.com` non nella allowlist (le img dei servizi usano `<img>` plain)
- ❌ Nessuna configurazione headers SEO (Cache-Control, X-Robots-Tag)

---

## Content Quality

### Heading Structure
| Tag | Contenuto | File:Riga | Problema |
|-----|-----------|-----------|---------|
| h2 | "AM" (prima parola) | scroll-expansion-hero.tsx:308 | Dovrebbe essere H1 |
| h2 | "Digital" (resto titolo) | scroll-expansion-hero.tsx:314 | Titolo spezzato su due H2 |
| h2 | "Come lavoro" | how-i-work.tsx:106 | ✅ Corretto |
| h2 | "Come posso aiutarti" | services.tsx:218 | ✅ Corretto |
| h2 | "Domande frequenti" | faq.tsx:98 | ✅ Corretto |
| h2 | "Iniziamo a lavorare insieme" | contact.tsx:127 | ✅ Corretto |

**CRITICO**: Nessun H1 presente. Il titolo "AM Digital" è suddiviso in due H2 distinti.

### Alt Text Immagini
| Elemento | File:Riga | Alt Attuale | Problema |
|----------|-----------|-------------|---------|
| next/image (background hero) | scroll-expansion-hero.tsx:189 | "Background" | Generico |
| next/image (media) | scroll-expansion-hero.tsx:269 | title o "Media content" | Accettabile |
| img (servizi, back) | services.tsx:123 | service.title | ✅ Accettabile |
| img (servizi, front) | services.tsx:128 | service.title | ✅ Accettabile |

### Keyword Presence
- ✅ "AM Digital" — presente in navbar, footer, hero, page title
- ✅ "Web Development", "Creative Design", "Branding", "Product Design" — in services
- ✅ "Studio creativo", "sviluppo web" — in footer description
- ⚠️ Nessuna keyword nel meta title/description
- ⚠️ "Alessio Marcelli" — solo in footer, non nelle meta

### Internal Links
- ⚠️ Navbar: anchor `#prodotti`, `#design`, `#prezzi`, `#chi-siamo` → ID non esistono nel DOM
- ⚠️ Footer: anchor `#chi-siamo`, `#servizi`, `#faq`, `#contatti` → ID non esistono
- ❌ CTA navbar ("Accedi", "Registrati", "Inizia ora") → tutti `href="#"`
- ❌ Social links in contact → tutti `href="#"`
- ❌ Pagine legali nel footer → `/privacy`, `/cookie`, `/termini` → 404

---

## Schema / Structured Data
**Status: ❌ COMPLETAMENTE ASSENTE**

Schemi mancanti e opportunità:
- `Person` — Alessio Marcelli (nome, email, jobTitle, sameAs social)
- `LocalBusiness` / `ProfessionalService` — per lo studio AM Digital
- `WebSite` — per il sito principale
- `Service` — per ciascuno dei 4 servizi offerti
- `FAQPage` — per la sezione FAQ (6 domande già presenti nel codice)

**Impatto**: Nessun rich snippet nei risultati Google; segnali deboli per AI search.

---

## Performance Signals

### Image Optimization
- ✅ `next/image` con `priority` sull'immagine hero (LCP ottimizzato)
- ✅ Font Google caricato via `next/font` con subset `latin`
- ❌ Tag `<img>` plain in `services.tsx:123-132` — nessuna ottimizzazione, nessun lazy loading, nessun WebP

### JavaScript Bundle
- `framer-motion` ~40-50KB gzipped — usato ovunque (accettabile ma monitorare)
- `lucide-react` ~30-40KB gzipped — tree-shaken, accettabile
- Canvas background (`FluidParticlesBackground`) — animazione main thread, 2000 particelle — testare su mobile

### Core Web Vitals (stimati)
- **LCP**: Probabile 2-3s (hero image con priority, ma JS pesante)
- **CLS**: Basso (font ottimizzato, animazioni con dimensioni fisse)
- **INP**: Rischio medio (scroll handler con preventDefault nel componente hero)

---

## AI Search Readiness
- ❌ `llms.txt` assente
- ❌ Schema Person/WebSite assente
- ✅ Contenuto FAQ strutturato e citable
- ✅ Descrizioni servizi dettagliate
- ⚠️ Segnali autore deboli (solo email e nome, nessun social reale)

---

## Pagine Mancanti
| Pagina | Referenziata In | Status |
|--------|----------------|--------|
| /privacy | footer-section.tsx:40 | ❌ 404 |
| /cookie | footer-section.tsx:41 | ❌ 404 |
| /termini | footer-section.tsx:42 | ❌ 404 |
| /about | — | ❌ Non creata (raccomandata) |
