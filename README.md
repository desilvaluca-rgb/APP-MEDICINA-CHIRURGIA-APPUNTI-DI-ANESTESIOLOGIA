# Prontuario di Anestesia, Rianimazione ed Emergenza

App web clinico-didattica sviluppata per la consultazione rapida degli **80 farmaci più utilizzati in emergenza, anestesia e rianimazione**, con calcolatori attivi bidirezionali `γ/kg/min ↔ mL/h`, calcolo automatico di **BSA / BMI / IBW / AdjBW** e bibliografia scientifica verificata su **PubMed / Europe PMC**.

## Funzionalità principali
- **Accesso protetto da password** (verifica SHA-256 lato client, con blocco rapido in un clic).
- **80 schede farmacologiche complete** in italiano:
  - Classe farmacologica e meccanismo d'azione sintetico
  - Indicazioni principali e secondarie
  - Dosaggi specifici per patologia e vie di somministrazione (`EV`, `IM`, `SC`, `IN`, `IO`, `OS`, `Inalatoria`, `Intratecale`, `Epidurale`, `Transdermica`, `Infusione continua`)
  - Controindicazioni ed effetti collaterali principali
  - **1 articolo scientifico reale di riferimento per farmaco** con PMID, autori, rivista e link diretto a PubMed
- **Barra antropometrica paziente persistente**: inserendo peso (kg), altezza (cm) e sesso calcola in tempo reale **BSA Mosteller**, **BSA DuBois**, **BMI**, **Peso Ideale (IBW Devine)** e **Peso Corretto (AdjBW)**.
- **Calcolatore attivo bidirezionale di infusione continua (`γ/kg/min ↔ mL/h`)**:
  - Presente in ogni farmaco somministrabile in pompa siringa (con diluizioni standard preimpostate o personalizzabili) + **Calcolatore Universale** nella barra superiore.
  - Tabella di conversione dinamica generata automaticamente per il peso, la BSA e la diluizione scelti.
- **Filtri clinici rapidi**: `BP--`, `BP++`, `Ino++`, `Arrh`, `Anestesia`, `Analgesia`, `Miorilassanti & Antidoti`, `Coagulazione`, `Emergenza`, `⚡ Infusione γ/kg/min` + ricerca istantanea per nome farmaco o patologia.

## Uso locale o via GitHub Pages
- Può essere aperta direttamente aprendo `index.html` nel browser oppure pubblicata tramite **GitHub Pages**.
- **Nota sulla privacy GitHub Pages**: sui piani GitHub Free, GitHub Pages pubblica solo repository *pubbliche* (per repository *private* richiede GitHub Pro/Team). La schermata password SHA-256 protegge comunque l'accesso all'interfaccia web.

> **Disclaimer clinico:** Strumento di consultazione rapida e studio personale. Verificare sempre dosaggi, diluizioni, compatibilità di linea e linee guida/RCP vigenti prima della somministrazione clinica.
