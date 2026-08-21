# Pubblicare il sito online

## 2. Dove comprare il dominio

Puoi comprare il dominio da:

- **Cloudflare Registrar**: spesso ha prezzi vicini al costo all'ingrosso e include la gestione DNS Cloudflare. È una scelta semplice se userai già Workers, ma non tutte le estensioni sono sempre disponibili.
- **Namecheap** o **Porkbun**: interfacce semplici, molte estensioni e gestione DNS abbastanza chiara.
- **OVH** o **Aruba**: alternative comuni in Europa e Italia, utili se vuoi anche altri servizi collegati al dominio.
- un altro registrar affidabile che supporti trasferimento del dominio, privacy WHOIS quando disponibile, DNS personalizzati e rinnovo automatico.

## 4. Controllare il sito in locale

```powershell
npm run dev
```

## 5. Eseguire i controlli di produzione

Prima di pubblicare, esegui:

```powershell
npm run content:check
npm run lint
npm run build
```

Il controllo dei contenuti verifica i frontmatter Markdown. La build genera gli asset in `dist/client`, che sono quelli configurati in `wrangler.jsonc` per Cloudflare Workers.

Se `npm run` è bloccato da PowerShell, usa:

```powershell
npm.cmd run content:check
npm.cmd run lint
npm.cmd run build
```

## 6. Creare e collegare Cloudflare

1. Vai su [dash.cloudflare.com](https://dash.cloudflare.com) e crea un account.
2. Conferma l'email e attiva la verifica in due fattori.
3. Nel dashboard apri **Workers & Pages**.
4. Per il primo deploy puoi usare il terminale con Wrangler, come descritto nel prossimo capitolo.
5. Se il dominio è stato comprato da un registrar esterno, aggiungilo anche in Cloudflare tramite **Websites > Add a site**.
6. Inserisci il dominio principale, per esempio `lucacookscode.com`.
7. Scegli il piano Free se è sufficiente per il tuo traffico.
8. Cloudflare mostrerà due nameserver, per esempio `alice.ns.cloudflare.com` e `bob.ns.cloudflare.com`.
9. Nel pannello del registrar sostituisci i nameserver esistenti con quelli assegnati da Cloudflare.
10. Attendi la propagazione DNS. Può essere rapida, ma in alcuni casi richiede diverse ore.

Se hai comprato il dominio direttamente da Cloudflare Registrar, questo passaggio dei nameserver è normalmente già gestito.

Non cancellare record DNS esistenti alla cieca: se il dominio ha già email, verifica prima i record MX, SPF, DKIM e DMARC. Cambiare i nameserver senza ricreare quei record può interrompere la posta.

## 7. Fare il primo deploy

Dal progetto, autentica Wrangler:

```powershell
npx wrangler login
```

Si aprirà una pagina del browser. Accedi a Cloudflare e autorizza Wrangler.

Poi esegui:

```powershell
npm run content:check
npm run build
npx wrangler deploy
```

Su Windows, se necessario:

```powershell
npm.cmd run content:check
npm.cmd run build
npx.cmd wrangler deploy
```

Al termine Wrangler mostrerà l'indirizzo del Worker, normalmente simile a:

```text
https://luca-codes-portfolio.<subdomain>.workers.dev
```

Apri quell'indirizzo e verifica il sito prima di collegare il dominio definitivo.

## 8. Collegare il dominio personalizzato al Worker

Il modo più semplice è dal dashboard Cloudflare:

1. Apri **Workers & Pages**.
2. Seleziona `luca-codes-portfolio`.
3. Apri **Settings** oppure **Domains & Routes**.
4. Scegli **Add Custom Domain**.
5. Inserisci il dominio, per esempio `lucacookscode.com`.
6. Conferma la configurazione DNS proposta da Cloudflare.
7. Ripeti l'operazione per `www.lucacookscode.com` se vuoi supportare anche l'indirizzo con `www`.
8. Scegli un indirizzo canonico e reindirizza l'altro verso quello principale, così motori di ricerca e visitatori vedono un solo URL.

Con un dominio personalizzato gestito da Cloudflare, il certificato HTTPS viene normalmente emesso automaticamente. Attendi che lo stato del dominio risulti attivo prima di testare il traffico definitivo.

Controlla entrambi gli indirizzi:

```text
https://lucacookscode.com
https://www.lucacookscode.com
```

Verifica anche che HTTP venga reindirizzato a HTTPS e che il certificato sia valido nel browser.

## 9. Aggiornare il sito

Per ogni modifica al codice o ai file Markdown:

```powershell
npm run content:check
npm run lint
npm run build
npx wrangler deploy
```

L'ordine è importante: il deploy deve usare una build aggiornata.

Per pubblicare un nuovo articolo:

1. crea un file in `content/posts/` con prefisso `YYYY-MM-DD-`;
2. inserisci il frontmatter richiesto;
3. scrivi il contenuto Markdown;
4. esegui i controlli;
5. fai build e deploy.

Per pubblicare un progetto:

1. crea un file in `content/projects/`;
2. inserisci `title`, `description`, `category`, `tags` e `href`;
3. esegui i controlli;
4. fai build e deploy.

## 10. Usare GitHub per versionare il sito

Crea un repository GitHub e pubblica il codice:

```powershell
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/PulgaLuca/NOME-REPOSITORY.git
git push -u origin main
```

Non pubblicare mai:

- password;
- token Cloudflare;
- file `.env` con segreti;
- chiavi private;
- credenziali del registrar.

Per questo sito non servono segreti nel repository pubblico. Wrangler usa il login locale del tuo account.

## 11. Deploy automatico con GitHub Actions

Il deploy manuale è sufficiente per iniziare. In seguito puoi automatizzare il processo a ogni push su `main`:

1. crea un API Token Cloudflare con permessi limitati al deploy del Worker;
2. aggiungi in GitHub le variabili `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` nelle repository secrets;
3. crea un workflow che installi Node, esegua `npm ci`, `npm run content:check`, `npm run build` e `npx wrangler deploy`;
4. limita il workflow al branch `main` e proteggi il token.

Per il primo deploy consiglio il metodo manuale, perché rende più semplice capire se dominio, DNS, build e Worker sono configurati correttamente.

## 12. Email e modulo di contatto

Il modulo attuale apre il client email del visitatore tramite `mailto:`. Non riceve dati dal sito e non richiede un database o un servizio backend.

Per ricevere email sul dominio, configura una casella presso il registrar o un provider email separato. Se usi email sul dominio e trasferisci il DNS a Cloudflare, ricrea e verifica i record MX e quelli di autenticazione email indicati dal provider.

## 13. SEO e controlli finali

Dopo il deploy:

- verifica titolo e descrizione delle pagine;
- controlla `/robots.txt` e `/sitemap.xml`;
- registra il dominio in Google Search Console e invia la sitemap;
- condividi un link sui social e controlla l'anteprima;
- verifica che i link GitHub non puntino più a placeholder;
- prova il sito da una rete mobile e da un dispositivo diverso;
- controlla il rinnovo del dominio e aggiorna i dati di pagamento.

## 14. Problemi comuni

### `npm.ps1 cannot be loaded`

PowerShell sta bloccando lo script npm. Usa `npm.cmd` e `npx.cmd`, oppure esegui i comandi da Command Prompt.

### Il deploy usa contenuti vecchi

Esegui nuovamente `npm run build` prima di `npx wrangler deploy`. Controlla che i file aggiornati siano dentro `content/posts/` o `content/projects/` e non solo in `content/drafts/`.

### Il dominio non si apre

Controlla che:

- i nameserver del registrar siano quelli assegnati da Cloudflare;
- il dominio sia attivo in Cloudflare;
- il custom domain sia collegato al Worker corretto;
- non esista un record DNS in conflitto;
- la propagazione DNS sia terminata.

### Il sito funziona su `workers.dev` ma non sul dominio

Il Worker è probabilmente corretto; il problema è nel custom domain o nel DNS. Verifica il dominio dalla pagina **Domains & Routes** del Worker e attendi l'emissione del certificato HTTPS.

### La posta ha smesso di funzionare

Controlla i record MX, SPF, DKIM e DMARC. Il trasferimento dei nameserver non trasferisce automaticamente tutti i record DNS del vecchio provider.

### La foto non appare

Il file deve essere esattamente `public/profile.jpg` e `data/site.ts` deve contenere:

```ts
profileImage: "/profile.jpg"
```

Ricorda che il nome del file può essere sensibile alle maiuscole e minuscole dopo il deploy.

## Checklist finale

- [ ] Dominio acquistato a tuo nome
- [ ] Rinnovo automatico e 2FA attivati
- [ ] Account Cloudflare creato
- [ ] Nameserver configurati
- [ ] DNS email verificato, se usi email sul dominio
- [ ] `npm run content:check` superato
- [ ] `npm run lint` superato
- [ ] `npm run build` superato
- [ ] `npx wrangler deploy` completato
- [ ] Custom domain aggiunto al Worker
- [ ] HTTPS attivo
- [ ] `/`, `/blog` e `/projects` verificati
- [ ] Dominio con e senza `www` controllati
- [ ] Sitemap inviata a Google Search Console
