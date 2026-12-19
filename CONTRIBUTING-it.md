# Contribuire a pi-chatgpt-limit

[CONTRIBUTING.md](./CONTRIBUTING.md) · [README-it.md](./README-it.md) · [RELEASE-it.md](./RELEASE-it.md) · [AGENTS-it.md](./AGENTS-it.md)

Proponi modifiche a `main` tramite [pull request](https://github.com/erathaowl/pi-chatgpt-limit/pulls). Indica le versioni di Pi e Node, il provider, il terminale, i passaggi per riprodurre il problema e il risultato atteso. Oscura email, identificativi degli account, token e percorsi locali.

## Ambiente di sviluppo

Il [workflow CI](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/.github/workflows/ci.yml) parte sui push a `main` e sulle pull request. Per replicarlo su Ubuntu usa Node.js 24 e gli strumenti seguenti. Se il sistema dispone già di `fd` salta il collegamento simbolico.

```sh
git clone https://github.com/erathaowl/pi-chatgpt-limit.git
cd pi-chatgpt-limit
sudo apt-get update
sudo apt-get install -y expect fd-find ripgrep
command -v fd >/dev/null || sudo ln -s /usr/bin/fdfind /usr/local/bin/fd
npm install -g @earendil-works/pi-coding-agent@0.75.5
npm ci
```

## Controlli prima della revisione

```sh
npm run format:check
npm run typecheck
npm test
npm pack --dry-run
git diff --check
```

`npm run format` riscrive i file con Prettier. Controlla poi le differenze. `npm run typecheck` usa TypeScript per verificare JavaScript e le dichiarazioni di Pi. `npm test` include sessioni reali di Pi pilotate da Expect con un server locale e credenziali fittizie. Per eseguire solo il caso di pace dalla radice del repository usa questo comando.

```sh
node --test --test-name-pattern="usage pace" test/e2e/*.test.js
```

## Verifica manuale

Usa directory temporanee per l’agente e le sessioni. Il blocco seguente isola le modifiche alla configurazione. Per controllare le quote reali accedi dalla sessione di prova. Questa operazione può contattare ChatGPT. Per dati simulati locali usa i test automatici.

```sh
(
  sandbox=$(mktemp -d) || exit 1
  trap 'rm -rf "$sandbox"' EXIT
  export PI_CODING_AGENT_DIR="$sandbox/agent"
  export PI_CODING_AGENT_SESSION_DIR="$sandbox/sessions"
  pi --no-extensions --no-skills --no-prompt-templates --no-themes \
    --no-context-files --extension ./index.js \
    --provider openai-codex --model gpt-5.5
)
```

Controlla entrambe le viste dei dettagli. Annulla una modifica in anteprima, salvane un’altra, ricarica e cambia provider. Verifica terminali stretti, finestre mancanti e valori di soglia. Per pace copri entrambi i segni, la parità, il passaggio a 24 ore e le unità a zero.

## Pull request e commit

Limita le modifiche allo scopo della richiesta. Estendi i [test](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/test/e2e/chatgpt-weekly-limit.test.js) quando cambia il comportamento. Aggiorna insieme le guide inglesi e italiane, inclusi esempi, schermate e link pertinenti. Verifica il contenuto del pacchetto nella [guida al rilascio](./RELEASE-it.md) e aggiornala quando cambiano il pacchetto o la pubblicazione. Escludi da Git segreti, file di autenticazione, file `.env` e contenuti multimediali generati.

Usa `<type>(<scope>): <subject>`. Scrivi una frase breve in inglese all’imperativo, con iniziale minuscola e senza punto finale. I tipi comuni sono `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` e `revert`. Per i rilasci puoi usare `Release vX.Y.Z`.

```txt
feat(footer): add pace display mode
fix(config): persist selected display mode
test(e2e): cover hidden footer setting
docs(release): document npm verification
```
