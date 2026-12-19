# Istruzioni per gli agenti di pi-chatgpt-limit

[AGENTS.md](./AGENTS.md) · [README-it.md](./README-it.md) · [CONTRIBUTING-it.md](./CONTRIBUTING-it.md) · [RELEASE-it.md](./RELEASE-it.md)

Lavora in [erathaowl/pi-chatgpt-limit](https://github.com/erathaowl/pi-chatgpt-limit). Prima di modificare codice, test, documentazione o messaggi di commit leggi la guida per i contributori. Segui la guida al rilascio per versioni, npm, release GitHub e annunci. Limita le modifiche alla richiesta. Esegui commit, tag, push o pubblicazioni solo su richiesta esplicita nella conversazione corrente.

## Struttura del codice

| File                                                  | Funzione                                                                                           |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `index.js`, `src/extension.js`                        | Punto di ingresso, ciclo di vita della sessione, aggiornamenti in coda e registrazione dei comandi |
| `src/auth.js`, `src/usage.js`                         | Riconoscimento del provider, metadati del token, endpoint e righe di dettaglio                     |
| `src/command.js`                                      | `/chatgpt-limit`, `/chatgpt-limit-usage`, `/chatgpt-limit-footer`, anteprime e tempo di recupero   |
| `src/config.js`, `src/constants.js`, `src/records.js` | Valori predefiniti, convalida, impostazioni globali e compatibilità con le sessioni precedenti     |
| `src/footer.js`, `src/format.js`                      | Layout, cambio del provider, soglie, ritmo di consumo e formato dei reset                          |

## Verifica

Esegui i controlli pertinenti prima di dichiarare concluso il lavoro. Quando serve usa `npm run format` per applicare la formattazione. Se cambia il comportamento estendi `test/e2e/chatgpt-weekly-limit.test.js`. Usa credenziali fittizie e directory Pi isolate. Mantieni allineati i due README e le guide interessate. Nelle traduzioni conserva gli identificatori e le diciture effettive dell’interfaccia.

```sh
npm run format:check
npm run typecheck
npm test
npm pack --dry-run
git diff --check
```

La [CI](https://github.com/erathaowl/pi-chatgpt-limit/actions/workflows/ci.yml) verifica i push a `main` e le pull request. Il pacchetto deve contenere `package.json`, `index.js`, `src/`, `README.md` e `LICENSE`. Escludi da Git schermate e contenuti multimediali generati. Carica gli allegati approvati su [GitHub Releases](https://github.com/erathaowl/pi-chatgpt-limit/releases) e usa gli URL degli allegati pubblicati.

Il [workflow di pubblicazione](https://github.com/erathaowl/pi-chatgpt-limit/actions/workflows/publish.yml) pubblica `@erathaowl/pi-chatgpt-limit` al rilascio su GitHub o su avvio manuale. Dopo il rilascio verifica l’esecuzione, la versione esatta su npm e il tag di distribuzione. Usa le note di rilascio di questo fork per gli annunci autorizzati.
