# Guida al rilascio

[RELEASE.md](./RELEASE.md) · [README-it.md](./README-it.md) · [CONTRIBUTING-it.md](./CONTRIBUTING-it.md) · [AGENTS-it.md](./AGENTS-it.md)

Il [manifest del pacchetto](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/package.json) specifica `@erathaowl/pi-chatgpt-limit`. Il [workflow di pubblicazione](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/.github/workflows/publish.yml) parte quando pubblichi una release GitHub o lo avvii manualmente. Un push o un tag da solo non pubblica su npm. Prima di procedere controlla che Actions sia attivo e che npm autorizzi questo repository e workflow.

**Anche pubblicare una prerelease avvia la pubblicazione su npm.** Il workflow esegue `npm publish --access public --provenance` con Node.js 24 e `id-token: write`. Non imposta un tag dedicato alle prerelease. Mantieni la release in bozza finché il tag di distribuzione e il workflow sono pronti. Anche l’avvio manuale pubblica la versione del riferimento scelto.

## Preparazione e controlli

Parti dalla revisione verificata su `main`. Controlla i [tag esistenti](https://github.com/erathaowl/pi-chatgpt-limit/tags), verifica la versione del pacchetto e scegli l’incremento SemVer. Esegui il comando di versione seguente solo se devi ancora impostare quella del rilascio. Sostituisci `patch` con `minor` o `major` quando opportuno.

```sh
git status --short
npm pkg get name version
npm version patch --no-git-tag-version
```

Controlla `package.json` e `package-lock.json` e aggiorna le guide interessate in entrambe le lingue. Prepara [l’ambiente di sviluppo](./CONTRIBUTING-it.md) prima di eseguire i controlli.

```sh
npm run format:check
npm run typecheck
npm test
npm pack --dry-run
git diff --check
```

Controlla che l’elenco dell’archivio includa `package.json`, `index.js`, `src/`, `README.md` e `LICENSE`. La guida italiana e i documenti per i manutentori sono accessibili su GitHub dai link del README. Escludi file indesiderati e credenziali.

## Commit e tag

Con l’autorizzazione esplicita del manutentore prepara solo le modifiche verificate. Se la versione è già nel commit, salta il primo blocco. Verifica il commit di destinazione e il remoto prima di creare il tag.

```sh
git add package.json package-lock.json
git diff --cached --check
git diff --cached
version=$(node -p "require('./package.json').version")
git commit -m "Release v$version"
```

```sh
version=$(node -p "require('./package.json').version")
git remote get-url origin
git log -1 --oneline
git push origin main
git tag -a "v$version" -m "Release v$version"
git push origin "v$version"
```

## Pubblicazione e verifica

Verifica la [CI](https://github.com/erathaowl/pi-chatgpt-limit/actions/workflows/ci.yml) per il commit del tag. Crea una [release](https://github.com/erathaowl/pi-chatgpt-limit/releases/new) a partire da quel tag. Descrivi le modifiche, le eventuali migrazioni e le istruzioni di installazione. Allega le schermate alla release. Una volta autorizzato pubblica e controlla [Publish package](https://github.com/erathaowl/pi-chatgpt-limit/actions/workflows/publish.yml).

```sh
gh run list --repo erathaowl/pi-chatgpt-limit --workflow publish.yml --limit 5
npm view "@erathaowl/pi-chatgpt-limit@$version" version
npm view @erathaowl/pi-chatgpt-limit dist-tags --json
```

Individua l’esecuzione del commit di rilascio e verificane l’esito. Controlla la versione esatta e il tag di distribuzione prima dell’annuncio. Se la pubblicazione fallisce, verifica i log e il registro prima di riprovare.

## Annunci

Usa l’URL pubblicato in [Releases](https://github.com/erathaowl/pi-chatgpt-limit/releases). Indica la versione, le novità per gli utenti e il comando appropriato. Dopo aver verificato la pubblicazione su npm, installa con `pi install npm:@erathaowl/pi-chatgpt-limit` oppure aggiorna con `pi update npm:@erathaowl/pi-chatgpt-limit`. Per le installazioni da Git usa `pi update git:github.com/erathaowl/pi-chatgpt-limit`. Poi esegui `/reload`. Verifica i link agli allegati in entrambe le guide e su npm. Per gli annunci esterni usa solo i canali autorizzati esplicitamente per questo fork.
