# Luca Codes — portfolio + blog file-based

Portfolio personale minimale e responsive. Contatti e progetti vivono in un solo file TypeScript; gli articoli sono file Markdown ordinati automaticamente per data.

Per la guida completa a dominio, DNS, Cloudflare Workers e deploy, consulta [DEPLOY.md](DEPLOY.md).

## Per iniziare

Requisiti: Node.js 22.13+ e npm.

```bash
npm install
npm run dev
```

Controllo di produzione:

```bash
npm run content:check
npm run build
```

## Personalizzazione iniziale (5 minuti)

1. Apri `data/site.ts`.
2. Sostituisci nome, bio, email, posizione, GitHub e LinkedIn.
3. Aggiorna l'array `projects` nello stesso file.
4. Per usare una foto, aggiungi `public/profile.jpg` e imposta `profileImage: "/profile.jpg"`. Se lasci la stringa vuota appare il monogramma `LC`.
5. Cerca `lucacookscode.com` e sostituiscilo se scegli un altro dominio (metadata, sitemap e robots).

## Pubblicare un nuovo articolo

1. Copia `content/drafts/post-template.md.example` in `content/posts/`.
2. Rinominalo, per esempio `2026-09-04-titolo-del-post.md`.
3. Compila il frontmatter e scrivi in Markdown.
4. Esegui `npm run content:check` e il normale build/deploy.

Il sito scopre automaticamente tutti i `.md` in `content/posts`, crea una pagina usando il nome del file come slug, calcola il tempo di lettura e ordina l'indice dal più recente. La categoria diventa automaticamente un filtro.

## Aggiungere un progetto

1. Crea un file `.md` in `content/projects/`, per esempio `mio-progetto.md`.
2. Inserisci nel frontmatter `title`, `description`, `category`, `tags` e `href`.
3. Scrivi una breve descrizione tecnica nel corpo del file.

Il progetto apparirà automaticamente in `/projects` e avrà una pagina dedicata all'indirizzo `/projects/nome-del-file`.

Frontmatter minimo:

```yaml
---
title: "Titolo"
description: "Descrizione breve"
date: "2026-09-04"
category: "Architettura"
tags: ["design", "typescript"]
featured: false
---
```

### Immagini

Metti i file in `public/images/posts/` e richiamali nel Markdown:

```md
![Descrizione accessibile](/images/posts/la-mia-immagine.jpg)
```

### Diagrammi Mermaid

Usa un blocco di codice `mermaid`; verrà trasformato in un diagramma:

````md
```mermaid
flowchart LR
  A[File Markdown] --> B[Pagina blog]
```
````

Sono supportati anche tabelle, checklist, blockquote, link e blocchi di codice.

## Contatti

Il form sotto ogni articolo non invia dati a un server: prepara un messaggio e apre il client email del visitatore. È privato e non richiede backend. In futuro puoi sostituire solo `components/contact-form.tsx` con un endpoint serverless o un servizio form, senza cambiare gli articoli.

## Tema chiaro/scuro

Il toggle salva la scelta in `localStorage`. Alla prima visita rispetta `prefers-color-scheme`. I colori sono token CSS definiti all'inizio di `app/globals.css`, quindi il tema si modifica da un solo punto.

## Struttura

```text
luca-codes-portfolio/
├── app/
│   ├── blog/
│   │   ├── [slug]/page.tsx       # pagina generica di ogni post
│   │   └── page.tsx              # archivio + filtri categorie
│   ├── globals.css               # design system e responsive
│   ├── layout.tsx                # SEO e metadata social globali
│   ├── page.tsx                  # homepage
│   ├── robots.ts
│   └── sitemap.ts
├── components/                   # componenti UI piccoli e riusabili
├── content/
│   ├── drafts/                   # template non pubblicati
│   └── posts/                    # un file Markdown = un articolo
│       projects/                 # un file Markdown = un progetto
├── data/site.ts                  # bio, link e progetti
├── lib/posts.ts                  # caricamento, ordinamento, reading time
├── public/
│   └── images/posts/             # immagini degli articoli
└── scripts/check-content.mjs     # controllo frontmatter
```

## Perché resta manutenibile

- **Contenuti separati dalla UI:** scrivere un articolo non richiede modifiche React.
- **Una fonte di configurazione:** contatti e progetti sono in `data/site.ts`.
- **Contenuti versionati:** Git conserva versioni, bozze e cronologia editoriale.
- **Route generica:** `app/blog/[slug]/page.tsx` serve ogni post presente e futuro.
- **Componenti sostituibili:** tema, form, renderer Markdown e filtri sono indipendenti.
- **Estensione graduale:** newsletter, RSS, ricerca o CMS Git-based si possono aggiungere senza riscrivere i contenuti.

## Estensioni consigliate, quando servono

1. Feed RSS generato dagli stessi post.
2. Evidenziazione sintattica server-side con Shiki.
3. Test automatici di link e immagini.
4. Commenti basati su GitHub Discussions, se vuoi conversazioni pubbliche.
5. Un CMS Git-based solo se vorrai scrivere senza aprire i file.

## Dominio e deploy

`lucacookscode.com` è più personale e memorabile; `lucadoescode.com` è più descrittivo ma meno caratteristico. `.com` è universale, `.dev` comunica subito il contesto tecnico (ed è HTTPS-only), `.it` valorizza un pubblico italiano.

Prima dell'acquisto verifica disponibilità e omonimie presso il registrar. Dopo il deploy collega il dominio personalizzato e aggiorna le occorrenze del dominio nel codice.

### Pubblicazione su Cloudflare Workers

Il progetto è già predisposto per Cloudflare Workers tramite Wrangler. Servono un account Cloudflare e Node.js 22.13+.

1. Installa le dipendenze e controlla il sito in locale:

  ```bash
  npm install
  npm run content:check
  npm run lint
  npm run build
  ```

2. Autenticati con Cloudflare dal terminale:

  ```bash
  npx wrangler login
  ```

3. Pubblica il Worker:

  ```bash
  npx wrangler deploy
  ```

  Wrangler mostrerà l'URL `*.workers.dev` del sito.

4. Per collegare un dominio, apri Cloudflare Dashboard > Workers & Pages > il Worker > Settings > Domains & Routes, quindi aggiungi il dominio o una route. Se il DNS è già su Cloudflare, il record viene configurato automaticamente.

Per gli aggiornamenti: modifica codice o Markdown, esegui `npm run content:check`, poi ripeti `npm run build` e `npx wrangler deploy`. Il portfolio non usa variabili d'ambiente o chiavi API.
