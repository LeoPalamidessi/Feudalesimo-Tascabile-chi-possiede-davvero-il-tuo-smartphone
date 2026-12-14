# Feudalesimo Tascabile: chi possiede davvero il tuo smartphone?

## L'illusione del possesso: lo compri, ma non ti appartiene mai

**Autore:** Leonardo Palamidessi (`leonardo.palamidessi@proton.me`)  
**Data:** Dicembre 2026 | **Versione:** 2.0 (edizione rivista della v1.0, Ottobre 2026)  
**Licenza:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it)  
**DOI (sempre ultima versione):** [10.5281/zenodo.23457810](https://doi.org/10.5281/zenodo.23457810)

## Sintesi

Nel sistema feudale il contadino pagava gli attrezzi per lavorare la terra, ma il campo restava del signore, che fissava le regole d'accesso, riscuoteva i pedaggi e poteva revocare i diritti d'uso in qualsiasi momento.

Con lo smartphone succede la stessa cosa. Compri il dispositivo per centinaia o migliaia di euro convinto di acquistare un computer tascabile, ma diventi proprietario soltanto del vetro, del metallo e del silicio. Il controllo sulla macchina resta al produttore e a chi gestisce l'ecosistema software. Attraverso licenze vincolanti, bootloader blindati, fusibili fisici nel processore (*eFuse*), verifiche a distanza (*Remote Attestation*), blocchi all'installazione libera delle app (*sideloading*) e ricambi serializzati (*parts pairing*), le aziende tecnologiche trattano chi ha pagato il telefono come un ospite in affitto. In nome della sicurezza, obbligano gli utenti a tenere sistemi operativi proprietari spesso appesantiti da app preinstallate non richieste (*bloatware*), telemetria invasiva e codice chiuso. Intanto molte ROM commerciali risultano meno sicure e meno longeve di sistemi operativi open source indipendenti, progettati con codice verificabile e difese avanzate ma bloccati dall'industria.

Il problema tocca ormai i diritti quotidiani di ogni cittadino. Stato e banche rendono lo smartphone indispensabile per aprire la sanità pubblica, gestire i risparmi, studiare, lavorare e usare i documenti d'identità digitali (SPID, CIE, IT Wallet). Invece di costruire queste piattaforme su standard pubblici aperti, le amministrazioni e gli istituti di credito hanno delegato i controlli di sicurezza alle infrastrutture private di Google e Apple. Chi esercita la proprietà sul proprio telefono sbloccandolo o installando un sistema operativo libero viene tagliato fuori da servizi civili ed economici essenziali. Per uscire da questo modello servono tre interventi precisi: diritto allo sblocco locale del bootloader con chiavi personali (*User Key Enrollment*), neutralità tecnologica della Pubblica Amministrazione basata su protocolli aperti, e applicazione rigorosa delle norme contro blocchi alle riparazioni e obsolescenza programmata.

## Indice dei contenuti

- [Sintesi](#sintesi)
- [Capitolo 1: Cosa compriamo davvero?](#capitolo-1-cosa-compriamo-davvero)
  - [1.1 Uno scontrino, due regimi diversi](#11-uno-scontrino-due-regimi-diversi)
  - [1.2 Il ricatto della prima accensione](#12-il-ricatto-della-prima-accensione)
  - [1.3 Dal PC aperto al silicio blindato](#13-dal-pc-aperto-al-silicio-blindato)
- [Capitolo 2: Architettura chiusa (bootloader, DRM e attestazione remota)](#capitolo-2-architettura-chiusa-bootloader-drm-e-attestazione-remota)
  - [2.1 La catena di avvio e il bootloader blindato](#21-la-catena-di-avvio-e-il-bootloader-blindato)
  - [2.2 Un processore diviso in due: TrustZone, TEE ed eFuse](#22-un-processore-diviso-in-due-trustzone-tee-ed-efuse)
  - [2.3 L'attestazione remota: quando il telefono fa la spia contro il proprietario](#23-lattestazione-remota-quando-il-telefono-fa-la-spia-contro-il-proprietario)
  - [2.4 Il ribaltamento del modello di sicurezza: l'utente trattato come un hacker](#24-il-ribaltamento-del-modello-di-sicurezza-lutente-trattato-come-un-hacker)
- [Capitolo 3: Cittadinanza digitale e vincoli di piattaforma (CIE, SPID e servizi pubblici)](#capitolo-3-cittadinanza-digitale-e-vincoli-di-piattaforma-cie-spid-e-servizi-pubblici)
  - [3.1 Quando lo Stato delega i controlli alle multinazionali](#31-quando-lo-stato-delega-i-controlli-alle-multinazionali)
  - [3.2 Il contrasto con la Costituzione e con il Codice dell'Amministrazione Digitale](#32-il-contrasto-con-la-costituzione-e-con-il-codice-dellamministrazione-digitale)
  - [3.3 Tagliati fuori dalla vita quotidiana: banche, studio e lavoro](#33-tagliati-fuori-dalla-vita-quotidiana-banche-studio-e-lavoro)
- [Capitolo 4: Mercato bloccato, obsolescenza e riparazioni](#capitolo-4-mercato-bloccato-obsolescenza-e-riparazioni)
  - [4.1 La stretta sul sideloading e l'iniziativa #KeepAndroidOpen](#41-la-stretta-sul-sideloading-e-liniziativa-keepandroidopen)
  - [4.2 L'obsolescenza software programmata e i rifiuti elettronici](#42-lobsolescenza-software-programmata-e-i-rifiuti-elettronici)
  - [4.3 L'accoppiamento crittografico dei componenti (Parts Pairing) e il blocco della riparazione](#43-laccoppiamento-crittografico-dei-componenti-parts-pairing-e-il-blocco-della-riparazione)
- [Capitolo 5: Soluzioni tecniche e proposte normative](#capitolo-5-soluzioni-tecniche-e-proposte-normative)
  - [5.1 Le soluzioni tecniche e normative praticabili](#51-le-soluzioni-tecniche-e-normative-praticabili)
  - [5.2 Risposta alle obiezioni dell'industria](#52-risposta-alle-obiezioni-dellindustria)
  - [5.3 Proposte concrete per le Autorità di regolazione](#53-proposte-concrete-per-le-autorità-di-regolazione)
- [Nota metodologica e sviluppi futuri](#nota-metodologica-e-sviluppi-futuri)
- [Archivio fonti e riferimenti](#archivio-fonti-e-riferimenti)

# Capitolo 1: Cosa compriamo davvero?

Tra un personal computer e uno smartphone, a livello hardware e logico, corre pochissima differenza. Entrambi montano un processore general-purpose, memoria RAM, memoria di archiviazione e un sistema operativo che, su Android, poggia sul kernel Linux. Uno smartphone moderno è un computer tascabile, spesso più potente dei portatili venduti pochi anni fa.

Appena lo accendi, però, scopri che questo controllo sparisce. Hai pagato ogni grammo di vetro e silicio, ma non puoi decidere quale software possa eseguire quel processore. Il mercato mobile ha svuotato dall'interno la proprietà privata: compri la macchina e la usi alle condizioni fissate da altri.

## 1.1 Uno scontrino, due regimi diversi

Quando acquisti uno smartphone, sullo scontrino trovi una sola voce e un unico prezzo, proprio come per un libro, un tavolo o una lavatrice. Sul piano giuridico, appena il telefono si avvia quell'acquisto si spezza in due.

L'hardware fisico ti appartiene al cento per cento ai sensi dell'articolo 832 del Codice Civile: puoi usarlo, smontarlo, rivenderlo o chiuderlo in un cassetto [1]. Il firmware di avvio e il sistema operativo preinstallati restano invece al produttore e al gestore dell'ecosistema, che te li concedono solo in licenza d'uso tramite un contratto standard scritto da loro (*End-User License Agreement*, EULA) [2]. Chi controlla quel software continua così a decidere come puoi usare l'oggetto che hai pagato.

## 1.2 Il ricatto della prima accensione

Hardware e software non possono funzionare separati. Un processore senza il codice che lo avvia è un blocco di metallo inerte, tanto che la normativa europea classifica gli smartphone come «beni con elementi digitali»: senza il software, il dispositivo fisico smette di svolgere la sua funzione [3].

Alla prima accensione questa dipendenza trasforma la configurazione guidata in una scelta obbligata. Davanti alla schermata dei termini di servizio puoi soltanto cliccare su "Accetto", accettando clausole predisposte unilateralmente, raccolta di dati telemetrici e condizioni molto squilibrate rispetto alle tutele del Codice del Consumo contro le clausole vessatorie [4].

Molte licenze scrivono sulla carta che chi rifiuta i termini può restituire il dispositivo. Nei negozi, però, un cliente che ha già aperto la confezione e acceso il telefono ottiene ben raramente il rimborso per disaccordo sull'EULA. Né i produttori vendono telefoni privi di software proprietario o permettono di sostituirlo alla prima accensione: o accetti le regole dell'ecosistema, o il telefono resta fermo alla schermata iniziale.

## 1.3 Dal PC aperto al silicio blindato

Nel mondo dei personal computer questo scontro tra proprietà dell'hardware e controllo del software è stato affrontato sia nei tribunali sia nell'architettura delle macchine. In Italia, la Corte di Cassazione con la sentenza n. 19161/2014 ha riconosciuto a chi compra un PC con Windows preinstallato il diritto di rifiutare la licenza del sistema operativo, tenersi il computer e ottenere il rimborso del costo della licenza non voluta [5].

Traslare meccanicamente quel precedente sul rimborso ad Android regge poco sul piano giuridico. Sui PC, Windows aveva una licenza commerciale a pagamento con un valore economico separabile dal prezzo del computer. Su Android, il nucleo AOSP (*Android Open Source Project*) usa una licenza open source gratuita (Apache 2.0) e il pacchetto proprietario dei *Google Mobile Services* (GMS) non ha un prezzo al dettaglio esposto al cliente. Il vincolo su Android deriva quindi dal blocco tecnico dell'architettura, che impedisce di sostituire il sistema operativo dopo l'acquisto.

Sui computer tradizionali puoi entrare nel firmware UEFI/BIOS, disattivare il *Secure Boot* o caricare le tue chiavi crittografiche personali e installare da zero Linux o qualsiasi altro sistema. Nel mercato mobile, seguendo una strada simile a quella delle console da gioco, i costruttori hanno spostato i divieti dentro i circuiti: programmano i telefoni in fabbrica per rifiutare codice privo della loro firma digitale [6] e aggiungono protezioni hardware irreversibili contro le modifiche non autorizzate [7]. Così il codice civile ti riconosce proprietario del bene, mentre il processore ti tratta da estraneo.

# Capitolo 2: Architettura chiusa (bootloader, DRM e attestazione remota)

Negli ultimi quindici anni i produttori hanno progettato i processori degli smartphone (*System-on-Chip*, SoC) con uno scopo preciso: impedire materialmente a chi tiene in mano il telefono di modificare o sostituire il software di basso livello.

## 2.1 La catena di avvio e il bootloader blindato

Quando premi il tasto di accensione, il sistema operativo parte solo dopo una sequenza di verifiche crittografiche chiamata catena di fiducia (*Chain of Trust*).

Il primo programma eseguito è inciso in fabbrica in una memoria di sola lettura dentro il chip, la *Boot ROM*, che contiene le chiavi pubbliche del costruttore [8]. La Boot ROM controlla la firma digitale del primo stadio del *bootloader*: se combacia con quella ufficiale, l'avvio continua; altrimenti il telefono si blocca o si riavvia all'infinito. Ogni passaggio controlla quello successivo fino al kernel Linux, calcolando l'impronta crittografica (*hash*) delle partizioni di sistema e confrontandola con le firme salvate nella partizione `vbmeta` [9].

Finché il bootloader resta bloccato, non puoi avviare un kernel compilato da te né installare un altro sistema operativo. Il principio tecnico è identico al *Secure Boot* dei PC, ma cambia chi tiene le chiavi: sul computer decide il proprietario nel BIOS; sullo smartphone comanda il fabbricante. Alcuni marchi vietano del tutto lo sblocco. Con l'aggiornamento **One UI 8**, Samsung è andata oltre: ha rimosso la logica di sblocco OEM direttamente dal codice del bootloader, richiudendo i dispositivi già sbloccati e impedendo il ritorno alle versioni precedenti. Altri produttori concedono lo sblocco solo dopo trafile arbitrarie, tra account obbligatori, richieste inviate ai server aziendali, attese di settimane e approvazioni revocabili. Solo pochi produttori lasciano ancora sbloccare il bootloader in locale senza trafile, e ancora più rari sono i telefoni (come i Google Pixel e i modelli Fairphone compatibili) che supportano davvero il caricamento di chiavi personali dell'utente (`avb_custom_key`), consentendo di richiudere il bootloader con un sistema operativo alternativo [10]. Proprio per rompere la dipendenza dai soli Pixel, il 2 marzo 2026 al Mobile World Congress di Barcellona la fondazione **GrapheneOS** ha annunciato una collaborazione pluriennale con **Motorola** per portare il supporto nativo su nuovi dispositivi dal 2027.

Anche quando lo sblocco riesce, l'industria sposta il blocco un gradino più su: il telefono si avvia con il tuo sistema operativo, segna la modifica nei registri interni e ti esclude dai servizi quotidiani.

## 2.2 Un processore diviso in due: TrustZone, TEE ed eFuse

Sui computer desktop tradizionali, avere i permessi di amministratore (*root*) significa controllare ogni file e ogni area di memoria. Sugli smartphone moderni i permessi di *root* non bastano più a governare l'hardware.

I processori ARM usano l'architettura *TrustZone*, che separa fisicamente chip e memoria in due spazi isolati [11]. Nella "superficie" (*Rich Execution Environment*, REE) girano il kernel Linux, Android e le tue app. Nel "sottosuolo" (*Trusted Execution Environment*, TEE) gira invece un mini-sistema operativo autonomo con memoria dedicata e chiavi private che il kernel principale non può leggere né toccare [12]. Quando ottieni il *root* o installi una custom ROM, amministri solo la superficie; i circuiti stessi impediscono al tuo sistema operativo di entrare nel TEE.

A sorvegliare questo confine su molti dispositivi intervengono gli *eFuse*, microscopici fusibili elettronici scrivibili una volta sola (*One-Time Programmable*) dentro il SoC [13]. Il caso più noto è il *Knox Warranty Bit* sui Samsung: appena avvii un kernel o un bootloader non firmato da Samsung, una scarica elettrica brucia quel fusibile portando il registro hardware da `0x0` a `0x1`. Anche ripristinando il software originale e ribloccando il bootloader, il fusibile resta bruciato per sempre e funzioni come Samsung Wallet o l'Area Personale smettono di funzionare. Con l'eliminazione dello sblocco OEM in One UI 8, Samsung ha chiuso anche questa strada fin dall'avvio.

## 2.3 L'attestazione remota: quando il telefono fa la spia contro il proprietario

Anche rinunciando alle app del costruttore, entra in gioco il filtro più esteso del mercato mobile: l'attestazione remota (*Remote Attestation*).

Per impedire che il sistema operativo risponda localmente ai controlli delle app, la verifica avviene dentro il TEE o un chip dedicato (*Secure Element* / *StrongBox*) [14], dove in fabbrica viene salvata una chiave privata inestraibile certificata dal produttore del processore. Ogni volta che un'app bancaria, un portafoglio digitale o un servizio pubblico interroga Google *Play Integrity* o *Key Attestation* [15], il server remoto invia una sfida casuale (*nonce*). Il chip di sicurezza legge lo stato del bootloader e le firme di avvio, firma crittograficamente il resoconto e lo spedisce ai server esterni.

Tu, proprietario del telefono, non puoi leggere né modificare quella chiave privata. Se il sistema installato non rientra tra quelli certificati dall'ecosistema commerciale, partono i blocchi a catena: le app bancarie rifiutano l'accesso, i pagamenti contactless si fermano, i servizi pubblici segnalano un dispositivo "compromesso" e i sistemi DRM come *Widevine* declassano i video dall'alta definizione hardware (L1) alla bassa definizione software (L3) anche sugli abbonamenti che paghi regolarmente [16].

I criteri di conformità e i server di verifica appartengono a Google (tramite CTS e certificazione GMS) [17] o ad Apple. Nessun ente indipendente può certificare come sicuro un sistema operativo alternativo fuori da questo perimetro.

Il caso di **GrapheneOS** mostra questo cortocircuito nei fatti [18]. GrapheneOS è un sistema open source costruito espressamente per la sicurezza: non concede permessi di *root* alle app, permette di ribloccare il bootloader con chiavi verificate tramite `avb_custom_key` e integra protezioni contro gli exploit di memoria molto più dure di quelle commerciali. Eppure Google *Play Integrity* gli nega la certificazione `MEETS_DEVICE_INTEGRITY` perché manca il pacchetto proprietario di Google. Uno smartphone aggiornato e blindato viene così respinto come insicuro, mentre un telefono economico abbandonato dal produttore da anni, pieno di falle note ma con il software di fabbrica, supera ogni controllo.

## 2.4 Il ribaltamento del modello di sicurezza: l'utente trattato come un hacker

La sicurezza informatica è nata per proteggere il proprietario del computer dagli attacchi esterni. Sui PC tradizionali l'amministratore governa la macchina e le difese tengono fuori virus e intrusi.

Con il *Trusted Computing* applicato ai dispositivi di massa, analizzato criticamente già nel 2003 da Ross Anderson [19] e poi da Cory Doctorow [20], i produttori hanno rovesciato questo principio. Il sistema si difende anche da chi ha comprato il dispositivo, trattando il legittimo proprietario come un potenziale aggressore da cui proteggere gli interessi della piattaforma.

Le parole usate dall'industria raccontano bene questo capovolgimento. Se sul tuo portatile prendi i permessi di amministratore, gestisci il tuo computer; se fai la stessa cosa sul telefono, il sistema lo dichiara "manomesso" (*tampered*). Anche "fiducia" (*trust*) ha cambiato padrone: per l'industria un dispositivo "fidato" è un terminale di cui le aziende possono fidarsi perché sanno che disobbedirà a chi lo ha pagato.

# Capitolo 3: Cittadinanza digitale e vincoli di piattaforma (CIE, SPID e servizi pubblici)

Finché un blocco software ti impedisce di guardare un film in HD su una piattaforma privata, la questione resta un litigio commerciale tra cliente e fornitore. Il problema cambia scala quando tocca i diritti di cittadinanza e l'accesso ai servizi pubblici.

La Pubblica Amministrazione ha spostato online quasi tutti gli sportelli: Fascicolo Sanitario Elettronico, INPS, fisco e documenti digitali passano oggi dallo smartphone. Invece di appoggiare questi servizi su standard pubblici aperti, diverse amministrazioni hanno inserito nelle proprie app i controlli privati di Google e Apple. In pratica, un cittadino italiano deve ottenere il nulla osta tecnico di due aziende private americane per dialogare con il proprio Stato.

## 3.1 Quando lo Stato delega i controlli alle multinazionali

In Italia l'accesso ai servizi pubblici digitali passa da SPID e Carta d'Identità Elettronica (CIE), che per i livelli di sicurezza più alti richiedono applicazioni mobili come CieID o le app dei gestori accreditati [21]. A queste si è aggiunta l'App IO con l'**IT Wallet**, che ospita documenti legali come la patente di guida e la tessera sanitaria.

Per proteggere identità e autenticazione esistono già standard internazionali aperti e verificabili come **FIDO2** e **WebAuthn**, usabili insieme al chip NFC della CIE o a chiavette fisiche indipendenti. Nello sviluppo dell'IT Wallet dentro App IO su Android, invece, PagoPA ha integrato le *Google Play Integrity API* e i controlli proprietari di attestazione, come confermato nella discussione pubblica sul repository GitHub `pagopa/io-app` (issue `#6327`) [22]. In seguito a richieste formali di accesso civico generalizzato (FOIA, D.Lgs. 33/2013) presentate da cittadini e attivisti per conoscere le valutazioni comparative dietro questa scelta, PagoPA ha difeso l'adozione di Play Integrity e DeviceCheck, opponendo dinieghi parziali o totali per ragioni di sicurezza e interessi commerciali ed escludendo l'uso della sola *Hardware Attestation* nativa proposta dagli sviluppatori di GrapheneOS. La stessa impostazione ricorre nei lavori sul portafoglio digitale europeo (*European Digital Identity Wallet*, EUDI Wallet, issue `#287`), la cui disponibilità negli Stati membri scade il **24 dicembre 2026** ai sensi del Regolamento **eIDAS 2.0 (UE 2024/1183)**, con obbligo di accettazione per banche, trasporti e grandi servizi fissato al **24 dicembre 2027** [23].

Il cittadino possiede un documento valido emesso dal Ministero dell'Interno, dotato di un microprocessore crittografico statale autonomo, ma per attivarlo sull'app pubblica deve passare dal controllo remoto di un'azienda privata estera sul proprio telefono.

## 3.2 Il contrasto con la Costituzione e con il Codice dell'Amministrazione Digitale

Legare i servizi pubblici alla certificazione privata di un produttore estero contrasta con la Costituzione e con le leggi italiane sull'informatica pubblica.

L'**articolo 3 della Costituzione** impegna la Repubblica a rimuovere gli ostacoli economici e sociali che limitano l'uguaglianza dei cittadini [24]. Quando l'accesso a sanità, fisco e previdenza dipende da app mobili che escludono chi rifiuta i servizi proprietari di Google o Apple, lo Stato stesso introduce una barriera tecnica discriminatoria contro chi tutela la propria privacy o sceglie software libero.

Il **Codice dell'Amministrazione Digitale (D.Lgs. 82/2005)** è ancora più esplicito [25]. L'articolo 3 riconosce ai cittadini il diritto di comunicare con la Pubblica Amministrazione in modalità digitale. L'articolo 68 impone alle amministrazioni la **neutralità tecnologica**, prescrivendo standard aperti e vietando la dipendenza da un singolo fornitore (*vendor lock-in*) [26]. Vincolare i documenti digitali di Stato a un'API proprietaria che impedisce l'accesso ai sistemi operativi open source contraddice apertamente queste norme.

## 3.3 Tagliati fuori dalla vita quotidiana: banche, studio e lavoro

Lo stesso meccanismo si ripete con forza ancora maggiore in banca. La direttiva europea sui pagamenti PSD2 ha introdotto l'autenticazione forte del cliente (*Strong Customer Authentication*, SCA) per accedere ai conti e autorizzare i bonifici [27]. La norma europea non ha mai vietato le chiavette fisiche indipendenti, ma quasi tutte le banche le hanno tolte di mezzo o rese a pagamento per risparmiare, scaricando ogni conferma sull'app per smartphone.

Oggi, anche se entri nel sito della banca dal browser del tuo computer fisso, il bonifico resta bloccato finché non lo autorizzi dall'app sul telefono. Poiché quasi tutte le app bancarie usano *Play Integrity* o librerie anti-root legate ai servizi Google, chi installa un sistema operativo alternativo o sblocca il bootloader perde anche l'operatività via web sul proprio conto, in possibile contrasto con la direttiva europea 2014/92/UE sull'accesso non discriminatorio a un conto di pagamento di base [28].

Lo stesso blocco colpisce i trasporti locali, i portali universitari e le app aziendali per timbrare il cartellino o confermare gli accessi. Scegliere quale sistema operativo installare su un telefono pagato con i propri soldi produce così l'esclusione da servizi quotidiani essenziali.

# Capitolo 4: Mercato bloccato, obsolescenza e riparazioni

Chiudere gli smartphone non limita soltanto la libertà di chi li usa: blocca la concorrenza nel software, accorcia artificialmente la vita dei dispositivi e soffoca le riparazioni indipendenti, con pesanti costi economici e ambientali.

## 4.1 La stretta sul sideloading e l'iniziativa #KeepAndroidOpen

Per oltre dieci anni Android si è differenziato da Apple grazie al *sideloading*: chiunque poteva scaricare un file `.apk` dal sito di uno sviluppatore o da negozi alternativi come F-Droid e installarlo senza passare dal Google Play Store.

Negli ultimi anni Google ha smantellato questa libertà passo dopo passo, imponendo ostacoli tecnici e psicologici documentati anche dalla Electronic Frontier Foundation (EFF) [29]. Google *Play Protect* mostra schermate rosse allarmistiche contro applicazioni open source legittime distribuite fuori dal Play Store [30]. Da Android 13, le *Restricted Settings* disattivano d'ufficio alle app esterne i permessi più sensibili, come i servizi di accessibilità o la lettura delle notifiche, bloccando gestori di password e strumenti per persone con disabilità finché l'utente non sblocca menu nascosti. Le *Play Integrity API* permettono inoltre alle app di rifiutare l'avvio se non provengono dal Play Store. Il **30 settembre 2026** è poi partita nei primi paesi pilota (Brasile, Indonesia, Singapore e Thailandia) la verifica obbligatoria dell'identità per chi sviluppa app Android anche fuori dal Play Store, con obbligo di registrazione e associazione dei pacchetti ed **estensione globale prevista per il 2027** su tutti i dispositivi certificati, lasciando alle app non verificate percorsi pieni di avvisi e blocchi.

Contro queste restrizioni è nata la campagna internazionale **#KeepAndroidOpen**, sostenuta da F-Droid, dalla EFF e da progetti diffusi presso il grande pubblico come **VLC** e **Proton** [30]. In Europa queste pratiche si scontrano con il **Digital Markets Act (Regolamento UE 2022/1925)** [31]: avendo designato Alphabet come *gatekeeper* per Android e Google Play, l'articolo 6, paragrafo 4 del regolamento obbliga l'azienda a permettere l'installazione e l'uso effettivo di app e store di terze parti, ammettendo solo misure di sicurezza strettamente proporzionate.

## 4.2 L'obsolescenza software programmata e i rifiuti elettronici

Un computer fisso o portatile resta in uso finché l'hardware regge i programmi che ti servono. Uno smartphone muore invece quasi sempre a tavolino quando il produttore smette di aggiornarlo. Schermi OLED, memorie flash e processori a 4 o 5 nanometri durerebbero senza problemi 8-10 anni per gli usi quotidiani, ma in Europa la vita media di uno smartphone si ferma a **3-4 anni** [32].

La causa sta nel modo in cui vengono gestiti i driver. Sui PC gli standard condivisi permettono di integrare i driver dentro il kernel Linux ufficiale (*mainline*), così puoi installare un sistema aggiornato anche su un portatile di dieci anni fa. Sui telefoni, i produttori di chip come Qualcomm o MediaTek e gli assemblatori usano versioni modificate e chiuse chiamate *downstream kernel*, legate a pacchetti di driver proprietari (*Board Support Packages*, BSP). Appena finisce il supporto commerciale per un modello, il telefono rimane fermo a un vecchio kernel. Poco dopo le app delle banche e dello Stato alzano la versione minima richiesta o irrigidiscono *Play Integrity*, rendendo inutilizzabile un telefono fisicamente sano. Il bootloader bloccato impedisce poi alla comunità open source di salvarlo con un sistema aggiornato, come denuncia la campagna *Upcycling Android* della FSFE [33].

Gli studi sul ciclo di vita (LCA) del **Fraunhofer IZM** e del **Joint Research Centre (JRC)** della Commissione Europea mostrano il costo ecologico di questo spreco: **fino all'80% delle emissioni totali di gas serra** di uno smartphone si produce durante l'estrazione delle materie prime e la fabbricazione dei microchip, prima ancora della prima accensione [34]. L'Unione Europea è intervenuta con il **Regolamento Ecodesign (UE) 2023/1670**, che impone almeno 5 anni di aggiornamenti software dalla fine commercializzazione del modello [35], e con la **Direttiva (UE) 2024/825** contro le pratiche commerciali scorrette sulla durabilità [36]. Finché i produttori manterranno bloccati i bootloader allo scadere del supporto ufficiale, continueranno però a decidere quando dovrai buttare il telefono.

## 4.3 L'accoppiamento crittografico dei componenti (Parts Pairing) e il blocco della riparazione

Negli ultimi anni molti produttori hanno esteso i controlli crittografici anche ai ricambi fisici attraverso il ***parts pairing*** (serializzazione dei componenti) [37].

Display, batteria, fotocamere e porta di ricarica montano piccoli chip con un numero di serie unico registrato sulla scheda madre in fabbrica. Se ti cade il telefono e fai cambiare lo schermo o la batteria da un tecnico indipendente, anche usando un ricambio **originale al 100%** smontato da un telefono identico, il controllo crittografico fallisce. Il telefono disattiva via software funzioni come la calibrazione automatica dei colori, l'alto refresh rate, l'autofocus avanzato o il lettore d'impronte, e mostra avvisi fissi che dichiarano il pezzo «non verificabile». Per togliere i blocchi serve una procedura di calibrazione collegata ai server cloud del marchio, riservata ai soli centri autorizzati.

La legge europea e quella italiana vietano ormai questi ostacoli. La **Direttiva (UE) 2024/1799 sul Diritto alla Riparazione** (in particolare l'articolo 5) [38] e l'Allegato II del **Regolamento Ecodesign (UE) 2023/1670** [39] proibiscono blocchi hardware o software ingiustificati contro ricambi usati, compatibili o rigenerati. In Italia la direttiva è stata recepita dal **Decreto Legislativo 25 settembre 2026, n. 176** (Gazzetta Ufficiale n. 233 del 7 ottobre 2026, in vigore dal 22 ottobre 2026), che ha modificato il Codice del Consumo estendendo di 12 mesi la garanzia legale in caso di riparazione, imponendo ai fabbricanti la riparazione fuori garanzia per prodotti tra cui smartphone e tablet, e affidando vigilanza e sanzioni all'AGCM. Resta aperto il rischio che i produttori sfruttino le eccezioni previste per «giustificazioni legittime e oggettive» per difendere forme di *parts pairing* sotto la scusa della sicurezza.

# Capitolo 5: Soluzioni tecniche e proposte normative

I blocchi descritti in questo testo non servono a proteggere il proprietario del telefono: difendono modelli di business basati sul controllo delle piattaforme, sulla raccolta dei dati e sulla vendita di dispositivi nuovi. Aprire gli smartphone non obbliga a rinunciare alla sicurezza crittografica, perché le soluzioni esistono già sui personal computer e nelle leggi europee.

## 5.1 Le soluzioni tecniche e normative praticabili

### 1. Portare il modello dei PC sugli smartphone: sblocco e chiavi personali (*User Key Enrollment*)

Sui computer tradizionali lo standard UEFI *Secure Boot* permette al proprietario della macchina di sostituire o affiancare le chiavi di fabbrica con le proprie chiavi crittografiche (*User Key Enrollment*), mantenendo l'intera catena di avvio verificata anche dopo aver installato Linux.

Lo stesso requisito va reso obbligatorio per tutti gli smartphone venduti nell'Unione Europea. Ogni proprietario deve poter sbloccare il bootloader localmente con un semplice comando, senza autorizzazioni sui server del produttore, code di attesa né invio di dati personali. Una volta sbloccato, il chip di sicurezza deve accettare la chiave crittografica del sistema operativo scelto dall'utente (`avb_custom_key`), così da poter richiudere il bootloader mantenendo un *Verified Boot* integro [40]. Per prevenire manomissioni fisiche da parte di estranei (attacchi *Evil Maid*), il cambio di chiavi deve richiedere una conferma fisica sui tasti e cancellare in automatico le chiavi di cifratura dei dati utente (*Cryptographic Wipe*). Vanno infine vietati per legge i danneggiamenti punitivi come la bruciatura di *eFuse* o lo spegnimento di fotocamere e sensori, garantendo sempre il ripristino alle chiavi originali.

### 2. Neutralità tecnologica della Pubblica Amministrazione e standard aperti

AgID, Dipartimento per la Trasformazione Digitale, PagoPA e Istituto Poligrafico e Zecca dello Stato devono rimuovere ogni dipendenza da Google *Play Integrity* e dalle attestazioni proprietarie di Apple in tutte le app pubbliche (App IO, IT Wallet, CieID, gestori SPID). La verifica dell'identità pubblica deve basarsi solo su standard internazionali aperti come **WebAuthn** e **FIDO2** [41], collegati alle credenziali crittografiche del cittadino (chip NFC della CIE o token FIDO esterni), assicurando inoltre la piena operatività da qualsiasi browser web senza costringere all'uso di app mobili proprietarie.

### 3. Stop ai blocchi crittografici sui ricambi e calibrazione libera

Applicando il D.Lgs. 176/2026, la Direttiva (UE) 2024/1799 e il Regolamento Ecodesign (UE) 2023/1670, le autorità devono chiarire che il *parts pairing* legato al numero di serie costituisce un ostacolo illegittimo alla riparazione. Se un componente sostituito richiede davvero una ricalibrazione tecnica (ad esempio per uniformare i colori di un display o tarare un sensore), il costruttore deve rilasciare strumenti di calibrazione locali, documentati e gratuiti, utilizzabili senza connessione ai server aziendali.

## 5.2 Risposta alle obiezioni dell'industria

### Obiezione 1: «Sbloccare il telefono e usare sistemi alternativi espone a rischi le app bancarie»

Questa obiezione confonde la proprietà commerciale della piattaforma con la sicurezza applicativa. Sui sistemi mobili moderni l'isolamento tra applicazioni poggia su *sandboxing* dei processi, cifratura per singolo file (*File-Based Encryption*) e regole rigide del kernel (*SELinux*), tutte difese che funzionano a prescindere da chi abbia firmato il sistema all'avvio.

Su un telefono lasciato con privilegi di *root* accessibili alle app, un malware che ottenga quei privilegi può tentare manipolazioni in memoria a runtime. La risposta conforme alla direttiva PSD2, però, non richiede di appaltare la cittadinanza economica a Google *Play Integrity*: basta basare l'autorizzazione su **standard aperti (FIDO2/WebAuthn)**, **fattori hardware esterni o indipendenti dall'OS** (token fisici, smart card, lettura NFC della CIE) e conferma crittografica sicura dei dati firmati (*What You See Is What You Sign* tramite *Trusted UI* o dispositivo dedicato). Inoltre *Play Integrity* blocca anche sistemi come GrapheneOS, che non danno permessi di *root* alle app, mantengono il bootloader richiuso con chiavi verificate e offrono difese contro gli attacchi molto superiori a quelle di tanti telefoni commerciali abbandonati senza aggiornamenti.

### Obiezione 2: «L'attestazione remota serve a proteggere il diritto d'autore e lo streaming (DRM)»

Sacrificare la proprietà piena di un computer tascabile (art. 832 c.c.) agli interessi dei distributori di film capovolge la gerarchia dei diritti. Va inoltre distinto un contratto commerciale privato da un servizio pubblico o essenziale: se una piattaforma video decide di ridurre la risoluzione su dispositivi privi di certificazione Widevine L1, compie una scelta commerciale discutibile ma limitata al proprio abbonamento; usare lo stesso meccanismo per sbarrare l'accesso a documenti di Stato, sanità o conto corrente trasforma un filtro per il copyright in un blocco civile.

### Obiezione 3: «Chi cambia sistema operativo è una minoranza trascurabile, non serve legiferare»

Dire che quasi nessuno installa sistemi operativi alternativi quando il settore fa di tutto per renderli inutilizzabili è un argomento circolare. La maggior parte degli utenti rinuncia in partenza perché sa che sbloccare il telefono significa perdere banca, pagamenti contactless e identità digitale.

Nel diritto europeo della concorrenza (art. 102 TFUE e *Digital Markets Act*), la contendibilità di un mercato si tutela eliminando le barriere tecniche che impediscono ai concorrenti di nascere, indipendentemente dalla quota di chi resiste oggi fuori dal monopolio [42]. Nei servizi pubblici, inoltre, l'uguaglianza davanti alla legge (art. 3 Cost.) e la neutralità tecnologica (art. 68 CAD) valgono per ogni singolo cittadino.

## 5.3 Proposte concrete per le Autorità di regolazione

| Autorità / Istituzione | Ambito di intervento | Base normativa principale | Azione concreta richiesta |
| :--- | :--- | :--- | :--- |
| **AGCM (Antitrust)** | Garanzia legale, *tying* software e *parts pairing* | D.Lgs. 206/2005 (artt. 20-22, 33, e modifiche ex D.Lgs. 176/2026) [4, 38, 43]; L. 287/1990 art. 3 [44]; L. 192/1998 art. 9 [45] | Vietare la decadenza automatica della garanzia hardware dopo lo sblocco del bootloader (salvo prova del nesso causale a carico del produttore); sanzionare gli ostacoli alla rimozione del software preinstallato (*tying* dei servizi proprietari) e l'uso restrittivo del *parts pairing* contro i riparatori indipendenti. |
| **AgID e Dipartimento per la Trasformazione Digitale** | App IO / IT Wallet, CieID, SPID ed EUDI Wallet | D.Lgs. 82/2005 (CAD artt. 3 e 68) [25, 26]; Costituzione art. 3 [24] | Emanare linee guida vincolanti per eliminare la dipendenza da *Play Integrity* e attestazioni proprietarie nelle app pubbliche; imporre autenticazione su standard aperti (FIDO2/WebAuthn, CIE NFC) e piena parità d'accesso via browser web. |
| **Garante per la Protezione dei Dati Personali** | Minimizzazione dati, telemetria forzata e tracciamento hardware | Regolamento (UE) 2016/679 (GDPR artt. 5, 6, 25) | Valutare la liceità dell'obbligo indiretto di usare app mobili proprietarie al posto del browser web e limitare la lettura continua di identificativi hardware permanenti (stato *eFuse*, registri TEE, seriali dei componenti) priva di base giuridica proporzionata. |
| **Commissione Europea** | Sideloading, *User Key Enrollment* e Diritto alla Riparazione | Digital Markets Act (Reg. UE 2022/1925, art. 6 § 4) [31]; Reg. (UE) 2023/1670 [35, 39]; Dir. (UE) 2024/1799 [38] | Applicare l'art. 6 § 4 DMA contro gli ostacoli al sideloading (*Play Protect*, *Restricted Settings*, verifiche sull'origine); promuovere l'obbligo di sblocco e *User Key Enrollment* (`avb_custom_key`); chiarire l'illegittimità del *parts pairing* e imporre strumenti di calibrazione gratuiti. |

## Nota metodologica e sviluppi futuri

**Nota editoriale:** La revisione strutturale e stilistica di questo testo è stata supportata da strumenti di elaborazione linguistica (LLM); tesi, analisi tecnico-giuridica, fonti e responsabilità dei contenuti restano esclusivamente dell'autore.

**Revisioni della versione 2.0 (Dicembre 2026):** rispetto alla versione 1.0 (Ottobre 2026), questa edizione precisa la differenza giuridica tra licenze commerciali PC (Cass. 19161/2014) e bundling AOSP/GMS su Android, corregge e rafforza l'argomentazione su PSD2 e FIDO2, aggiorna i riferimenti sullo sblocco del bootloader (rimozione in Samsung One UI 8 e partnership GrapheneOS/Motorola), riporta le risposte FOIA di PagoPA e le scadenze eIDAS 2.0 (24 dicembre 2026 e 24 dicembre 2027), precisa il calendario 2026/2027 della verifica sviluppatori Google sul sideloading, integra il recepimento italiano della Direttiva Right to Repair (**D.Lgs. 25 settembre 2026, n. 176**) e snellisce il testo rimuovendo i pattern stilistici ripetitivi.

**Sviluppi futuri:** il passo successivo prevede un censimento empirico aperto e riproducibile delle applicazioni pubbliche e bancarie italiane (App IO, CieID, principali gestori SPID, banche e servizi regionali) per documentare l'uso di *Play Integrity*, il funzionamento su Android privo di GMS e la disponibilità di alternative complete via browser web.

# Archivio fonti e riferimenti

### Capitolo 1

**[1] Codice Civile Italiano:** [Articolo 832 (Contenuto del diritto di proprietà)](https://www.brocardi.it/codice-civile/libro-terzo/titolo-ii/capo-i/art832.html).

**[2] Parlamento Europeo e Consiglio:** [Direttiva 2009/24/CE sulla tutela giuridica dei programmi per elaboratore](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32009L0024).

**[3] Parlamento Europeo e Consiglio:** [Direttiva (UE) 2019/771 sui contratti di vendita di beni (art. 2, punto 5: beni con elementi digitali)](https://eur-lex.europa.eu/eli/dir/2019/771/oj?locale=it) *(recepita in Italia dal D.Lgs. 170/2021 che ha modificato l'art. 128 del Codice del Consumo)*.

**[4] Codice del Consumo (D.Lgs. 206/2005):** [Articolo 33 (Clausole vessatorie nel contratto tra professionista e consumatore)](https://www.brocardi.it/codice-del-consumo/parte-iii/titolo-i/art33.html).

**[5] Corte Suprema di Cassazione, sentenza dell'11 settembre 2014, n. 19161:** Testo integrale e sintesi sul rimborso del sistema operativo preinstallato (archivio ADUC: [documento PDF](https://www.aduc.it/generale/files/file/allegati/cassazione-rimborso-windows.pdf) e [comunicato](https://www.aduc.it/comunicato/sistema+operativo+windows+indesiderato+cassazione_22477.php)).

**[6] Android Open Source Project (AOSP):** [Android Verified Boot (AVB) Architecture](https://source.android.com/docs/security/features/verifiedboot/avb?hl=it). Documentazione ufficiale sul controllo crittografico della catena di avvio e sulla verifica delle partizioni.

**[7] Samsung Knox Documentation:** [Hardware-Backed Security & Knox Warranty Bit](https://docs.samsungknox.com/admin/fundamentals/whitepaper/samsung-knox-mobile-security/system-security/hw-backed-security/). Specifiche tecniche sul fusibile elettronico monouso (*e-fuse / OTP*) che scatta in modo irreversibile da `0` a `1` quando rileva l'avvio di un software o di un kernel non autorizzato.

### Capitolo 2

**[8] ARM Limited:** [Bare-metal Boot Code for ARMv8-A Processors](https://support.arm.com/documentation/dai0527/a/). Documentazione ufficiale dell'architettura ARM sulla sequenza di avvio a partire dalla Boot ROM primaria (*Reset Vector* e *Trusted Boot*).

**[9] Android Open Source Project (AOSP):** [Verified Boot Flow and Partitions Verification](https://source.android.com/docs/security/features/verifiedboot/boot-flow?hl=it). Specifica tecnica sulla verifica crittografica a catena delle partizioni durante l'avvio.

**[10] Android Open Source Project (AOSP):** [Managing the Root of Trust (Custom AVB Keys)](https://source.android.com/docs/security/features/verifiedboot/device-state?hl=it). Documentazione ufficiale che descrive il comando standard `fastboot flash avb_custom_key` per caricare chiavi crittografiche personali sui dispositivi che supportano una Root of Trust alternativa.

**[11] ARM Limited:** [TrustZone Technology for Armv8-A](https://developer.arm.com/-/media/Arm%20Developer%20Community/PDF/Learn%20the%20Architecture/TrustZone%20for%20Armv8-A.pdf). Documentazione ufficiale sull'isolamento hardware della memoria tra Normal World (Non-secure) e Secure World.

**[12] GlobalPlatform:** [TEE System Architecture Specification](https://globalplatform.org/wp-content/uploads/2022/05/GPD_SPE_009-GPD_TEE_SystemArchitecture_v1.3_PublicRelease_signed.pdf). Standard industriale sui requisiti di isolamento e funzionamento degli ambienti Trusted Execution Environment (TEE).

**[13] Samsung Electronics:** [Samsung Knox Mobile Security Whitepaper: Hardware-Backed Security](https://docs.samsungknox.com/admin/fundamentals/whitepaper/samsung-knox-mobile-security/system-security/hw-backed-security/). Specifica tecnica sui fusibili elettronici (One-Time Programmable / eFuse) e sulla disattivazione permanente delle funzioni legate a Knox.

**[14] Android Open Source Project (AOSP):** [Hardware-backed Keystore and StrongBox Keymaster](https://source.android.com/docs/security/features/keystore?hl=it). Documentazione ufficiale sui moduli di sicurezza hardware e sull'isolamento crittografico delle chiavi.

**[15] Google Developers:** [Play Integrity API Overview](https://developer.android.com/google/play/integrity/overview?hl=it). Documentazione tecnica sul funzionamento dei controlli di integrità firmati dall'hardware e sui livelli `MEETS_DEVICE_INTEGRITY` e `MEETS_STRONG_INTEGRITY`.

**[16] Android Open Source Project (AOSP):** [Modular DRM and Widevine Security Levels](https://source.android.com/docs/core/media/drm?hl=it). Specifica tecnica sui livelli di sicurezza DRM e sulla differenza tra decrittazione gestita nel TEE (Livello L1) e declassamento via software (Livello L3).

**[17] Google / Open Handset Alliance:** [Android Compatibility Definition Document (CDD) & Compatibility Test Suite (CTS)](https://source.android.com/docs/compatibility/cdd?hl=it). Requisiti con cui Google stabilisce quali dispositivi e sistemi operativi possono ottenere la certificazione per i Google Mobile Services (GMS) e superare le verifiche di attestazione remota.

**[18] GrapheneOS Project:** [Attestation and Verified Boot Architecture](https://grapheneos.org/articles/attestation-compatibility-guide). Documentazione tecnica sull'uso di chiavi AVB personalizzate con bootloader ribloccato e sui limiti imposti dai controlli proprietari di Play Integrity.

**[19] Ross Anderson (University of Cambridge):** ['Trusted Computing' Frequently Asked Questions](https://www.cl.cam.ac.uk/archive/rja14/tcpa-faq.html) (2003). Analisi storica sul ribaltamento del concetto di fiducia informatica e sull'uso della crittografia hardware per togliere al proprietario del computer il controllo sul software.

**[20] Cory Doctorow:** [The Coming War on General Purpose Computing](https://youtu.be/HUEvRyemKSg?si=SAFIU8EPaNtVbNsk). Intervento al 28° Chaos Communication Congress (28C3, 2011) sul passaggio dai computer universali ai dispositivi chiusi e controllati dai produttori.

### Capitolo 3

**[21] Istituto Poligrafico e Zecca dello Stato (IPZS):** [CieID Mobile Application Architecture](https://github.com/italia/cieid-android-sdk). Repository ufficiale dell'SDK e del codice sorgente per l'autenticazione tramite Carta d'Identità Elettronica su Android.

**[22] PagoPA S.p.A.:** [Issue #6327 sul repository ufficiale GitHub pagopa/io-app](https://github.com/pagopa/io-app/issues/6327). Discussione pubblica che conferma l'uso delle Play Integrity API e della Key Attestation per bloccare l'attivazione dei documenti nell'IT Wallet sui dispositivi sbloccati o con sistemi non certificati da Google.

**[23] Unione Europea & EUDI Wallet:** [Regolamento (UE) 2024/1183 (eIDAS 2.0)](https://eur-lex.europa.eu/eli/reg/2024/1183/oj?locale=it) (disponibilità obbligatoria del portafoglio digitale europeo negli Stati membri entro il 24 dicembre 2026 e obbligo di accettazione per i soggetti regolati entro il 24 dicembre 2027) e [Issue #287 sul repository ufficiale GitHub eu-digital-identity-wallet/eudi-app-android-wallet-ui](https://github.com/eu-digital-identity-wallet/eudi-app-android-wallet-ui/issues/287) sui controlli Play Integrity nei portafogli di identità digitale europei e nazionali.

**[24] Costituzione della Repubblica Italiana:** [Articolo 3 (Principio di uguaglianza formale e sostanziale)](https://www.senato.it/istituzione/la-costituzione/principi-fondamentali/articolo-3). Compito della Repubblica di rimuovere gli ostacoli economici e sociali che limitano l'uguaglianza dei cittadini e la partecipazione alla vita del Paese.

**[25] Decreto Legislativo 7 marzo 2005, n. 82:** [Codice dell'Amministrazione Digitale (CAD), Art. 3 (Diritto all'uso delle tecnologie)](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-03-07;82). Norma che garantisce a tutti i cittadini il diritto di accedere ai servizi della Pubblica Amministrazione in modalità digitale.

**[26] Decreto Legislativo 7 marzo 2005, n. 82:** [Codice dell'Amministrazione Digitale (CAD), Art. 68 (Analisi comparativa delle soluzioni e neutralità tecnologica)](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-03-07;82). Obbligo per la Pubblica Amministrazione di garantire la neutralità tecnologica, usare standard aperti ed evitare la dipendenza da un singolo fornitore.

**[27] Parlamento Europeo e Consiglio:** [Direttiva (UE) 2015/2366 sui servizi di pagamento nel mercato interno (PSD2)](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32015L2366). Normativa europea che introduce l'obbligo di autenticazione forte del cliente (SCA, Art. 97), applicata dalla maggior parte delle banche tramite le proprie app per smartphone.

**[28] Parlamento Europeo e Consiglio:** [Direttiva 2014/92/UE sull'accesso al conto di pagamento con caratteristiche di base](https://www.astrid-online.it/static/upload/Dire/Directive_Payment-Accounts_23_07_14.pdf) *(recepita in Italia dal D.Lgs. 37/2017)*. Norma che garantisce a tutti i consumatori il diritto di accedere e operare su un conto di pagamento di base senza discriminazioni.

### Capitolo 4

**[29] Electronic Frontier Foundation (EFF):** [Application Gatekeeping: An Ever-Expanding Pathway to Internet Censorship](https://www.eff.org/deeplinks/2025/11/application-gatekeeping-ever-expanding-pathway-internet-censorship). Analisi sulle crescenti restrizioni introdotte per ostacolare il sideloading e l'installazione di software indipendente.

**[30] F-Droid / Open Source Community:** [Keep Android Open Campaign Declaration](https://keepandroidopen.org/it/). Appello e documentazione tecnica promossa da F-Droid e dalla comunità open source contro gli avvisi allarmistici di Play Protect, le *Restricted Settings* e gli obblighi di registrazione imposti agli sviluppatori.

**[31] Parlamento Europeo e Consiglio:** [Regolamento (UE) 2022/1925 relativo a mercati equi e contendibili nel settore digitale (Digital Markets Act)](https://eur-lex.europa.eu/eli/reg/2022/1925/oj?locale=it). In particolare l'Articolo 6, paragrafo 4, che obbliga i *gatekeeper* designati a permettere l'installazione e l'uso effettivo di app di terze parti e di store alternativi.

**[32] European Environment Agency (EEA):** [Europe's circular economy: Smartphones and consumer electronics](https://www.eea.europa.eu/en/analysis/publications/europes-consumption-in-a-circular-economy-the-benefits-of-longer-lasting-electronics). Studio sull'impatto ambientale del ciclo di vita ridotto degli smartphone in Europa e sulla sostituzione anticipata causata da limiti software.

**[33] Free Software Foundation Europe (FSFE):** [Upcycling Android: The Right to Install Any Software on Any Device](https://fsfe.org/activities/upcyclingandroid/). Iniziativa europea che spiega perché il diritto di sbloccare i telefoni e installare sistemi operativi liberi è fondamentale per combattere l'obsolescenza programmata.

**[34] Fraunhofer IZM / Commissione Europea (JRC), Cordella et al.:** [Reducing the carbon footprint of ICT products through material efficiency strategies: A life cycle analysis of smartphones](https://publications.jrc.ec.europa.eu/repository/handle/JRC124077) *(vedi anche Fraunhofer IZM, [Carbon savings reuse of ICT equipment](https://www.izm.fraunhofer.de/content/dam/izm/de/documents/Abteilungen/Environmental_Reliability_Engineering/Projekte/Carbon%20savings%20reuse%20of%20ICT%20equipment%20November_2022.pdf))*. Studio sul ciclo di vita (LCA) che dimostra come fino all'80% delle emissioni totali di gas serra di uno smartphone derivi dalla produzione e dall'estrazione delle materie prime, rendendo il prolungamento della vita del telefono la misura ecologica più importante.

**[35] Commissione Europea:** [Regolamento (UE) 2023/1670 che stabilisce i requisiti di progettazione ecocompatibile per smartphone e tablet](https://eur-lex.europa.eu/eli/reg/2023/1670/oj). Regolamento europeo sull'Ecodesign che impone almeno 5 anni di aggiornamenti software e di sicurezza, oltre alla disponibilità dei pezzi di ricambio.

**[36] Parlamento Europeo e Consiglio:** [Direttiva (UE) 2024/825 sulla responsabilizzazione dei consumatori per la transizione verde](https://eur-lex.europa.eu/eli/dir/2024/825/oj?locale=it). Normativa europea contro le pratiche commerciali scorrette legate alla durata dei prodotti e agli aggiornamenti software.

**[37] Joint Research Centre (JRC) / Commissione Europea:** [Analysis of the impact of parts pairing on the repair and reuse of mobile phones](https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/2021-12/JRC_Report_Repair_Score_Smartphone_Tablets_v2.pdf). Rapporto tecnico della Commissione Europea sull'indice di riparabilità degli smartphone e sugli ostacoli creati dalla serializzazione dei componenti (*parts pairing*).

**[38] Parlamento Europeo e Consiglio:** [Direttiva (UE) 2024/1799 recante norme comuni che promuovono la riparazione dei beni](https://eur-lex.europa.eu/eli/dir/2024/1799/oj?locale=it) *(recepita in Italia con D.Lgs. 25 settembre 2026, n. 176, G.U. n. 233 del 7 ottobre 2026, in vigore dal 22 ottobre 2026)*. Direttiva europea sul Diritto alla Riparazione (in particolare l'Articolo 5 sul divieto di ostacolare l'uso di pezzi di ricambio usati, compatibili o riparati tramite blocchi hardware o software).

**[39] Commissione Europea:** [Regolamento (UE) 2023/1670 (Ecodesign per smartphone e tablet), Allegato II](https://eur-lex.europa.eu/eli/reg/2023/1670/oj). Requisiti specifici sull'accesso alle riparazioni, sulla sostituzione dei componenti e sulle informazioni per la manutenzione.

### Capitolo 5

**[40] Android Open Source Project (AOSP):** [Android Verified Boot (AVB): Architecture and Custom Key Support](https://source.android.com/docs/security/features/verifiedboot/avb?hl=it). Specifiche tecniche ufficiali di AOSP sulla firma crittografica del bootloader e sul supporto per l'installazione di una chiave di verifica personale (`avb_custom_key`) su sistemi operativi di terze parti.

**[41] W3C / FIDO Alliance:** [Web Authentication: An API for accessing Public Key Credentials (WebAuthn Level 3)](https://www.w3.org/TR/webauthn-3/). Standard aperto internazionale per l'autenticazione crittografica forte, progettato per funzionare su qualsiasi piattaforma e browser senza dipendere da sistemi operativi proprietari.

**[42] Trattato sul Funzionamento dell'Unione Europea (TFUE):** [Articolo 102 (Divieto di abuso di posizione dominante)](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:12012E/TXT). Norma cardine del diritto antitrust europeo contro l'abuso di posizione dominante, le vendite abbinate forzate (*tying*) e le barriere tecniche alla concorrenza.

**[43] Decreto Legislativo 6 settembre 2005, n. 206:** [Codice del Consumo, Artt. 20-22 (Pratiche commerciali scorrette e ingannevoli)](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206). Norme sulla trasparenza verso il consumatore, sull'omissione di informazioni rilevanti e sulle pratiche che limitano la libertà di scelta dell'acquirente.

**[44] Legge 10 ottobre 1990, n. 287:** [Norme per la tutela della concorrenza e del mercato, Art. 3 (Abuso di posizione dominante)](https://www.bosettiegatti.eu/info/norme/statali/1990_0287.htm). Divieto nazionale di imporre condizioni ingiustificatamente gravose o di bloccare l'accesso al mercato a concorrenti e riparatori indipendenti.

**[45] Legge 18 giugno 1998, n. 192:** [Art. 9 (Abuso di dipendenza economica)](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1998-06-18;192!vig=). Norma che tutela le imprese e i professionisti che si trovano in una posizione di dipendenza economica da un produttore e subiscono condizioni contrattuali o tecniche arbitrarie.
