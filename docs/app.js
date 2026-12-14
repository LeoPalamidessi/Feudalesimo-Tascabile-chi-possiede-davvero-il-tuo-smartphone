(function () {
  "use strict";

  const SIM_DATA = {
    io: {
      locked: {
        badge: "Accesso negato",
        title: "Impossibile attivare la patente digitale",
        code: "Play Integrity: MEETS_DEVICE_INTEGRITY = false",
        desc: "Hai un documento d'identità rilasciato dallo Stato, ma l'app pubblica interroga i server di Google. Se usi un sistema operativo libero, ti blocca fuori.",
        footer: "Caso reale: repository pubblico pagopa/io-app, issue #6327"
      },
      open: {
        badge: "Identità verificata",
        title: "Documenti attivi con Carta d'Identità Elettronica",
        code: "Standard aperto: FIDO2 / WebAuthn + chip NFC CIE",
        desc: "Lo Stato verifica la tua identità tramite la chiave crittografica sulla tua CIE, senza chiedere il permesso a nessuna azienda privata estera.",
        footer: "Conforme all'Art. 68 del Codice dell'Amministrazione Digitale"
      }
    },
    banca: {
      locked: {
        badge: "Operazione bloccata",
        title: "Bonifico rifiutato anche dal tuo PC",
        code: "Controllo ambiente: sistema non certificato GMS",
        desc: "La banca ha eliminato la chiavetta fisica e richiede l'app sul telefono per ogni pagamento. Se cambi sistema operativo, non accedi più ai tuoi risparmi.",
        footer: "Tensione con la Direttiva UE 2014/92 sul conto di base"
      },
      open: {
        badge: "Pagamento confermato",
        title: "Autorizzazione sicura con fattore indipendente",
        code: "Standard: WebAuthn / Token hardware / WYSIWYS",
        desc: "Confermi l'operazione con una chiavetta fisica, con la CIE o con un'app che verifica i dati firmati senza imporre il monopolio Google o Apple.",
        footer: "Sicurezza conforme alla Direttiva europea PSD2"
      }
    },
    riparazione: {
      locked: {
        badge: "Componente limitato",
        title: "Schermo sostituito: funzioni disattivate",
        code: "Parts Pairing: seriale #48A9 non autorizzato",
        desc: "Hai montato uno schermo originale presso un tecnico indipendente, ma il telefono spegne impronta e calibrazione colori finché non paghi la casa madre.",
        footer: "Ostacolo contrastato dal nuovo D.Lgs. 176/2026 (Diritto alla Riparazione)"
      },
      open: {
        badge: "Riparazione riuscita",
        title: "Ricambio originale o usato funzionante al 100%",
        code: "Calibrazione locale aperta · Nessun blocco seriale",
        desc: "Qualsiasi tecnico indipendente o utente può sostituire schermo e batteria ed eseguire la taratura offline senza server del produttore.",
        footer: "In linea con Direttiva UE 2024/1799 e Regolamento Ecodesign"
      }
    },
    sistema: {
      locked: {
        badge: "Supporto terminato",
        title: "Telefono sano, ma le app smettono di aprirsi",
        code: "Bootloader chiuso · Downstream kernel obsoleto",
        desc: "Dopo 3–4 anni finiscono gli aggiornamenti ufficiali. Il processore è ancora ottimo, ma non puoi installare un sistema aggiornato e sei spinto a buttarlo.",
        footer: "Fino all'80% della CO₂ nasce in fabbrica (Fraunhofer IZM / JRC)"
      },
      open: {
        badge: "Dispositivo longevo",
        title: "Sistema aggiornato oltre gli 8 anni",
        code: "Bootloader sbloccabile + chiavi utente (avb_custom_key)",
        desc: "Quando il produttore smette di aggiornare, installi un sistema operativo libero, ricarichi le tue chiavi di sicurezza e tieni il telefono sicuro per anni.",
        footer: "Modello PC / UEFI applicato ai dispositivi tascabili"
      }
    }
  };

  let currentApp = "io";
  let currentMode = "locked";

  const phoneScreen = document.getElementById("phoneScreen");
  const screenBadge = document.getElementById("screenBadge");
  const screenTitle = document.getElementById("screenTitle");
  const screenCode = document.getElementById("screenCode");
  const screenDesc = document.getElementById("screenDesc");
  const screenFooter = document.getElementById("screenFooter");
  const appTabs = document.querySelectorAll(".app-tab");
  const modeBtns = document.querySelectorAll(".mode-btn");

  function renderSimulator() {
    const entry = SIM_DATA[currentApp][currentMode];
    phoneScreen.classList.toggle("state-locked", currentMode === "locked");
    phoneScreen.classList.toggle("state-open", currentMode === "open");
    screenBadge.textContent = entry.badge;
    screenTitle.textContent = entry.title;
    screenCode.textContent = entry.code;
    screenDesc.textContent = entry.desc;
    screenFooter.textContent = entry.footer;
  }

  appTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentApp = btn.dataset.app;
      appTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderSimulator();
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMode = btn.dataset.mode;
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderSimulator();
    });
  });

  // Architecture Diagram Switch
  const segBtns = document.querySelectorAll(".seg-btn");
  const diagramLocked = document.getElementById("diagramLocked");
  const diagramOpen = document.getElementById("diagramOpen");

  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.diagram;
      segBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      diagramLocked.hidden = view !== "locked";
      diagramOpen.hidden = view !== "open";
    });
  });

  // Interactive Quiz
  const QUESTIONS = [
    {
      id: "bank",
      text: "1. Se oggi il tuo smartphone si rompe o non usa servizi Google/Apple, puoi comunque fare un bonifico dal PC di casa senza usare l'app della banca?",
      points: { yes: 20, unknown: 5, no: 0 }
    },
    {
      id: "itwallet",
      text: "2. Puoi usare tutti i tuoi servizi pubblici (SPID, CIE, IT Wallet) da browser o senza dipendere da Play Store / App Store?",
      points: { yes: 20, unknown: 5, no: 0 }
    },
    {
      id: "repair",
      text: "3. Se cambi schermo o batteria da un tecnico indipendente (o da solo), il telefono mantiene tutte le funzioni originali senza avvisi di blocco?",
      points: { yes: 20, unknown: 5, no: 0 }
    },
    {
      id: "os",
      text: "4. Il produttore del tuo telefono ti permette di sbloccare il bootloader localmente e installare un sistema operativo libero con le tue chiavi?",
      points: { yes: 20, unknown: 5, no: 0 }
    },
    {
      id: "sideload",
      text: "5. Puoi installare liberamente qualsiasi applicazione open source da uno store alternativo (come F-Droid) senza schermate di blocco o permessi disattivati?",
      points: { yes: 20, unknown: 5, no: 0 }
    }
  ];

  const answers = {};
  const quizQuestionsEl = document.getElementById("quizQuestions");
  const quizProgressEl = document.getElementById("quizProgress");
  const quizResultEl = document.getElementById("quizResult");
  const resultProfileEl = document.getElementById("resultProfile");
  const resultScoreEl = document.getElementById("resultScore");
  const resultBarEl = document.getElementById("resultBar");
  const resultTextEl = document.getElementById("resultText");
  const copyResultBtn = document.getElementById("copyResultBtn");
  const resetQuizBtn = document.getElementById("resetQuizBtn");
  const copyResultStatus = document.getElementById("copyResultStatus");

  let lastShareSummary = "";

  function renderQuiz() {
    quizQuestionsEl.innerHTML = "";
    QUESTIONS.forEach((q) => {
      const item = document.createElement("div");
      item.className = "quiz-item";

      const p = document.createElement("p");
      p.className = "quiz-q";
      p.textContent = q.text;
      item.appendChild(p);

      const choices = document.createElement("div");
      choices.className = "quiz-choices";

      [
        { key: "yes", label: "Sì" },
        { key: "no", label: "No" },
        { key: "unknown", label: "Non lo so" }
      ].forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = opt.label;
        const selected = answers[q.id] === opt.key;
        btn.classList.toggle("is-selected", selected);
        btn.setAttribute("aria-pressed", selected ? "true" : "false");
        btn.addEventListener("click", () => {
          answers[q.id] = opt.key;
          updateQuizUI();
        });
        choices.appendChild(btn);
      });

      item.appendChild(choices);
      quizQuestionsEl.appendChild(item);
    });
  }

  function updateQuizUI() {
    renderQuiz();
    const answeredCount = Object.keys(answers).length;
    quizProgressEl.textContent = `${answeredCount} di ${QUESTIONS.length} risposte`;

    if (answeredCount < QUESTIONS.length) {
      quizResultEl.hidden = true;
      return;
    }

    const total = QUESTIONS.reduce((sum, q) => sum + q.points[answers[q.id]], 0);
    let profile = "";
    let summary = "";

    if (total <= 30) {
      profile = "Ospite in affitto";
      summary = "Hai comprato l'hardware, ma quasi ogni funzione essenziale (banca, documenti, riparazioni, durata) dipende dal permesso dell'ecosistema commerciale. È esattamente la condizione descritta in Feudalesimo Tascabile.";
    } else if (total <= 70) {
      profile = "Possesso condizionato";
      summary = "Mantieni qualche margine di autonomia sul tuo dispositivo, ma restano vincoli importanti su servizi essenziali, durata software o riparazioni indipendenti.";
    } else {
      profile = "Controllo elevato";
      summary = "Disponi di un buon margine di libertà sul tuo hardware o hai già scelto strumenti indipendenti, anche se gran parte dei servizi italiani continua a spingere verso ecosistemi chiusi.";
    }

    resultProfileEl.textContent = profile;
    resultScoreEl.textContent = `${total}%`;
    resultBarEl.style.width = `${Math.max(total, 3)}%`;
    resultBarEl.style.background = total <= 30 ? "#D92D20" : total <= 70 ? "#0057FF" : "#0E7A47";
    resultTextEl.textContent = summary;
    quizResultEl.hidden = false;

    const shareUrl = window.location.href.split("#")[0];
    lastShareSummary = `Ho fatto il test di Feudalesimo Tascabile: il mio livello di possesso reale sullo smartphone è ${total}% ("${profile}"). Scopri perché riguarda tutti: ${shareUrl}`;
  }

  copyResultBtn.addEventListener("click", async () => {
    if (!lastShareSummary) return;
    try {
      await navigator.clipboard.writeText(lastShareSummary);
      copyResultStatus.textContent = "Risultato copiato negli appunti.";
    } catch {
      copyResultStatus.textContent = "Copia non consentita dal browser: seleziona il testo manualmente.";
    }
  });

  resetQuizBtn.addEventListener("click", () => {
    Object.keys(answers).forEach((k) => delete answers[k]);
    copyResultStatus.textContent = "";
    updateQuizUI();
  });

  // Privacy-friendly Share Links
  const copyPageBtn = document.getElementById("copyPageBtn");
  const copyPageStatus = document.getElementById("copyPageStatus");
  const pageUrl = encodeURIComponent(window.location.href.split("#")[0]);
  const pageTitle = encodeURIComponent("Feudalesimo Tascabile: chi possiede davvero il tuo smartphone?");

  document.getElementById("shareEmail").href =
    `mailto:?subject=${pageTitle}&body=${encodeURIComponent("Ti segnalo questa indagine italiana su smartphone, IT Wallet, banche e diritto alla riparazione:\n\n")}${pageUrl}`;
  document.getElementById("shareReddit").href =
    `https://www.reddit.com/submit?url=${pageUrl}&title=${pageTitle}`;
  document.getElementById("shareLinkedin").href =
    `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
  document.getElementById("shareMastodon").href =
    `https://mastodonshare.com/?text=${pageTitle}&url=${pageUrl}`;

  copyPageBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href.split("#")[0]);
      copyPageStatus.textContent = "Link copiato negli appunti.";
    } catch {
      copyPageStatus.textContent = "Copia manuale richiesta dal browser.";
    }
  });

  renderSimulator();
  updateQuizUI();
})();
