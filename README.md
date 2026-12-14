# Feudalesimo Tascabile: chi possiede davvero il tuo smartphone?

**L'illusione del possesso: lo compri, ma non ti appartiene mai.**

[![Licenza CC BY 4.0](https://img.shields.io/badge/Licenza-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/deed.it)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.23457810.svg)](https://doi.org/10.5281/zenodo.23457810)
[![Versione](https://img.shields.io/badge/Versione-2.0%20(Dicembre%202026)-0057FF.svg)](paper/paper.md)

---

### Leggi subito il progetto

- **Sito divulgativo interattivo (per tutti, zero gergo tecnico):**  
  [https://leopalamidessi.github.io/Feudalesimo-Tascabile-chi-possiede-davvero-il-tuo-smartphone/](https://leopalamidessi.github.io/Feudalesimo-Tascabile-chi-possiede-davvero-il-tuo-smartphone/)
- **Report completo impaginato (PDF, Versione 2.0):** [`paper/Feudalesimo-Tascabile-v2.0.pdf`](paper/Feudalesimo-Tascabile-v2.0.pdf)
- **Testo integrale in Markdown (Versione 2.0):** [`paper/paper.md`](paper/paper.md)

---

## Perché riguarda tutti (e non solo gli esperti di informatica)

Quando acquisti uno smartphone paghi per intero hardware e componenti, ma il controllo reale della macchina rimane ai produttori e ai gestori degli ecosistemi mobili:

1. **I tuoi documenti di Stato:** per attivare documenti digitali come la patente nell'**IT Wallet** (App IO), vengono eseguiti controlli tramite **Google Play Integrity** (o attestazioni Apple), escludendo chi usa sistemi operativi alternativi nonostante l'art. 68 del Codice dell'Amministrazione Digitale imponga la neutralità tecnologica, proprio alla vigilia della scadenza **eIDAS 2.0** del **24 dicembre 2026**.
2. **I tuoi soldi in banca:** quasi tutte le banche hanno eliminato i token hardware gratuiti spostando la verifica PSD2 sull'app mobile; se l'app rifiuta il tuo dispositivo, resti bloccato anche operando da PC.
3. **Il telefono "scaduto" in 3–4 anni:** anche se fino all'80% delle emissioni di CO₂ di uno smartphone nasce in fabbrica, i *bootloader* chiusi e i kernel proprietari impediscono di aggiornarlo quando finisce il supporto commerciale.
4. **Le riparazioni ostacolate:** il *parts pairing* lega via crittografia display, batterie e fotocamere alla scheda madre, disattivando funzioni anche con ricambi originali montati da tecnici indipendenti (un tema ora al centro del **D.Lgs. 176/2026**, che ha recepito in Italia la Direttiva UE 2024/1799 sul Diritto alla Riparazione).

---

## Struttura del repository

```text
.
├── README.md                              # Panoramica del progetto
├── LICENSE                                # Testo integrale CC BY 4.0
├── docs/                                  # Sito divulgativo statico (GitHub Pages)
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── Feudalesimo-Tascabile-v2.0.pdf     # Copia scaricabile dal sito
└── paper/
    ├── paper.md                           # Report completo v2.0 (Markdown pulito)
    ├── Feudalesimo-Tascabile-v2.0.pdf     # Report editoriale v2.0 (20 pagine)
    └── build/
        ├── paper_template.html            # Sorgente HTML + SVG + CSS stampa
        └── build_pdf.py                   # Script Python (Playwright) per rigenerare il PDF
```

### Come rigenerare il PDF in locale

```bash
pip install playwright
playwright install chromium
python paper/build/build_pdf.py
```

---

## Come contribuire

Questo progetto è aperto al contributo di sviluppatori, giuristi, riparatori indipendenti e cittadini:

- **Segnala un'app pubblica o bancaria italiana:** apri una *Issue* indicando nome dell'app, versione testata, comportamento su Android privo di GMS / bootloader sbloccato ed eventuale esistenza di un'alternativa completa via browser web.
- **Segnala correzioni o aggiornamenti normativi:** le *Pull Request* su [`paper/paper.md`](paper/paper.md) e sulla pagina in [`docs/`](docs/) sono benvenute.
- **Aiuta a diffondere:** condividi il sito divulgativo fuori dalle community strettamente tecniche.

---

## Citazione consigliata e licenza

> Palamidessi, L. (2026). *Feudalesimo Tascabile: chi possiede davvero il tuo smartphone? L'illusione del possesso: lo compri, ma non ti appartiene mai* (Versione 2.0). Zenodo. https://doi.org/10.5281/zenodo.23457810

Distribuito con licenza **Creative Commons Attribuzione 4.0 Internazionale (CC BY 4.0)** — vedi [`LICENSE`](LICENSE).  
Contatto autore: `leonardo.palamidessi@proton.me`
