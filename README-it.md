# pi-chatgpt-limit

[README.md](./README.md) · [CONTRIBUTING-it.md](./CONTRIBUTING-it.md) · [RELEASE-it.md](./RELEASE-it.md) · [AGENTS-it.md](./AGENTS-it.md)

Controlla i limiti di ChatGPT Codex mentre lavori in [Pi](https://pi.dev). `5h 25% / W 42%` indica che hai consumato il 25% della quota di cinque ore e il 42% di quella settimanale. L’estensione stima anche quanto dovresti attendere per tornare in pari se sospendessi il consumo.

## Per iniziare

Installa questo [fork](https://github.com/erathaowl/pi-chatgpt-limit) dal terminale. Prima controlla il [codice](https://github.com/erathaowl/pi-chatgpt-limit/tree/main/src), perché Pi esegue le estensioni con i tuoi permessi locali.

```sh
pi install git:github.com/erathaowl/pi-chatgpt-limit
```

1. Apri Pi oppure esegui `/reload` nella sessione attiva.
2. Accedi a ChatGPT Codex con `/login` e seleziona un modello di `openai-codex`. Puoi usare anche provider numerati come `openai-codex-2`.
3. Accanto al modello, sulla seconda riga, vedrai un valore come `W 42%` dopo il primo aggiornamento. Esegui `/chatgpt-limit-usage` per aggiornare i dati.

Per aggiornare questa installazione esegui `pi update git:github.com/erathaowl/pi-chatgpt-limit`. Per rimuoverla usa `pi remove git:github.com/erathaowl/pi-chatgpt-limit`. Poi ricarica la sessione. Per limitare l’installazione al progetto aggiungi `-l` sia a `pi install` sia a `pi remove`.

Esempio con percorso e branch sulla prima riga, statistiche e quota sulla seconda.

```txt
~/project (main)
↑32k ↓3k 4.2%/272k                    gpt-5.5 • W 42%
```

## Comandi

| Comando                 | Funzione                                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/chatgpt-limit`        | Apre il menu delle quote. **Show current usage details** aggiorna i dati e apre un elenco con il valore sintetico di pace.                              |
| `/chatgpt-limit-usage`  | Stampa i dati aggiornati e restituisce il controllo al prompt. Mostra la quota settimanale prevista e, se l’hai superata, il tempo per tornare in pari. |
| `/chatgpt-limit-footer` | Seleziona i campi del piè di pagina e i provider a cui applicare il layout.                                                                             |

Entrambe le viste riportano provider, piano, eventuale email, percentuali consumate e residue, tempo ai reset, ora dell’aggiornamento, impostazioni delle quote ed endpoint. Oscura i dati dell’account prima di condividere schermate.

## Consumi dalla shell

Dopo aver effettuato l’accesso a `openai-codex` con `/login` in Pi, esegui il comando senza altri argomenti:

```bash
pi --chatgpt-limit-usage
```

Il comando stampa il resoconto di `/chatgpt-limit-usage` e termina senza aprire la TUI, salvare una conversazione o interrogare un LLM. Usa le credenziali `openai-codex` salvate in Pi e le impostazioni globali del piè di pagina. Nel terminale usa colori ANSI anziché un tema personalizzato di Pi. Con pipe o reindirizzamento su file produce testo semplice. In caso di successo restituisce `0`; in caso di errore scrive su stderr e restituisce `1`.

Alias facoltativo per la shell:

```bash
alias pi-usage='pi --chatgpt-limit-usage'
```

## Ritmo di consumo settimanale

La quota prevista corrisponde alla percentuale di tempo trascorso nella finestra settimanale. L’estensione ricava l’inizio della finestra dalla data del reset e dalla durata. Sottraendo la quota prevista dal consumo effettivo ottieni lo scarto in punti percentuali. A metà settimana la quota prevista è il 50%.

| `/chatgpt-limit-usage`                       | Significato                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `pace: 20% (30% of reserve to 50%)`          | Verde scuro. Hai consumato il 20% e hai 30 punti di margine rispetto al valore previsto.               |
| `pace: 60% (10% of debit from 50%: 16h 48m)` | Rosso scuro. Hai superato di 10 punti la quota prevista. A consumo fermo tornerai in pari tra 16h 48m. |
| `pace: 0% (on pace)`                         | Lo scarto assoluto è inferiore a 0,1 punti. Qui lo 0% indica lo scarto.                                |

Il calcolo moltiplica lo scarto senza arrotondamenti per la durata della finestra e divide per 100. Ad esempio il 10% di 168 ore equivale a 16h 48m. Sotto le 24 ore la visualizzazione tronca i secondi, da 24 ore in poi tronca anche i minuti. Omette le unità a zero (`20m`, `21h`, `1g`). Con 31 punti di debito vedrai `2g 4h`. L’orario del reset resta invariato.

Il comando diretto mostra al massimo un decimale. Il menu e il piè di pagina arrotondano lo scarto a punti interi. `reserve` indica un margine, `deficit` un eccesso. Le modalità con segno usano `-` per il margine, `+` per il debito e `=0%` per la parità esatta. Uno scarto ridotto può apparire come zero.

## Impostazioni delle quote

In `/chatgpt-limit` usa ↑ e ↓ per vedere l’anteprima, Invio per salvare, Esc o Ctrl+C per annullare.

| Menu                          | Chiave JSON      | Opzioni                                                                                                                      |
| ----------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Configure footer limit        | `quotaWindow`    | `weekly` (predefinita), `fiveHour`, `both`, `hidden` (nasconde solo le quote)                                                |
| Configure footer position     | `footerPosition` | `first` accanto al percorso, `second` accanto al modello (predefinita), `third` su una riga dedicata. Allineamento a destra. |
| Configure footer display mode | `displayMode`    | Scegli uno dei formati seguenti.                                                                                             |

**Reset footer settings to defaults** ripristina queste tre chiavi dopo la conferma. Conserva i campi standard e i colori di pace.

| `displayMode`      | Esempio            | Significato                       |
| ------------------ | ------------------ | --------------------------------- |
| `used`             | `W 42%`            | Consumo (predefinito)             |
| `compact`          | `W 42% · ~2d`      | Consumo e tempo al reset          |
| `remaining`        | `W 58% left`       | Quota residua                     |
| `remainingCompact` | `W 58% left · ~2d` | Residuo e tempo al reset          |
| `pace`             | `WP 13% (reserve)` | Scarto settimanale e stato        |
| `paceCompact`      | `WP -13%`          | Scarto con segno                  |
| `paceResetCompact` | `WP -13% · ~2d`    | Scarto con segno e tempo al reset |

Pace riguarda solo la settimana. Con `both` vedrai `5h 25% / WP -13%`, con `fiveHour` vedrai `5h 25%`. Il tempo al reset usa una sola unità (`~2d`, `~3h`, `~15m`). Il colore dipende sempre dal consumo della singola finestra. Sotto l’80% il piè di pagina usa un tono attenuato e il comando diretto usa il bianco. Dall’80% il tema usa `warning` e dal 90% usa `error`. La riga pace del comando diretto ha colori indipendenti.

## Piè di pagina standard

Apri `/chatgpt-limit-footer`. **Footer mode** alterna `default` (campi predefiniti) e `custom` (preferenze salvate). **Standard footer fields** apre l’elenco. Spostati con ↑/↓ e premi Spazio per attivare o disattivare più campi con anteprima immediata. Invio salva le modifiche, Esc o Ctrl+C le scarta. Se parti da Default e salvi una variazione passi a Custom. Se annulli tutte le variazioni prima di salvare resti in Default. Un layout già in Custom resta in Custom.

**Other providers → Enabled** imposta `standardFooter.showForOtherProviders` a `true`. Gli altri provider adottano subito i campi configurati, sempre senza le quote ChatGPT. **Disabled** (predefinito) ripristina per loro il piè di pagina nativo di Pi. **Reset to Pi defaults** ripristina i campi standard e la modalità predefinita, disattiva questa opzione e conserva le impostazioni delle quote.

### Elenco dei campi

Tutti i campi di `standardFooter` elencati qui valgono `true` per impostazione predefinita, tranne `totalTokens`. I campi omessi ereditano questi valori. Le statistiche si basano sui messaggi dell’assistente nella sessione. I contatori di token a zero restano nascosti.

| Chiave               | Visualizzazione                                                                               |
| -------------------- | --------------------------------------------------------------------------------------------- |
| `workingDirectory`   | Percorso del progetto con `~` per la home                                                     |
| `gitBranch`          | Branch Git attuale se disponibile                                                             |
| `sessionName`        | Nome della sessione se impostato                                                              |
| `inputTokens`        | `↑` token in ingresso                                                                         |
| `outputTokens`       | `↓` token in uscita                                                                           |
| `totalTokens`        | `T` somma di ingresso e uscita, cache esclusa                                                 |
| `cacheReadTokens`    | `R` token letti dalla cache                                                                   |
| `cacheWriteTokens`   | `W` token scritti in cache, ad esempio `W3k`. La quota settimanale contiene uno spazio e `%`. |
| `cost`               | Costo della sessione in dollari, visibile se diverso da zero o con OAuth                      |
| `subscriptionMarker` | `(sub)` con OAuth                                                                             |
| `contextUsage`       | Contesto usato e capacità, ad esempio `4.2%/272k`. Avviso oltre il 70%, errore oltre il 90%.  |
| `provider`           | Nome del provider se ne è disponibile più di uno e c’è spazio                                 |
| `model`              | Identificatore del modello attivo                                                             |
| `thinkingLevel`      | Livello di ragionamento o `thinking off` per i modelli che lo supportano                      |

## File di configurazione

Le sessioni condividono `~/.pi/agent/chatgpt-limit.json`. Se hai impostato `PI_CODING_AGENT_DIR` il file si trova in quella directory. Pi lo legge all’avvio della sessione. Dopo una modifica manuale esegui `/reload`. Il menu salva il file completo con valori normalizzati. Le opzioni non valide tornano ai valori predefiniti. Se il file manca o risulta illeggibile, l’estensione cerca l’ultima voce storica `chatgpt-limit-config` nel ramo della sessione. In sua assenza usa i valori predefiniti.

L’esempio mantiene solo il totale dei token e il contesto tra i campi standard. Le altre impostazioni conservano i valori predefiniti. Per modifiche mirate cambia le singole chiavi nel file esistente.

```json
{
  "quotaWindow": "weekly",
  "displayMode": "used",
  "footerPosition": "second",
  "usageDetailsPaceStyle": "dimmed",
  "usageDetailsPaceReserveColor": "#65b386",
  "usageDetailsPaceDebitColor": "#f14c4c",
  "standardFooter": {
    "mode": "custom",
    "showForOtherProviders": false,
    "workingDirectory": false,
    "gitBranch": false,
    "sessionName": false,
    "inputTokens": false,
    "outputTokens": false,
    "totalTokens": true,
    "cacheReadTokens": false,
    "cacheWriteTokens": false,
    "cost": false,
    "subscriptionMarker": false,
    "contextUsage": true,
    "provider": false,
    "model": false,
    "thinkingLevel": false
  }
}
```

Modifica `usageDetailsPaceStyle` nel file scegliendo `dimmed` o `white` per i casi di parità o di dati mancanti. `usageDetailsPaceReserveColor` e `usageDetailsPaceDebitColor` accettano valori `#RRGGBB` o colori ANSI attenuati: `black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan` o `white`. L’output RPC usa testo semplice.

## Aggiornamento e risoluzione dei problemi

- L’estensione aggiorna i dati all’avvio della sessione, quando selezioni un modello, al termine dell’esecuzione dell’agente e quando chiedi i dettagli. Non esegue controlli periodici. Anche con `hidden` o `PI_OFFLINE` può inviare richieste.
- Se la quota scompare, controlla il provider e `quotaWindow`. Esegui `/chatgpt-limit-usage`. Se l’aggiornamento fallisce, verifica l’accesso con `/login` e la connessione. In caso di errore l’estensione cancella i dati di consumo in memoria. Il timeout è di 15 secondi.
- `?%` o `unknown` indicano dati mancanti. `not started` indica una finestra futura, `starting` il primo 0,1% della finestra. Se persistono, verifica l’orologio di sistema.

Il [client](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/src/usage.js) invia il token Bearer di Pi e l’eventuale ID dell’account a `GET https://chatgpt.com/backend-api/wham/usage`. `CHATGPT_BASE_URL` sostituisce la base dell’URL prima di `/wham/usage`. Usa solo un endpoint fidato.

## Progetto

[Documentazione su GitHub](https://github.com/erathaowl/pi-chatgpt-limit#readme) · [Pull requests](https://github.com/erathaowl/pi-chatgpt-limit/pulls) · [Actions](https://github.com/erathaowl/pi-chatgpt-limit/actions) · [Releases](https://github.com/erathaowl/pi-chatgpt-limit/releases) · [MIT](https://github.com/erathaowl/pi-chatgpt-limit/blob/main/LICENSE)

Questo fork non ufficiale di [patlux/pi-chatgpt-limit](https://github.com/patlux/pi-chatgpt-limit) usa il nome di pacchetto `@erathaowl/pi-chatgpt-limit`. Gli autori originali mantengono il copyright.
