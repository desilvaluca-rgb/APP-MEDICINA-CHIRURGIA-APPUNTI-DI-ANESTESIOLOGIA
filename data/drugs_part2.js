// Prontuario Anestesia, Rianimazione ed Emergenza — Parte 2 (Farmaci 41-80: I - V)
window.DRUGS_PART2 = [
  {
    id: "isoproterenolo",
    name: "Isoproterenolo (Isoprenalina)",
    intlName: "Isoproterenol / Isoprenaline",
    drugClass: "Catecolamina sintetica — Agonista puro β1 e β2 adrenergico (cronotropo/inotropo positivo, vasodilatatore)",
    tags: ["Ino++", "Arrh", "Emergenza"],
    summary: "Potentissimo stimolante β1 (aumenta frequenza, conduzione AV e contrattilità) e β2 (vasodilatazione periferica e broncodilatazione); riduce le resistenze vascolari periferiche (può abbassare la PA diastolica).",
    indicationsMain: ["Bradicardia sintomatica severa / Blocco AV completo in attesa di pacing transvenoso", "Torsione di Punta bradicardia-dipendente (acquisita, non congenita) per accelerare la FC >90–100 bpm"],
    indicationsSecondary: ["Cuore denervato post-trapianto cardiaco con bradicardia", "Sindrome di Brugada in tempesta elettrica (off-label)"],
    dosing: [
      { pathology: "Bradicardia severa / Blocco AV / Torsione di Punta", route: "Infusione EV", dose: "2–10 mcg/min (oppure 0,02–0,1 mcg/kg/min) EV titolando su FC target (evitare boli rapidi)" }
    ],
    contraindications: ["Cardiopatia ischemica acuta / IMA (aumenta enormemente il consumo miocardico di O2)", "Tachiaritmie", "Intossicazione digitalica", "Stenosi aortica severa"],
    sideEffects: ["Tachicardia severa e aritmie ventricolari (FV/TV)", "Ischemia miocardica / angina", "Ipotensione (vasodilatazione β2)", "Tremore, agitazione, ipokaliemia"],
    infusion: { unit: "mcg/kg/min", min: 0.01, max: 0.15, defaultDose: 0.02, dilutions: [{ label: "1 mg in 50 mL (20 mcg/mL)", mg: 1, ml: 50 }, { label: "2 mg in 50 mL (40 mcg/mL)", mg: 2, ml: 50 }], steps: [0.01, 0.02, 0.05, 0.08, 0.1] }
  },
  {
    id: "isosorbide_dinitrato",
    name: "Isosorbide Dinitrato",
    intlName: "Isosorbide Dinitrate",
    drugClass: "Vasodilatatore nitrato organico (prevalente venodilatazione e vasodilatazione coronarica)",
    tags: ["BP--"],
    summary: "Rilascia ossido nitrico (NO) nella muscolatura liscia vascolare riducendo precarico ventricolare, pressione di incuneamento polmonare e consumo miocardico di ossigeno.",
    indicationsMain: ["Edema polmonare acuto cardiogeno (con PAS >100–110 mmHg)", "Angina instabile / Sindrome coronarica acuta con dolore persistente o ipertensione", "Scompenso cardiaco acuto ipertensivo"],
    indicationsSecondary: ["Crisi ipertensiva con ischemia miocardica"],
    dosing: [
      { pathology: "Edema polmonare acuto / SCA", route: "Infusione EV", dose: "Inizio 1–2 mg/h EV, titolando fino a 8–10 mg/h (max 15–20 mg/h) mantenendo PAS >95–100 mmHg" },
      { pathology: "Boli rapidi in EPA ipertensivo", route: "EV / Sublinguale", dose: "Boli 1–3 mg EV ogni 3–5 min (o 5 mg sublinguale)" }
    ],
    contraindications: ["Assunzione recente di inibitori PDE-5 (sildenafil/vardenafil <24h, tadalafil <48h — rischio shock fatale!)", "Ipotensione (PAS <90 mmHg)", "Infarto del ventricolo destro", "Stenosi aortica severa / tamponamento cardiaco", "Ipertensione endocranica"],
    sideEffects: ["Ipotensione severa e tachicardia riflessa", "Cefalea pulsante", "Tolleranza (tachifilassi) dopo 24–48h di infusione continua", "Metaemoglobinemia (rara ad alte dosi)"],
    infusion: { unit: "mg/h", min: 1, max: 15, defaultDose: 2, dilutions: [{ label: "50 mg in 50 mL (1 mg/mL)", mg: 50, ml: 50 }, { label: "25 mg in 50 mL (0,5 mg/mL)", mg: 25, ml: 50 }], steps: [1, 2, 4, 6, 8, 10] }
  },
  {
    id: "ketamina",
    name: "Ketamina",
    intlName: "Ketamine Hydrochloride",
    drugClass: "Anestetico dissociativo — Antagonista non competitivo dei recettori NMDA",
    tags: ["Anestesia", "Analgesia", "Emergenza"],
    summary: "Induce anestesia dissociativa con potente analgesia, mantenimento dei riflessi delle vie aeree, broncodilatazione e stimolazione simpatica (supporto di PA e FC).",
    indicationsMain: ["Induzione anestesia / RSI in pazienti ipotesi, shockati, traumatizzati o con broncospasmo grave", "Sedazione procedurale d'emergenza (riduzione fratture, cardioversione)", "Analgesia sub-dissociativa (opioid-sparing) e dolore acuto severo"],
    indicationsSecondary: ["Stato asmatico refrattario", "Stato epilettico super-refrattario", "Depressione/agitazione acuta severa (IM)"],
    dosing: [
      { pathology: "Induzione anestesia / RSI", route: "EV / IM", dose: "EV: 1–2 mg/kg (0,5–1 mg/kg in shock profondo catecolamino-depleto); IM: 4–6 mg/kg" },
      { pathology: "Analgesia sub-dissociativa", route: "EV / IN", dose: "EV: 0,15–0,3 mg/kg in 10–15 min, poi infusione 0,1–0,3 mg/kg/h; Intranasale (IN): 0,5–1 mg/kg" },
      { pathology: "Sedazione in ICU / Stato asmatico / Stato epilettico", route: "Infusione EV", dose: "0,5–2 mg/kg/h (8–33 mcg/kg/min) EV continua" }
    ],
    contraindications: ["Ipertensione arteriosa severa non controllata / preeclampsia grave", "Dissezione aortica o coronaropatia instabile severa (relativa)", "Psicosi attiva / schizofrenia (relativa)", "Età <3 mesi"],
    sideEffects: ["Reazioni di risveglio (allucinazioni, incubi — prevenibili con piccola dose di midazolam/propofol)", "Ipersalivazione (scialorrea)", "Tachicardia e ipertensione", "Laringospasmo (raro)", "Nistagmo"],
    infusion: { unit: "mcg/kg/min", min: 2, max: 35, defaultDose: 10, dilutions: [{ label: "250 mg in 50 mL (5000 mcg/mL)", mg: 250, ml: 50 }, { label: "100 mg in 50 mL (2000 mcg/mL)", mg: 100, ml: 50 }], steps: [2, 5, 10, 15, 20, 30] }
  },
  {
    id: "labetalolo",
    name: "Labetalolo",
    intlName: "Labetalol Hydrochloride",
    drugClass: "Antipertensivo — Bloccante combinato α1 e β-adrenergico non selettivo (rapporto β:α ≈ 7:1 EV)",
    tags: ["BP--"],
    summary: "Abbassa rapidamente la pressione arteriosa riducendo le resistenze periferiche senza indurre tachicardia riflessa e preservando la perfusione cerebrale e utero-placentare.",
    indicationsMain: ["Emergenze ipertensive (ictus ischemico/emorragico, encefalopatia ipertensiva)", "Preeclampsia grave / Eclampsia (farmaco di prima scelta in gravidanza)", "Dissezione aortica acuta"],
    indicationsSecondary: ["Ipertensione perioperatoria (neurochirurgia, chirurgia vascolare)"],
    dosing: [
      { pathology: "Emergenza ipertensiva / Ictus / Preeclampsia (boli)", route: "EV", dose: "10–20 mg EV in 2 min; ripetibile raddoppiando (20–40–80 mg) ogni 10 min fino a target (max cumulativo 300 mg)" },
      { pathology: "Controllo continuo in ICU / Sala", route: "Infusione EV", dose: "0,5–2 mg/min (30–120 mg/h) EV titolando su PA e FC" }
    ],
    contraindications: ["Asma bronchiale / BPCO con broncospasmo attivo", "Bradicardia severa (<50 bpm) o blocco AV 2°–3° grado", "Shock cardiogeno / scompenso cardiaco acuto scompensato"],
    sideEffects: ["Ipotensione ortostatica", "Bradicardia e blocco AV", "Broncospasmo", "Parestesie del cuoio capelluto", "Epatotossicità (rara)"],
    infusion: { unit: "mg/h", min: 15, max: 120, defaultDose: 30, dilutions: [{ label: "100 mg in 50 mL (2 mg/mL)", mg: 100, ml: 50 }, { label: "200 mg in 50 mL (4 mg/mL)", mg: 200, ml: 50 }], steps: [15, 30, 60, 90, 120] }
  },
  {
    id: "levosimendan",
    name: "Levosimendan",
    intlName: "Levosimendan",
    drugClass: "Inodilatatore — Sensibilizzatore al calcio (troponina C) e attivatore canali K+-ATP",
    tags: ["Ino++", "BP--"],
    summary: "Aumenta la contrattilità miocardica senza incrementare il calcio intracellulare né il consumo di O2, inducendo al contempo vasodilatazione sistemica e polmonare; il metabolita attivo OR-1896 dura 7–10 giorni.",
    indicationsMain: ["Scompenso cardiaco acuto severo a bassa gittata (specie in pazienti già in terapia con β-bloccanti)", "Shock cardiogeno in associazione a vasopressori"],
    indicationsSecondary: ["Svezzamento difficile da circolazione extracorporea (CEC) o da VA-ECMO", "Ipertensione polmonare con disfunzione ventricolare destra"],
    dosing: [
      { pathology: "Scompenso cardiaco acuto / Shock cardiogeno", route: "Infusione EV (24h)", dose: "Infusione continua 0,05–0,2 mcg/kg/min per 24 ore (generalmente SENZA bolo iniziale per evitare ipotensione severa; bolo 6–12 mcg/kg in 10 min solo se PAS >100 mmHg)" }
    ],
    contraindications: ["Ipotensione severa (PAS <90 mmHg non supportata da vasopressori) e tachicardia marcata", "Ostruzione meccanica significativa del riempimento o efflusso ventricolare", "Insufficienza renale severa (ClCr <30 mL/min) o epatica grave", "Storia di Torsione di Punta"],
    sideEffects: ["Ipotensione (spesso richiede noradrenalina associata)", "Fibrillazione atriale e tachiaritmie ventricolari", "Ipokaliemia (correggere K+ prima dell'infusione)", "Cefalea"],
    infusion: { unit: "mcg/kg/min", min: 0.05, max: 0.2, defaultDose: 0.1, dilutions: [{ label: "12,5 mg in 50 mL G5% (250 mcg/mL)", mg: 12.5, ml: 50 }, { label: "12,5 mg in 250 mL G5% (50 mcg/mL)", mg: 12.5, ml: 250 }], steps: [0.05, 0.075, 0.1, 0.15, 0.2] }
  },
  {
    id: "lidocaina",
    name: "Lidocaina",
    intlName: "Lidocaine Hydrochloride",
    drugClass: "Anestetico locale amidico / Antiaritmico Classe IB (bloccante canali Na+)",
    tags: ["Arrh", "Anestesia", "Analgesia"],
    summary: "Anestetico locale a rapido onset e durata intermedia; per via sistemica è un antiaritmico ventricolare (alternativa all'amiodarone) e un adiuvante analgesico antinfiammatorio perioperatorio.",
    indicationsMain: ["Arresto cardiaco da FV/TV senza polso (alternativa all'amiodarone) e TV stabile", "Anestesia locale, infiltrazione, blocchi nervosi periferici e neurassiali", "Attenuazione riflessi delle vie aeree all'intubazione"],
    indicationsSecondary: ["Analgesia multimodale EV in chirurgia addominale maggiore", "Riduzione dolore da iniezione di propofol (20–40 mg EV)"],
    dosing: [
      { pathology: "Arresto cardiaco (FV/TV senza polso) / TV stabile", route: "EV / IO", dose: "1–1,5 mg/kg EV/IO in bolo (ripetibile 0,5–0,75 mg/kg ogni 5–10 min, max 3 mg/kg), poi infusione 1–4 mg/min (20–50 mcg/kg/min)" },
      { pathology: "Analgesia perioperatoria EV", route: "EV / Infusione", dose: "Bolo 1–1,5 mg/kg EV, poi infusione 1–2 mg/kg/h (monitorare segni di tossicità LAST)" },
      { pathology: "Anestesia locale / Infiltrazione", route: "SC / Perineurale", dose: "Dose max senza adrenalina: 4,5 mg/kg (max 300 mg); con adrenalina: 7 mg/kg (max 500 mg)" }
    ],
    contraindications: ["Blocco AV 2°–3° grado o bradicardia severa senza pacemaker", "Sindrome di Adams-Stokes / WPW", "Ipersensibilità agli anestetici locali amidici"],
    sideEffects: ["Tossicità sistemica da anestetici locali (LAST): gusto metallico, parestesie periorali, acufeni → convulsioni → arresto cardiaco (Antidoto: Emulsione Lipidica 20%!)", "Bradicardia, ipotensione", "Sonnolenza/confusione"],
    infusion: { unit: "mcg/kg/min", min: 15, max: 50, defaultDose: 30, dilutions: [{ label: "1000 mg (1 g) in 50 mL (20 mg/mL)", mg: 1000, ml: 50 }, { label: "1000 mg in 250 mL (4 mg/mL)", mg: 1000, ml: 250 }], steps: [15, 20, 30, 40, 50] }
  },
  {
    id: "lorazepam",
    name: "Lorazepam",
    intlName: "Lorazepam",
    drugClass: "Benzodiazepina a durata d'azione intermedia — Agonista allosterico GABA-A",
    tags: ["Anestesia", "Emergenza"],
    summary: "Potente anticonvulsivante e ansiolitico con passaggio cerebrale relativamente lento ma lunga persistenza nel SNC (ideale nello stato epilettico); metabolizzato per glucuronazione (sicuro in epatopatia lieve).",
    indicationsMain: ["Stato epilettico convulsivo (farmaco di prima scelta EV)", "Agitazione psicomotoria acuta e sindrome da astinenza alcolica (delirium tremens)"],
    indicationsSecondary: ["Premedicazione ansiolitica pre-operatoria", "Catatonia"],
    dosing: [
      { pathology: "Stato epilettico (1ª linea EV)", route: "EV", dose: "0,1 mg/kg EV (tipicamente 4 mg EV lenta in 2 min); ripetibile 1 volta dopo 5–10 min se la crisi persiste (max 8 mg)" },
      { pathology: "Agitazione acuta / Astinenza alcolica", route: "EV / IM / OS", dose: "1–2 mg EV/IM/OS ripetibili ogni 1–4 ore secondo scala CIWA-Ar" }
    ],
    contraindications: ["Insufficienza respiratoria acuta grave senza ventilazione", "Miastenia gravis", "Sindrome delle apnee notturne grave", "Glaucoma acuto ad angolo chiuso"],
    sideEffects: ["Depressione respiratoria (specie con oppioidi; antidoto: Flumazenil)", "Sedazione prolungata e delirium in ICU", "Ipotensione", "Acidosi lattica da glicole propilenico in infusioni prolungate ad alte dosi"],
    infusion: null
  },
  {
    id: "magnesio_solfato",
    name: "Magnesio Solfato (MgSO4)",
    intlName: "Magnesium Sulfate",
    drugClass: "Elettrolita / Antiaritmico / Anticonvulsivante ostetrico / Broncodilatatore",
    tags: ["Arrh", "Emergenza"],
    summary: "Catione essenziale che stabilizza le membrane miocardiche e neuronali, antagonizza il calcio nei canali vascolari/bronchiali e previene le convulsioni eclamptiche.",
    indicationsMain: ["Torsione di Punta (farmaco di prima scelta anche con magnesiemia normale!)", "Eclampsia e profilassi convulsioni in preeclampsia grave", "Asma acuto grave refrattario", "Ipomagnesiemia severa"],
    indicationsSecondary: ["Adiuvante analgesico/miorilassante intraoperatorio", "Controllo risposta adrenergica in feocromocitoma"],
    dosing: [
      { pathology: "Torsione di Punta", route: "EV", dose: "2 g EV (in 10–15 min se polso presente; in 1–2 min se senza polso), seguiti eventualmente da infusione 0,5–1 g/h" },
      { pathology: "Eclampsia / Preeclampsia grave", route: "EV / Infusione", dose: "Carico 4–6 g EV in 15–20 min, seguito da infusione 1–2 g/h per 24h dopo il parto (monitorare riflessi patellari, FR e diuresi)" },
      { pathology: "Asma acuto grave refrattario", route: "EV", dose: "2 g EV in 20 minuti in singola somministrazione" }
    ],
    contraindications: ["Blocco AV di 2°–3° grado", "Miastenia gravis (peggiora gravemente la debolezza!)", "Insufficienza renale severa anurica (rischio accumulo e tossicità — ridurre dose e monitorare Mg2+)"],
    sideEffects: ["Tossicità da ipermagnesiemia: perdita riflessi osteotendinei → ipotensione/bradicardia → paralisi respiratoria → arresto cardiaco (Antidoto: Calcio Gluconato 10% 1–2 g EV!)", "Flushing e senso di calore", "Potenziamento dei miorilassanti"],
    infusion: { unit: "mg/h", min: 500, max: 2000, defaultDose: 1000, dilutions: [{ label: "10 g (10000 mg) in 50 mL (200 mg/mL)", mg: 10000, ml: 50 }, { label: "20 g in 500 mL (40 mg/mL)", mg: 20000, ml: 500 }], steps: [500, 1000, 1500, 2000] }
  },
  {
    id: "mannitolo",
    name: "Mannitolo 18% / 20%",
    intlName: "Mannitol 20%",
    drugClass: "Diuretico osmotico — Agente iperosmolare",
    tags: ["Emergenza"],
    summary: "Richiama acqua dal parenchima cerebrale al compartimento intravascolare riducendo rapidamente la pressione intracranica (PIC) e migliorando la reologia ematica.",
    indicationsMain: ["Ipertensione endocranica acuta (PIC >20–22 mmHg) ed erniazione cerebrale imminente", "Riduzione volume cerebrale in neurochirurgia"],
    indicationsSecondary: ["Glaucoma acuto ad angolo chiuso (riduzione pressione intraoculare)", "Diuresi forzata in rabdomiolisi (uso selettivo)"],
    dosing: [
      { pathology: "Ipertensione endocranica acuta / Erniazione", route: "EV (con filtro in linea)", dose: "0,25–1 g/kg EV in 15–20 min (es. 100–250 mL di Mannitolo 20%); ripetibile ogni 4–6h mantenendo osmolarità sierica <320 mOsm/L e osmolal gap <20" }
    ],
    contraindications: ["Anuria da insufficienza renale acuta conclamata", "Edema polmonare acuto / scompenso cardiaco grave", "Ipovolemia/ipotensione severa (preferire salina ipertonica!)", "Emorragia intracranica attiva (eccetto durante craniotomia)"],
    sideEffects: ["Ipovolemia e ipotensione (da diuresi osmotica — reintegrare liquidi)", "Ipernatriemia / squilibri elettrolitici", "Nefrotossicità osmotica (se osmolarità >320 mOsm/L)", "Edema cerebrale di rimbalzo", "Cristallizzazione a basse temperature (usare filtro!)"],
    infusion: null
  },
  {
    id: "metilprednisolone",
    name: "Metilprednisolone",
    intlName: "Methylprednisolone Sodium Succinate",
    drugClass: "Corticosteroide sintetico a durata intermedia",
    tags: ["Emergenza"],
    summary: "Glucocorticoide con elevata attività antinfiammatoria e minima ritenzione sodica; riduce infiammazione bronchiale, edema tissutale e cascata citochinica.",
    indicationsMain: ["Asma acuto grave e BPCO riacutizzata", "Reazioni allergiche severe / anafilassi (terapia adiuvante)", "ARDS severa precoce / polmonite severa / tempesta citochinica (secondo protocolli)"],
    indicationsSecondary: ["Crisi autoimmune acuta (vasculiti, rigetto acuto di trapianto — boli ad alte dosi)", "Edema midollare/cerebrale"],
    dosing: [
      { pathology: "Asma acuto grave / BPCO / Anafilassi (adiuvante)", route: "EV / IM", dose: "40–80 mg EV (1–2 mg/kg) seguiti da 40 mg EV ogni 8–12 ore" },
      { pathology: "Boli immunosoppressivi (rigetto / vasculiti severe)", route: "EV lenta", dose: "500–1000 mg EV in 30–60 min/die per 3 giorni (monitorare ECG per rischio bradicardia/aritmie)" }
    ],
    contraindications: ["Infezioni micotiche sistemiche non controllate", "Ipersensibilità nota"],
    sideEffects: ["Iperglicemia", "Ipertensione e ritenzione idrica", "Ulcera gastrica / sanguinamento GI", "Miopatia da steroidi in ICU", "Bradicardia o aritmie durante boli rapidi ad alte dosi", "Aumento rischio infezioni"],
    infusion: null
  },
  {
    id: "metoprololo",
    name: "Metoprololo",
    intlName: "Metoprolol Tartrate",
    drugClass: "Beta-bloccante β1-selettivo (Antiaritmico Classe II)",
    tags: ["Arrh", "BP--"],
    summary: "Riduce frequenza cardiaca, contrattilità, conduzione AV e consumo miocardico di ossigeno; cardine nel controllo della frequenza in FA/flutter e nella sindrome coronarica acuta stabile.",
    indicationsMain: ["Controllo della frequenza ventricolare in fibrillazione atriale / flutter atriale / TPSV", "Sindrome coronarica acuta (IMA) emodinamicamente stabile senza segni di scompenso", "Ipertensione e tachicardia perioperatoria"],
    indicationsSecondary: ["Dissezione aortica acuta", "Tempesta tiroidea"],
    dosing: [
      { pathology: "FA ad alta risposta ventricolare / Tachicardia acuta", route: "EV", dose: "2,5–5 mg EV lenta (in 2 min); ripetibile ogni 5 min fino a un massimo di 15 mg totali, monitorando PA e ECG" },
      { pathology: "Mantenimento orale", route: "OS", dose: "25–100 mg OS ogni 12 ore" }
    ],
    contraindications: ["Shock cardiogeno / scompenso cardiaco acuto con bassa gittata", "Bradicardia (<50–55 bpm) o blocco AV 2°–3° grado", "PAS <95–100 mmHg", "Asma bronchiale grave attivo", "FA pre-eccitata (WPW)"],
    sideEffects: ["Ipotensione", "Bradicardia e blocco AV", "Scompenso cardiaco acuto", "Broncospasmo (ad alte dosi perdita di selettività β1)"],
    infusion: null
  },
  {
    id: "midazolam",
    name: "Midazolam",
    intlName: "Midazolam Hydrochloride",
    drugClass: "Benzodiazepina idrosolubile a breve durata — Agonista GABA-A",
    tags: ["Anestesia", "Emergenza"],
    summary: "Benzodiazepina ad onset rapido (1–3 min EV) con spiccata azione ansiolitica, amnesica anterograda, sedativa e anticonvulsivante; somministrabile per molteplici vie (EV, IM, IN, buccale).",
    indicationsMain: ["Stato epilettico (1ª scelta IM/IN se manca accesso EV — studio RAMPART)", "Premedicazione ansiolitica e sedazione procedurale", "Co-induzione anestesia generale e sedazione in ICU"],
    indicationsSecondary: ["Agitazione acuta severa", "Sedazione palliativa"],
    dosing: [
      { pathology: "Stato epilettico (senza accesso EV)", route: "IM / IN / Buccale", dose: "Adulto: 10 mg IM (5 mg se <40 kg); Pediatrico: 0,2 mg/kg IM o IN/buccale (max 10 mg)" },
      { pathology: "Premedicazione / Sedazione procedurale", route: "EV", dose: "1–2 mg EV lenta (0,02–0,05 mg/kg; nell'anziano 0,5–1 mg), titolando ogni 2–3 min" },
      { pathology: "Induzione anestesia", route: "EV", dose: "0,15–0,3 mg/kg EV" },
      { pathology: "Sedazione continua in ICU", route: "Infusione EV", dose: "0,02–0,1 mg/kg/h (circa 1–7 mg/h) — attenzione all'accumulo in insufficienza renale/epatica!" }
    ],
    contraindications: ["Depressione respiratoria grave senza supporto ventilatorio", "Miastenia gravis", "Shock / ipotensione severa (ridurre drasticamente la dose)"],
    sideEffects: ["Depressione respiratoria e apnea (specie con oppioidi; antidoto: Flumazenil)", "Ipotensione", "Delirium in Terapia Intensiva", "Accumulo del metabolita attivo α-idrossimidazolam nell'insufficienza renale", "Agitazione paradossa (rara)"],
    infusion: { unit: "mg/h", min: 1, max: 15, defaultDose: 3, dilutions: [{ label: "50 mg in 50 mL (1 mg/mL)", mg: 50, ml: 50 }, { label: "100 mg in 50 mL (2 mg/mL)", mg: 100, ml: 50 }], steps: [1, 2, 3, 5, 8, 10] }
  },
  {
    id: "milrinone",
    name: "Milrinone",
    intlName: "Milrinone Lactate",
    drugClass: "Inodilatatore — Inibitore selettivo della fosfodiesterasi-3 (PDE-3)",
    tags: ["Ino++", "BP--"],
    summary: "Aumenta l'cAMP intracellulare indipendentemente dai recettori β-adrenergici, producendo effetto inotropo positivo, lusitropo positivo e marcata vasodilatazione polmonare e sistemica.",
    indicationsMain: ["Scompenso cardiaco acuto a bassa gittata (ideale in pazienti in terapia con β-bloccanti)", "Disfunzione ventricolare destra e ipertensione polmonare acuta (post-cardiochirurgia)"],
    indicationsSecondary: ["Shock cardiogeno (spesso associato a noradrenalina)", "Vasospasmo cerebrale refrattario post-ESA (off-label)"],
    dosing: [
      { pathology: "Bassa gittata / Disfunzione VD / Ipertensione polmonare", route: "Infusione EV", dose: "Infusione 0,25–0,75 mcg/kg/min (evitare il bolo di 50 mcg/kg nei pazienti ipotesi! Ridurre del 50% in insufficienza renale — eliminazione renale 80%)" }
    ],
    contraindications: ["Ipotensione severa non supportata da vasopressori", "Stenosi aortica o subaortica ipertrofica severa", "Cardiomiopatia ostruttiva"],
    sideEffects: ["Ipotensione sistemica (frequente — spesso associare noradrenalina)", "Tachiaritmie ventricolari e fibrillazione atriale", "Accumulo in insufficienza renale (emivita prolungata)", "Trombocitopenia (rara)"],
    infusion: { unit: "mcg/kg/min", min: 0.125, max: 0.75, defaultDose: 0.375, dilutions: [{ label: "10 mg in 50 mL (200 mcg/mL)", mg: 10, ml: 50 }, { label: "20 mg in 100 mL (200 mcg/mL)", mg: 20, ml: 100 }], steps: [0.125, 0.25, 0.375, 0.5, 0.75] }
  },
  {
    id: "morfina",
    name: "Morfina",
    intlName: "Morphine Sulfate / Hydrochloride",
    drugClass: "Analgesico oppioide naturale — Agonista puro dei recettori μ-oppioidi",
    tags: ["Analgesia", "Emergenza"],
    summary: "Oppioide di riferimento per il dolore acuto severo; possiede anche un lieve effetto venodilatatore e ansiolitico. Metabolizzata nel fegato in M6G (attivo, si accumula nell'insufficienza renale!).",
    indicationsMain: ["Dolore acuto severo (post-operatorio, trauma, infarto miocardico refrattario a nitrati)", "Dispnea grave refrattaria (cure palliative / edema polmonare selezionato)"],
    indicationsSecondary: ["Analgesia intratecale/epidurale post-operatoria (lunga durata 12–24h)"],
    dosing: [
      { pathology: "Dolore acuto severo (titolazione EV)", route: "EV", dose: "2–3 mg EV ogni 5–10 min fino a controllo del dolore (tipicamente 0,05–0,1 mg/kg); ridurre del 50% nell'anziano e nell'IRC" },
      { pathology: "Dolore acuto senza accesso EV", route: "SC / IM", dose: "5–10 mg SC o IM ogni 4 ore" },
      { pathology: "PCA (Patient-Controlled Analgesia)", route: "EV (PCA)", dose: "Bolo 1 mg, lockout 6–10 min, senza infusione basale nel paziente opioid-naive" },
      { pathology: "Analgesia intratecale (spinale)", route: "Intratecale", dose: "100–200 mcg (0,1–0,2 mg) intratecali (monitorare FR/SpO2 per 24h!)" }
    ],
    contraindications: ["Depressione respiratoria acuta senza ventilazione", "Ileo paralitico / addome acuto non diagnosticato", "Insufficienza renale severa (preferire fentanil/idromorfone per accumulo di M6G)", "Asma acuto grave"],
    sideEffects: ["Depressione respiratoria (antidoto: Naloxone)", "Ipotensione e prurito (liberazione di istamina)", "Nausea, vomito, stipsi, ritenzione urinaria", "Miosi, sedazione, delirium"],
    infusion: { unit: "mg/h", min: 0.5, max: 10, defaultDose: 2, dilutions: [{ label: "50 mg in 50 mL (1 mg/mL)", mg: 50, ml: 50 }], steps: [0.5, 1, 2, 3, 5, 8] }
  },
  {
    id: "naloxone",
    name: "Naloxone",
    intlName: "Naloxone Hydrochloride",
    drugClass: "Antidoto — Antagonista puro competitivo dei recettori oppioidi (μ, κ, δ)",
    tags: ["Miorilassanti", "Emergenza"],
    summary: "Spiazza istantaneamente gli oppioidi dai recettori revertendo depressione respiratoria e coma in 1–2 min EV; emivita breve (30–60 min), spesso inferiore all'oppioide ingerito (rischio ri-narcotizzazione!).",
    indicationsMain: ["Overdose da oppioidi (eroina, fentanil, metadone, morfina) con depressione respiratoria", "Reversal di depressione respiratoria post-operatoria da oppioidi"],
    indicationsSecondary: ["Prurito severo da oppioidi neurassiali (microdosi)"],
    dosing: [
      { pathology: "Depressione respiratoria post-operatoria (titolazione)", route: "EV", dose: "0,04–0,1 mg (40–100 mcg) EV ogni 2–3 min fino a ripristino della respirazione senza scatenare dolore/astinenza" },
      { pathology: "Overdose severa / Apnea", route: "EV / IM / IN", dose: "EV: 0,4–2 mg ripetibili ogni 2–3 min (fino a 10 mg per fentanil/sintetici); IM: 0,4–0,8 mg; Intranasale (IN): 2–4 mg spray" },
      { pathology: "Infusione continua (overdose da metadone/oppioidi a lunga durata)", route: "Infusione EV", dose: "2/3 della dose efficace di risveglio per ora (tipicamente 0,2–0,6 mg/h)" }
    ],
    contraindications: ["Nessuna controindicazione assoluta in apnea da oppioidi (cautela nei pazienti dipendenti: titolare a basse dosi per evitare sindrome d'astinenza acuta violenta)"],
    sideEffects: ["Sindrome da astinenza acuta (agitazione, vomito, tachicardia, ipertensione)", "Dolore severo improvviso nel post-operatorio", "Edema polmonare non cardiogeno da scarica adrenergica (raro)", "Ri-sedazione dopo 30–60 min"],
    infusion: null
  },
  {
    id: "nicardipina",
    name: "Nicardipina",
    intlName: "Nicardipine Hydrochloride",
    drugClass: "Antipertensivo — Calcio-antagonista diidropiridinico arteriolare EV",
    tags: ["BP--"],
    summary: "Potente vasodilatatore arteriolare con effetto neutro sulla conduzione AV e buona preservazione del flusso cerebrale e coronarico; prima scelta nelle emergenze ipertensive neurologiche.",
    indicationsMain: ["Emergenze ipertensive (ictus emorragico/ischemico, emorragia subaracnoidea, encefalopatia ipertensiva)", "Ipertensione perioperatoria severa", "Preeclampsia severa"],
    indicationsSecondary: ["Dissezione aortica acuta (sempre DOPO controllo della FC con β-bloccante)"],
    dosing: [
      { pathology: "Emergenza ipertensiva / Ictus", route: "Infusione EV", dose: "Inizio 5 mg/h EV; aumentare di 2,5 mg/h ogni 5–15 min fino a target (max 15 mg/h); una volta a target ridurre a 3 mg/h di mantenimento" }
    ],
    contraindications: ["Stenosi aortica severa", "Ipotensione", "Angina instabile / IMA acuto (se usata senza β-bloccante per tachicardia riflessa)"],
    sideEffects: ["Ipotensione", "Tachicardia riflessa", "Cefalea e flushing", "Flebite (cambiare sede venosa periferica ogni 12h o usare CVC)"],
    infusion: { unit: "mg/h", min: 2.5, max: 15, defaultDose: 5, dilutions: [{ label: "25 mg in 50 mL (0,5 mg/mL)", mg: 25, ml: 50 }, { label: "50 mg in 50 mL (1 mg/mL)", mg: 50, ml: 50 }], steps: [2.5, 5, 7.5, 10, 12.5, 15] }
  },
  {
    id: "nitroglicerina",
    name: "Nitroglicerina (Trinitrina)",
    intlName: "Nitroglycerin (Glyceryl Trinitrate)",
    drugClass: "Vasodilatatore nitrato organico (venodilatatore a basse dosi, arteriolare a dosi elevate)",
    tags: ["BP--", "Emergenza"],
    summary: "Donatore di ossido nitrico ad onset rapidissimo (1–2 min EV) ed emivita brevissima (3–5 min); abbatte rapidamente il precarico e la congestione polmonare nell'edema polmonare acuto.",
    indicationsMain: ["Edema polmonare acuto cardiogeno (EPA — soprattutto con ipertensione)", "Angina instabile / Sindrome coronarica acuta con dolore ischemico o ipertensione", "Ipertensione perioperatoria (cardiochirurgia)"],
    indicationsSecondary: ["Rilassamento uterino d'emergenza (boli 50–100 mcg EV)", "Ipotensione controllata intraoperatoria"],
    dosing: [
      { pathology: "SCA / Ipertensione / Scompenso", route: "Infusione EV", dose: "Inizio 5–10 mcg/min (0,1–0,2 mcg/kg/min), aumentando ogni 3–5 min fino a 100–200 mcg/min (max 3–5 mcg/kg/min)" },
      { pathology: "Edema polmonare acuto ipertensivo severo (SCAPE)", route: "EV / Sublinguale", dose: "Spray sublinguale 400 mcg × 1–3; in SCAPE severo: boli EV 400–800 mcg seguiti da infusione 100–200 mcg/min" },
      { pathology: "Rilassamento uterino acuto (ostetricia)", route: "EV", dose: "50–100 mcg EV in bolo (ripetibile dopo 60 sec)" }
    ],
    contraindications: ["Uso di inibitori PDE-5 (sildenafil/vardenafil <24h, tadalafil <48h)", "Ipotensione (PAS <90 mmHg)", "Infarto ventricolare destro", "Stenosi aortica critica / tamponamento cardiaco", "Ipertensione endocranica"],
    sideEffects: ["Ipotensione improvvisa", "Cefalea intensa", "Tachicardia riflessa", "Tachifilassi dopo 24–48h", "Metaemoglobinemia (rara)"],
    infusion: { unit: "mcg/kg/min", min: 0.1, max: 5.0, defaultDose: 0.5, dilutions: [{ label: "50 mg in 50 mL (1000 mcg/mL)", mg: 50, ml: 50 }, { label: "25 mg in 50 mL (500 mcg/mL)", mg: 25, ml: 50 }], steps: [0.1, 0.25, 0.5, 1.0, 2.0, 3.0] }
  },
  {
    id: "nitroprussiato",
    name: "Nitroprussiato di Sodio",
    intlName: "Sodium Nitroprusside",
    drugClass: "Vasodilatatore diretto bilanciato (arterioso e venoso) ad azione ultrabreve",
    tags: ["BP--"],
    summary: "Potentissimo vasodilatatore con onset in secondi ed emivita <2 min; richiede monitoraggio arterioso invasivo e protezione dalla luce. Rischio di tossicità da cianuro/tiocianato ad alte dosi o uso prolungato.",
    indicationsMain: ["Emergenze ipertensive refrattarie", "Scompenso cardiaco acuto grave con elevate resistenze vascolari sistemiche (riduzione postcarico)", "Dissezione aortica acuta (dopo β-bloccante)"],
    indicationsSecondary: ["Ipotensione controllata intraoperatoria"],
    dosing: [
      { pathology: "Emergenza ipertensiva / Riduzione postcarico", route: "Infusione EV (linea protetta dalla luce)", dose: "Inizio 0,25–0,5 mcg/kg/min EV; titolare ogni 2–5 min fino a 3 mcg/kg/min (EVITARE >2 mcg/kg/min prolungati; max assoluto 10 mcg/kg/min per max 10 min)" }
    ],
    contraindications: ["Ipertensione compensatoria (coartazione aortica, shunt AV)", "Insufficienza epatica/renale grave (accumulo cianuro/tiocianato)", "Ipertensione endocranica (vasodilatazione cerebrale)", "Uso di inibitori PDE-5"],
    sideEffects: ["Ipotensione profonda fulminea", "Tossicità da cianuro (acidosi lattica, tachifilassi, saturazione venosa alta — antidoto: Idrossicobalamina) e da tiocianato (confusione, psicosi)", "Furto coronarico", "Aumento PIC"],
    infusion: { unit: "mcg/kg/min", min: 0.25, max: 5.0, defaultDose: 0.5, dilutions: [{ label: "50 mg in 50 mL G5% (1000 mcg/mL)", mg: 50, ml: 50 }, { label: "50 mg in 250 mL G5% (200 mcg/mL)", mg: 50, ml: 250 }], steps: [0.25, 0.5, 1.0, 1.5, 2.0, 3.0] }
  },
  {
    id: "noradrenalina",
    name: "Noradrenalina (Norepinefrina)",
    intlName: "Norepinephrine",
    drugClass: "Vasopressore catecolaminergico — Potente agonista α1 con modesta attività β1",
    tags: ["BP++", "Emergenza"],
    summary: "Vasopressore di PRIMA SCELTA nello shock settico, cardiogeno e distributivo: aumenta efficacemente la PAM e il ritorno venoso con minore tachicardia rispetto ad adrenalina e dopamina.",
    indicationsMain: ["Shock settico (1ª scelta assoluta — Surviving Sepsis Campaign)", "Shock cardiogeno con ipotensione", "Shock distributivo/vasoplegico (post-anestesia, post-CEC, neurogeno)"],
    indicationsSecondary: ["Sindrome epatorenale acuta (in associazione ad albumina)", "Supporto pressione di perfusione cerebrale (CPP) nel trauma cranico grave"],
    dosing: [
      { pathology: "Shock settico / Cardiogeno / Vasoplegia", route: "Infusione EV (preferibilmente CVC; periferica temporanea diluita in emergenza)", dose: "Inizio 0,05–0,1 mcg/kg/min, titolando su PAM ≥65 mmHg (range usuale 0,02–1,0 mcg/kg/min; se >0,25–0,5 mcg/kg/min considerare vasopressina/idrocortisone)" }
    ],
    contraindications: ["Ipovolemia grave non corretta (correggere prima/insieme la volemia; nessuna controindicazione assoluta in shock refrattario)"],
    sideEffects: ["Ischemia periferica/digitale e splancnica ad alte dosi", "Necrosi tissutale severa da stravaso (antidoto locale: fentolamina)", "Aritmie (meno frequenti rispetto ad adrenalina)", "Bradicardia riflessa"],
    infusion: { unit: "mcg/kg/min", min: 0.02, max: 1.5, defaultDose: 0.1, dilutions: [{ label: "4 mg in 50 mL (80 mcg/mL)", mg: 4, ml: 50 }, { label: "8 mg in 50 mL (160 mcg/mL)", mg: 8, ml: 50 }, { label: "16 mg in 50 mL (320 mcg/mL)", mg: 16, ml: 50 }], steps: [0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 0.8, 1.0] }
  },
  {
    id: "octreotide",
    name: "Octreotide",
    intlName: "Octreotide Acetate",
    drugClass: "Analogo sintetico della somatostatina — Vasocostrittore splancnico",
    tags: ["Emergenza"],
    summary: "Riduce il flusso ematico splancnico e la pressione portale inibendo i peptidi vasodilatatori (glucagone, VIP); inibisce inoltre la secrezione insulinica (antidoto nell'ipoglicemia da sulfaniluree).",
    indicationsMain: ["Emorragia digestiva superiore da varici esofagee in cirrosi (associato a endoscopia e antibiotici)", "Ipoglicemia refrattaria da sovradosaggio di sulfaniluree"],
    indicationsSecondary: ["Crisi carcinoide intraoperatoria (prevenzione e trattamento)", "Fistole pancreatiche/enteriche ad alta portata"],
    dosing: [
      { pathology: "Emorragia da varici esofagee", route: "EV / Infusione", dose: "Bolo 50 mcg EV seguito da infusione continua 50 mcg/h per 2–5 giorni" },
      { pathology: "Ipoglicemia da sulfaniluree", route: "SC / EV", dose: "50–100 mcg SC (o EV lenta) ogni 6–8 ore" },
      { pathology: "Crisi carcinoide intraoperatoria", route: "EV / Infusione", dose: "Bolo 100–500 mcg EV seguito da infusione 50–200 mcg/h" }
    ],
    contraindications: ["Ipersensibilità nota"],
    sideEffects: ["Bradicardia e disturbi di conduzione AV (in bolo rapido)", "Iperglicemia o ipoglicemia", "Nausea, crampi addominali, diarrea", "Colelitiasi nell'uso prolungato"],
    infusion: { unit: "mcg/h", min: 25, max: 200, defaultDose: 50, dilutions: [{ label: "500 mcg (0,5 mg) in 50 mL (10 mcg/mL)", mg: 0.5, ml: 50 }], steps: [25, 50, 100, 150, 200] }
  },
  {
    id: "pantoprazolo",
    name: "Pantoprazolo",
    intlName: "Pantoprazole Sodium",
    drugClass: "Inibitore di pompa protonica (IPP) — Bloccante H+/K+-ATPasi gastrica",
    tags: ["Emergenza"],
    summary: "Sopprime potentemente la secrezione acida gastrica stabilizzando il coagulo sulle ulcere sanguinanti (pH gastrico >6); minime interazioni su CYP2C19 rispetto ad omeprazolo.",
    indicationsMain: ["Emorragia digestiva superiore non varicosa (ulcera peptica sanguinante)", "Profilassi dell'ulcera da stress in Terapia Intensiva (pazienti ad alto rischio: ventilazione >48h, coagulopatia, shock)"],
    indicationsSecondary: ["Prevenzione aspirazione acida perioperatoria in pazienti ad alto rischio"],
    dosing: [
      { pathology: "Emorragia digestiva superiore acuta", route: "EV / Infusione", dose: "Bolo 80 mg EV seguito da infusione 8 mg/h per 72 ore (oppure 40 mg EV ogni 12 ore dopo emostasi endoscopica)" },
      { pathology: "Profilassi ulcera da stress in ICU", route: "EV / OS", dose: "40 mg EV o OS 1 volta al giorno" }
    ],
    contraindications: ["Ipersensibilità ai benzimidazoli sostituiti"],
    sideEffects: ["Aumento rischio infezione da Clostridioides difficile e polmonite nosocomiale (uso prolungato in ICU)", "Ipomagnesiemia", "Cefalea, diarrea", "Nefrite interstiziale (rara)"],
    infusion: { unit: "mg/h", min: 4, max: 12, defaultDose: 8, dilutions: [{ label: "80 mg in 50 mL (1,6 mg/mL)", mg: 80, ml: 50 }, { label: "80 mg in 100 mL (0,8 mg/mL)", mg: 80, ml: 100 }], steps: [4, 6, 8, 10] }
  },
  {
    id: "paracetamolo",
    name: "Paracetamolo (Acetaminofene EV)",
    intlName: "Paracetamol / Acetaminophen",
    drugClass: "Analgesico non oppioide e antipiretico ad azione centrale",
    tags: ["Analgesia", "Emergenza"],
    summary: "Cardine dell'analgesia multimodale perioperatoria (riduce del 20–30% il fabbisogno di oppioidi) privo di gastrolesività, nefrotossicità e di effetti sull'aggregazione piastrinica.",
    indicationsMain: ["Dolore acuto lieve-moderato e analgesia multimodale post-operatoria", "Febbre elevata in ICU / danno cerebrale acuto (controllo normotermia)"],
    indicationsSecondary: ["Riduzione febbre in sepsi quando causa tachicardia/scompenso"],
    dosing: [
      { pathology: "Adulto ≥50 kg (Dolore / Febbre)", route: "EV / OS / Rettale", dose: "1000 mg EV (in 15 min) o OS ogni 6–8 ore (MAX 4 g/die; ridurre a max 2–3 g/die in epatopatia, alcolismo o malnutrizione)" },
      { pathology: "Adulto <50 kg o Pediatrico", route: "EV / OS", dose: "15 mg/kg ogni 6 ore (max 60 mg/kg/die)" }
    ],
    contraindications: ["Insufficienza epatocellulare grave attiva", "Ipersensibilità nota"],
    sideEffects: ["Epatotossicità dose-dipendente in sovradosaggio (Antidoto: N-Acetilcisteina!)", "Ipotensione transitoria in pazienti critici/settici durante infusione EV (vasodilatazione da mannitolo/meccanismo centrale)", "Reazioni cutanee (rare)"],
    infusion: null
  },
  {
    id: "potassio_cloruro",
    name: "Potassio Cloruro (KCl)",
    intlName: "Potassium Chloride",
    drugClass: "Elettrolita ad alto rischio (High-Alert Medication)",
    tags: ["Emergenza"],
    summary: "Essenziale per il potenziale di membrana cellulare e l'eccitabilità miocardica. MAI SOMMINISTRARE IN BOLO EV DIRETTO NON DILUITO (causa arresto cardiaco immediato!).",
    indicationsMain: ["Ipokaliemia moderata-severa (<3,0–3,5 mEq/L)", "Prevenzione aritmie in SCA, DKA, ipomagnesiemia e terapia diuretica"],
    indicationsSecondary: ["Correzione alcalosi metabolica ipocloremica"],
    dosing: [
      { pathology: "Ipokaliemia (via venosa periferica)", route: "Infusione EV diluita", dose: "Velocità MAX 10 mEq/h; concentrazione MAX 40 mEq/L (es. 20–40 mEq in 1000 mL SF in 2–4 ore)" },
      { pathology: "Ipokaliemia severa (<2,5 mEq/L o con aritmie — via CVC)", route: "Infusione CVC con monitoraggio ECG", dose: "10–20 mEq/h (fino a 40 mEq/h solo in emergenza vitale via CVC con pompa dedicata e monitoraggio ECG continuo); associare sempre Magnesio!" }
    ],
    contraindications: ["Iperkaliemia", "Insufficienza renale anurica / oligurica severa", "Acidosi metabolica grave non corretta (valutare shift)", "MAI in bolo EV diretto!"],
    sideEffects: ["Iperkaliemia fatale e arresto cardiaco (FV/asistolia) da errore di velocità/concentrazione", "Flebite e dolore urente in vena periferica", "Necrosi da stravaso"],
    infusion: null
  },
  {
    id: "procainamide",
    name: "Procainamide",
    intlName: "Procainamide Hydrochloride",
    drugClass: "Antiaritmico di Classe IA — Bloccante canali Na+ e K+",
    tags: ["Arrh"],
    summary: "Prolunga potenziale d'azione, QRS e QTc e rallenta la conduzione nelle vie accessorie; farmaco di prima scelta nella TV monomorfa stabile (studio PROCAMIO) e nella FA pre-eccitata (WPW).",
    indicationsMain: ["Tachicardia ventricolare monomorfa emodinamicamente stabile (1ª scelta in assenza di scompenso severo)", "Fibrillazione atriale pre-eccitata (Sindrome di Wolff-Parkinson-White — WPW)"],
    indicationsSecondary: ["Aritmie sopraventricolari refrattarie"],
    dosing: [
      { pathology: "TV stabile / FA pre-eccitata (WPW)", route: "EV", dose: "20–50 mg/min (o 10 mg/kg in 20 min) fino a interruzione aritmia, ipotensione, allargamento QRS >50% o dose max 17 mg/kg; mantenimento 1–4 mg/min" }
    ],
    contraindications: ["QTc lungo / Torsione di Punta", "Blocco AV 2°–3° grado senza pacemaker", "Scompenso cardiaco grave / shock cardiogeno", "Lupus eritematoso sistemico", "Miastenia gravis"],
    sideEffects: ["Ipotensione (da vasodilatazione)", "Prolungamento QRS/QTc e Torsione di Punta", "Lupus farmaco-indotto e agranulocitosi (uso cronico)"],
    infusion: { unit: "mg/h", min: 60, max: 240, defaultDose: 120, dilutions: [{ label: "1000 mg in 50 mL (20 mg/mL)", mg: 1000, ml: 50 }, { label: "1000 mg in 250 mL (4 mg/mL)", mg: 1000, ml: 250 }], steps: [60, 120, 180, 240] }
  },
  {
    id: "propafenone",
    name: "Propafenone",
    intlName: "Propafenone Hydrochloride",
    drugClass: "Antiaritmico di Classe IC (bloccante canali Na+ con lieve attività β-bloccante)",
    tags: ["Arrh"],
    summary: "Efficace nella cardioversione farmacologica rapida della fibrillazione atriale recente in pazienti privi di cardiopatia ischemica o strutturale.",
    indicationsMain: ["Cardioversione farmacologica di fibrillazione atriale recente (<48h) in cuore strutturalmente sano", "Tachicardie sopraventricolari parossistiche"],
    indicationsSecondary: ["Pill-in-the-pocket orale (450–600 mg OS)"],
    dosing: [
      { pathology: "Cardioversione FA acuta (<48h)", route: "EV", dose: "1,5–2 mg/kg EV (tipicamente 70–140 mg) in 10–20 minuti sotto monitoraggio ECG continuo (interrompere se QRS aumenta >25%)" },
      { pathology: "Cardioversione orale", route: "OS", dose: "450 mg (<70 kg) o 600 mg (≥70 kg) OS in dose singola" }
    ],
    contraindications: ["Cardiopatia ischemica / pregresso IMA", "Scompenso cardiaco / FE <40%", "Blocco AV 2°–3° grado o malattia nodo del seno", "Sindrome di Brugada", "Broncospasmo severo (lieve effetto β-bloccante)"],
    sideEffects: ["Effetto proaritmico (flutter 1:1, TV)", "Allargamento QRS", "Ipotensione e bradicardia", "Gusto metallico, vertigini"],
    infusion: null
  },
  {
    id: "propranololo",
    name: "Propranololo",
    intlName: "Propranolol Hydrochloride",
    drugClass: "Beta-bloccante non selettivo (β1 + β2) lipofilo (Antiaritmico Classe II)",
    tags: ["Arrh", "BP--"],
    summary: "Beta-bloccante non selettivo che blocca sia gli effetti cardiaci β1 sia la conversione periferica T4→T3 e il tremore/ipertono adrenergico; penetra bene la barriera emato-encefalica.",
    indicationsMain: ["Tempesta tiroidea (tireotossicosi acuta — farmaco d'elezione)", "Tempesta elettrica / FV-TV refrattaria (specie in sindrome del QT lungo congenito)", "Tachiaritmie sopraventricolari"],
    indicationsSecondary: ["Profilassi emorragia da varici esofagee (OS)", "Feocromocitoma (SOLO dopo adeguato α-blocco!)"],
    dosing: [
      { pathology: "Tempesta tiroidea / Tempesta aritmica", route: "EV / OS", dose: "EV: 0,5–1 mg EV lenta in 1 min, ripetibile ogni 2–5 min (max 5–10 mg) sotto monitoraggio ECG/PA; OS: 40–80 mg ogni 4–6h" }
    ],
    contraindications: ["Asma bronchiale e BPCO (rischio broncospasmo severo — non selettivo!)", "Shock cardiogeno / scompenso acuto", "Bradicardia severa / blocco AV 2°–3° grado", "Feocromocitoma senza precedente α-blocco"],
    sideEffects: ["Broncospasmo grave", "Bradicardia, blocco AV, ipotensione", "Mascheramento ipoglicemia", "Vasocostrizione periferica"],
    infusion: null
  },
  {
    id: "propofol",
    name: "Propofol",
    intlName: "Propofol",
    drugClass: "Anestetico generale endovenoso — Agonista GABA-A (emulsione lipidica 1% o 2%)",
    tags: ["Anestesia"],
    summary: "Ipnotico EV più usato al mondo: rapidissimo onset (30–45 sec), risveglio rapido e lucido con effetto antiemetico intrinseco; causa vasodilatazione (ipotensione) e apnea dose-dipendente.",
    indicationsMain: ["Induzione e mantenimento (TIVA/TCI) dell'anestesia generale", "Sedazione in Terapia Intensiva (pazienti ventilati >16 anni)", "Sedazione procedurale (endoscopia, cardioversione, riduzioni)"],
    indicationsSecondary: ["Stato epilettico refrattario (anestesia generale EV)", "Controllo ipertensione endocranica refrattaria"],
    dosing: [
      { pathology: "Induzione anestesia generale (adulto sano)", route: "EV", dose: "1,5–2,5 mg/kg EV lenta titolata (nell'anziano/ASA III–IV ridurre a 1–1,5 mg/kg)" },
      { pathology: "Mantenimento anestesia (TIVA)", route: "Infusione EV", dose: "4–12 mg/kg/h (65–200 mcg/kg/min) titolando su BIS 40–60" },
      { pathology: "Sedazione in Terapia Intensiva", route: "Infusione EV", dose: "0,3–4 mg/kg/h (5–65 mcg/kg/min); NON superare 4 mg/kg/h per >48h per rischio PRIS!" },
      { pathology: "Stato epilettico refrattario", route: "EV / Infusione", dose: "Bolo 1–2 mg/kg EV, poi infusione 2–5 mg/kg/h (monitorare EEG burst-suppression)" }
    ],
    contraindications: ["Sedazione continua in ICU in pazienti pediatrici <16 anni (rischio fatale di PRIS)", "Ipotensione severa / shock non compensato (preferire ketamina/etomidate)", "Allergia grave a soia/uova (valutare formulazione)"],
    sideEffects: ["Ipotensione arteriosa (vasodilatazione + lieve inotropismo negativo)", "Apnea e depressione respiratoria", "Dolore all'iniezione (pretrattare con lidocaina 20–40 mg)", "Sindrome da infusione di propofol (PRIS: acidosi lattica, rabdomiolisi, iperkaliemia, insufficienza cardiaca — fatale se non riconosciuta!)", "Ipertrigliceridemia"],
    infusion: { unit: "mcg/kg/min", min: 10, max: 200, defaultDose: 50, dilutions: [{ label: "Propofol 1% (10 mg/mL — 500 mg / 50 mL)", mg: 500, ml: 50 }, { label: "Propofol 2% (20 mg/mL — 1000 mg / 50 mL)", mg: 1000, ml: 50 }], steps: [15, 30, 50, 75, 100, 150, 200] }
  },
  {
    id: "remifentanil",
    name: "Remifentanil",
    intlName: "Remifentanil Hydrochloride",
    drugClass: "Analgesico oppioide sintetico μ-agonista ad azione ultrabreve",
    tags: ["Analgesia", "Anestesia"],
    summary: "Metabolizzato istantaneamente dalle esterasi aspecifiche plasmatiche e tissutali: emivita sensibile al contesto di soli 3–4 minuti indipendente dalla durata dell'infusione e dalla funzione epato-renale!",
    indicationsMain: ["Analgesia intraoperatoria in TIVA/TCI e anestesia bilanciata", "Analgo-sedazione in Terapia Intensiva (consente valutazioni neurologiche rapide)"],
    indicationsSecondary: ["Analgesia del travaglio di parto (PCA EV dedicata con monitoraggio stretto, off-label)"],
    dosing: [
      { pathology: "Induzione / Mantenimento anestesia (TIVA)", route: "Infusione EV (pompa dedicata)", dose: "Induzione: 0,5–1 mcg/kg in 60 sec (opzionale); Mantenimento: 0,05–0,5 mcg/kg/min (tipicamente 0,1–0,3 mcg/kg/min). Programmare sempre analgesia post-operatoria prima di spegnerlo!" },
      { pathology: "Analgo-sedazione in ICU", route: "Infusione EV", dose: "0,025–0,15 mcg/kg/min (1,5–9 mcg/kg/h) senza bolo" }
    ],
    contraindications: ["Via epidurale o intratecale (ASSOLUTAMENTE CONTROINDICATO: contiene glicina neurotossica!)", "Uso senza monitoraggio continuo e disponibilità di ventilazione meccanica"],
    sideEffects: ["Apnea immediata e depressione respiratoria", "Bradicardia severa e ipotensione", "Rigidità muscolare toracica (se bolo rapido)", "Iperalgesia acuta / dolore improvviso alla sospensione", "Nausea/vomito"],
    infusion: { unit: "mcg/kg/min", min: 0.025, max: 0.5, defaultDose: 0.1, dilutions: [{ label: "2 mg in 50 mL (40 mcg/mL)", mg: 2, ml: 50 }, { label: "5 mg in 50 mL (100 mcg/mL)", mg: 5, ml: 50 }], steps: [0.025, 0.05, 0.1, 0.15, 0.2, 0.3, 0.5] }
  },
  {
    id: "rocuronio",
    name: "Rocuronio",
    intlName: "Rocuronium Bromide",
    drugClass: "Bloccante neuromuscolare (Miorilassante) non depolarizzante aminosteroideo",
    tags: ["Miorilassanti", "Anestesia"],
    summary: "Miorilassante non depolarizzante con onset rapidissimo (60 sec a 1,2 mg/kg — prima scelta per RSI!), privo di effetti cardiaci rilevanti e reversibile istantaneamente con Sugammadex.",
    indicationsMain: ["Intubazione a sequenza rapida (RSI — alternativa sicura alla succinilcolina)", "Intubazione elettiva e mantenimento miorisoluzione chirurgica", "Facilitazione ventilazione meccanica in ICU"],
    indicationsSecondary: ["Controllo brivido refrattario in ipotermia terapeutica"],
    dosing: [
      { pathology: "Intubazione elettiva", route: "EV", dose: "0,6 mg/kg EV (onset 90–120 sec; durata 30–40 min)" },
      { pathology: "Intubazione a sequenza rapida (RSI)", route: "EV", dose: "1,0–1,2 mg/kg EV (onset 45–60 sec; durata 45–70 min; reversibile subito con Sugammadex 16 mg/kg)" },
      { pathology: "Mantenimento intraoperatorio", route: "EV / Infusione", dose: "Boli 0,15 mg/kg guidati da TOF, oppure infusione 5–10 mcg/kg/min (0,3–0,6 mg/kg/h)" }
    ],
    contraindications: ["Ipersensibilità nota al rocuronio/ione bromuro", "Impossibilità di gestire le vie aeree"],
    sideEffects: ["Anafilassi perioperatoria (tra i miorilassanti con maggior incidenza)", "Blocco neuromuscolare residuo (monitorare sempre TOF!)", "Prolungamento della durata in insufficienza epatica severa"],
    infusion: { unit: "mcg/kg/min", min: 3, max: 12, defaultDose: 6, dilutions: [{ label: "500 mg in 50 mL (10 mg/mL — puro)", mg: 500, ml: 50 }, { label: "100 mg in 50 mL (2 mg/mL)", mg: 100, ml: 50 }], steps: [3, 5, 6, 8, 10, 12] }
  },
  {
    id: "salbutamolo",
    name: "Salbutamolo (Albuterolo)",
    intlName: "Salbutamol / Albuterol",
    drugClass: "Broncodilatatore — Agonista selettivo dei recettori β2-adrenergici (SABA)",
    tags: ["Emergenza"],
    summary: "Rilascia rapidamente la muscolatura liscia bronchiale e stimola la pompa Na+/K+-ATPasi spostando il potassio nello spazio intracellulare (utile nell'iperkaliemia acuta).",
    indicationsMain: ["Asma acuto e riacutizzazione di BPCO (1ª scelta inalatoria)", "Broncospasmo intraoperatorio o anafilattico", "Iperkaliemia acuta (adiuvante ad alte dosi nebulizzate)"],
    indicationsSecondary: ["Tocolisi d'urgenza (riduzione contrazioni uterine, uso limitato)"],
    dosing: [
      { pathology: "Asma acuto / BPCO / Broncospasmo", route: "Inalatoria (nebulizzata)", dose: "2,5–5 mg nebulizzati ogni 20 min per la 1ª ora (o nebulizzazione continua 10–15 mg/h nello stato asmatico)" },
      { pathology: "Iperkaliemia acuta", route: "Inalatoria (nebulizzata)", dose: "10–20 mg nebulizzati in 10–15 min (riduce K+ di 0,5–1,0 mEq/L in 30 min)" },
      { pathology: "Stato asmatico refrattario estremo", route: "EV / Infusione", dose: "Bolo 250 mcg EV lenta, poi infusione 5–20 mcg/min (0,1–0,3 mcg/kg/min) sotto monitoraggio ECG e K+" }
    ],
    contraindications: ["Tachiaritmie severe (relativa in broncospasmo critico)", "Cardiopatia ischemica acuta (cautela con alte dosi EV)"],
    sideEffects: ["Tachicardia sinusale e aritmie", "Tremore fine", "Ipokaliemia", "Acidosi lattica (tipo B, senza ipoperfusione — tipica ad alte dosi!)", "Iperglicemia"],
    infusion: { unit: "mcg/kg/min", min: 0.05, max: 0.4, defaultDose: 0.1, dilutions: [{ label: "5 mg in 50 mL (100 mcg/mL)", mg: 5, ml: 50 }], steps: [0.05, 0.1, 0.2, 0.3] }
  },
  {
    id: "sotalolo",
    name: "Sotalolo",
    intlName: "Sotalol Hydrochloride",
    drugClass: "Antiaritmico di Classe III con attività β-bloccante non selettiva (Classe II + III)",
    tags: ["Arrh"],
    summary: "Prolunga il potenziale d'azione e l'intervallo QT riducendo contemporaneamente la frequenza cardiaca; richiede stretto monitoraggio del QTc e della funzione renale (eliminazione 100% renale).",
    indicationsMain: ["Tachicardia ventricolare sostenuta stabile (alternativa a procainamide/amiodarone)", "Mantenimento del ritmo sinusale in fibrillazione atriale sintomatica"],
    indicationsSecondary: ["Aritmie sopraventricolari refrattarie"],
    dosing: [
      { pathology: "Tachicardia ventricolare stabile", route: "EV", dose: "1,5 mg/kg (tipicamente 75–100 mg) EV in 5 minuti (oppure 100 mg in 5 min) sotto monitoraggio ECG continuo del QTc" }
    ],
    contraindications: ["QTc >450 ms / Sindrome del QT lungo", "Insufficienza renale severa (ClCr <40 mL/min)", "Ipokaliemia o ipomagnesiemia non corrette", "Asma bronchiale / BPCO", "Bradicardia / blocco AV 2°–3° grado", "Scompenso cardiaco acuto"],
    sideEffects: ["Torsione di Punta (rischio 2–5% dose- e renale-dipendente!)", "Bradicardia e blocco AV", "Broncospasmo", "Ipotensione"],
    infusion: null
  },
  {
    id: "succinilcolina",
    name: "Succinilcolina (Suxametonio)",
    intlName: "Succinylcholine / Suxamethonium",
    drugClass: "Bloccante neuromuscolare depolarizzante (unico miorilassante depolarizzante in uso)",
    tags: ["Miorilassanti", "Anestesia"],
    summary: "Miorilassante con onset più rapido (45 sec) e durata più breve (5–10 min), idrolizzato dalle pseudocolinesterasi plasmatiche; provoca fascicolazioni e rilascio di potassio.",
    indicationsMain: ["Intubazione a sequenza rapida (RSI)", "Laringospasmo severo refrattario (anche a basse dosi o IM in emergenza)", "Terapia elettroconvulsivante (ECT)"],
    indicationsSecondary: ["Procedure brevissime che richiedono miorisoluzione completa"],
    dosing: [
      { pathology: "Intubazione a sequenza rapida (RSI)", route: "EV", dose: "1–1,5 mg/kg EV (peso reale! Onset 45 sec, durata 5–10 min)" },
      { pathology: "Laringospasmo severo", route: "EV / IM", dose: "EV: 0,1–0,5 mg/kg; IM (senza accesso venoso): 2–4 mg/kg IM" }
    ],
    contraindications: ["Iperkaliemia nota (K+ >5,5 mEq/L)", "Ustioni estese (>24h), traumi da schiacciamento, lesioni midollari/denervazioni, immobilizzazione prolungata in ICU (>48–72h — rischio arresto cardiaco da iperkaliemia massiva!)", "Storia personale/familiare di Ipertermia Maligna", "Miopatie/distrofie muscolari (Duchenne/Becker)", "Deficit severo noto di pseudocolinesterasi"],
    sideEffects: ["Iperkaliemia acuta (aumento medio 0,5 mEq/L, massivo nei denervati/ustionati)", "Ipertermia maligna (trigger classico)", "Bradicardia/asistolia (specie nei bambini o a 2ª dose)", "Mialgie post-operatorie", "Aumento transitorio PIC, IOP e pressione intragastrica", "Spasmo del massetere"],
    infusion: null
  },
  {
    id: "sufentanil",
    name: "Sufentanil",
    intlName: "Sufentanil Citrate",
    drugClass: "Analgesico oppioide sintetico μ-agonista potentissimo (5–10× più potente del fentanil)",
    tags: ["Analgesia", "Anestesia"],
    summary: "Oppioide lipofilo ad altissima potenza (500–1000× la morfina) con eccellente stabilità emodinamica (cardiochirurgia, neurochirurgia) ed emivita sensibile al contesto più favorevole del fentanil.",
    indicationsMain: ["Anestesia generale maggiore (cardiochirurgia, neurochirurgia, chirurgia maggiore)", "Analgesia epidurale (travaglio di parto, post-operatoria) e spinale", "Analgo-sedazione in Terapia Intensiva"],
    indicationsSecondary: ["Analgesia acuta sublinguale (compresse 15–30 mcg in ambiente ospedaliero)"],
    dosing: [
      { pathology: "Induzione / Mantenimento anestesia generale", route: "EV / Infusione", dose: "Induzione: 0,2–0,5 mcg/kg EV (cardiochirurgia fino a 1–2 mcg/kg); Mantenimento: 0,1–0,5 mcg/kg/h (o boli 0,1–0,2 mcg/kg)" },
      { pathology: "Anestesia spinale / epidurale", route: "Intratecale / Epidurale", dose: "Intratecale: 2,5–5 mcg; Epidurale: 10–25 mcg in bolo o 0,5–1 mcg/mL in infusione con anestetico locale" },
      { pathology: "Analgo-sedazione in ICU", route: "Infusione EV", dose: "0,1–0,5 mcg/kg/h (circa 5–30 mcg/h)" }
    ],
    contraindications: ["Depressione respiratoria senza supporto ventilatorio", "Ipersensibilità agli oppioidi"],
    sideEffects: ["Depressione respiratoria (antidoto: Naloxone)", "Bradicardia", "Rigidità toracica con boli rapidi", "Nausea, vomito, prurito (frequente via neurassiale)"],
    infusion: { unit: "mcg/kg/h", min: 0.1, max: 1.0, defaultDose: 0.25, dilutions: [{ label: "250 mcg (0,25 mg) in 50 mL (5 mcg/mL)", mg: 0.25, ml: 50 }, { label: "50 mcg in 50 mL (1 mcg/mL)", mg: 0.05, ml: 50 }], steps: [0.1, 0.2, 0.3, 0.5, 0.8] }
  },
  {
    id: "sugammadex",
    name: "Sugammadex",
    intlName: "Sugammadex Sodium",
    drugClass: "Antagonista selettivo dei miorilassanti aminosteroidei (γ-ciclodestrina modificata)",
    tags: ["Miorilassanti", "Anestesia"],
    summary: "Incapsula fisicamente nel plasma le molecole di Rocuronio (e Vecuronio) rimuovendole dalla placca neuromuscolare in 1–3 minuti senza effetti colinergici; NON funziona su cisatracurio o succinilcolina!",
    indicationsMain: ["Reversal rapido del blocco neuromuscolare moderato o profondo da Rocuronio o Vecuronio", "Reversal immediato d'emergenza in scenario 'Cannot Intubate, Cannot Oxygenate' (CICO) dopo RSI con rocuronio"],
    indicationsSecondary: ["Reversal sicuro in pazienti con miastenia gravis o cardiopatia severa"],
    dosing: [
      { pathology: "Blocco moderato (ricomparsa di T2 al TOF)", route: "EV", dose: "2 mg/kg EV in bolo rapido (peso reale)" },
      { pathology: "Blocco profondo (TOF = 0, PTC ≥1–2)", route: "EV", dose: "4 mg/kg EV in bolo rapido" },
      { pathology: "Reversal immediato d'emergenza (3 min dopo rocuronio 1,2 mg/kg)", route: "EV", dose: "16 mg/kg EV in bolo rapido" }
    ],
    contraindications: ["Ipersensibilità nota al sugammadex", "Insufficienza renale severa (ClCr <30 mL/min — sconsigliato da RCP, anche se usato in emergenza CICO)"],
    sideEffects: ["Bradicardia marcata (fino ad asistolia rara — monitorare ECG!)", "Reazioni anafilattiche (rare ma segnalate)", "Inattivazione transitoria dei contraccettivi ormonali (avvisare la paziente di usare contraccezione aggiuntiva per 7 giorni!)", "Ricurizzazione se sottodosato"],
    infusion: null
  },
  {
    id: "tiopentale",
    name: "Tiopentale Sodico (TPS)",
    intlName: "Thiopental Sodium",
    drugClass: "Barbiturico ad azione ultrabreve — Agonista GABA-A",
    tags: ["Anestesia", "Emergenza"],
    summary: "Anestetico EV a rapidissimo onset (15–30 sec) che riduce marcatamente metabolismo cerebrale (CMRO2), flusso ematico cerebrale e pressione intracranica; forte effetto vasodilatatore e accumulo in infusione.",
    indicationsMain: ["Stato epilettico super-refrattario (coma barbiturico con burst-suppression EEG)", "Ipertensione endocranica refrattaria a tutte le altre terapie", "Induzione anestesia / RSI (uso classico, oggi spesso sostituito da propofol/ketamina)"],
    indicationsSecondary: ["Neuroprotezione metabolica selettiva"],
    dosing: [
      { pathology: "Induzione anestesia generale", route: "EV", dose: "3–5 mg/kg EV lenta (ridurre a 2–3 mg/kg nell'anziano/ipovolemico)" },
      { pathology: "Stato epilettico super-refrattario / PIC refrattaria", route: "EV / Infusione", dose: "Carico 3–5 mg/kg EV (ripetibile 1–2 mg/kg ogni 5 min fino a burst-suppression), poi infusione 2–5 mg/kg/h (monitoraggio EEG continuo e supporto vasopressore!)" }
    ],
    contraindications: ["Porfiria acuta intermittente (ASSOLUTAMENTE CONTROINDICATO!)", "Shock grave / ipovolemia severa", "Asma acuto grave / stato asmatico", "Insufficienza cardiaca grave"],
    sideEffects: ["Ipotensione severa e depressione miocardica", "Apnea prolungata", "Necrosi tissutale severa da stravaso o iniezione intra-arteriosa accidentale (pH >10,5!)", "Accumulo tissutale con risveglio molto lento dopo infusione", "Immunosoppressione / ileo in coma barbiturico"],
    infusion: { unit: "mg/h", min: 100, max: 500, defaultDose: 200, dilutions: [{ label: "1000 mg (1 g) in 50 mL (20 mg/mL)", mg: 1000, ml: 50 }], steps: [100, 150, 200, 300, 400] }
  },
  {
    id: "tramadolo",
    name: "Tramadolo",
    intlName: "Tramadol Hydrochloride",
    drugClass: "Analgesico oppioide debole ad azione duale (debole μ-agonista + inibitore reuptake serotonina/noradrenalina)",
    tags: ["Analgesia"],
    summary: "Analgesico di II gradino OMS con ridotta depressione respiratoria rispetto agli oppioidi forti, ma con elevata incidenza di nausea/vomito e rischio serotoninergico/convulsivo.",
    indicationsMain: ["Dolore acuto moderato-severo post-operatorio o traumatico"],
    indicationsSecondary: ["Trattamento del brivido post-operatorio (shivering: 50–100 mg EV)"],
    dosing: [
      { pathology: "Dolore acuto moderato-severo", route: "EV lenta / IM / OS", dose: "50–100 mg EV lenta (in 10–15 min in 100 mL SF per ridurre la nausea!) o IM/OS ogni 6–8 ore (MAX 400 mg/die; max 300 mg/die >75 anni)" },
      { pathology: "Brivido post-operatorio", route: "EV", dose: "50–100 mg EV lenta" }
    ],
    contraindications: ["Epilessia non controllata (abbassa la soglia convulsiva)", "Terapia con IMAO (o sospesi <14 giorni)", "Intossicazione acuta da alcol/ipnotici", "Età <12 anni (o <18 post-tonsillectomia per metabolizzatori ultrarapidi CYP2D6)"],
    sideEffects: ["Nausea e vomito molto frequenti (associare antiemetico)", "Sindrome serotoninergica (se associato a SSRI/SNRI/ondansetron)", "Convulsioni", "Vertigini, sudorazione, ipoglicemia (rara)"],
    infusion: null
  },
  {
    id: "urapidil",
    name: "Urapidil",
    intlName: "Urapidil Hydrochloride",
    drugClass: "Antipertensivo — Antagonista selettivo α1-adrenergico periferico + agonista 5-HT1A centrale",
    tags: ["BP--"],
    summary: "Vasodilatatore arteriolare molto usato in Europa in emergenza e sala operatoria: riduce rapidamente la PA senza provocare tachicardia riflessa (grazie all'azione 5-HT1A centrale) e senza aumentare la PIC.",
    indicationsMain: ["Emergenze ipertensive (inclusi ictus, edema polmonare ipertensivo, preeclampsia)", "Ipertensione perioperatoria (neurochirurgia, chirurgia vascolare/generale)"],
    indicationsSecondary: ["Controllo pressorio in feocromocitoma intraoperatorio"],
    dosing: [
      { pathology: "Emergenza ipertensiva (boli)", route: "EV", dose: "12,5–25 mg EV lenta (in 20 sec); se risposta insufficiente dopo 5 min ripetere 25 mg (eventuale 3ª dose fino a 50 mg)" },
      { pathology: "Mantenimento in ICU / Sala operatoria", route: "Infusione EV", dose: "9–30 mg/h EV (iniziale fino a 2 mg/min per controllo rapido, poi mantenimento 9 mg/h)" }
    ],
    contraindications: ["Stenosi dell'istmo aortico", "Shunt artero-venoso emodinamicamente significativo (eccetto fistola dialitica)", "Allattamento"],
    sideEffects: ["Ipotensione / vertigini (se bolo rapido)", "Cefalea", "Nausea, palpitazioni (rare)", "Affaticamento"],
    infusion: { unit: "mg/h", min: 5, max: 60, defaultDose: 15, dilutions: [{ label: "100 mg in 50 mL (2 mg/mL)", mg: 100, ml: 50 }, { label: "50 mg in 50 mL (1 mg/mL)", mg: 50, ml: 50 }], steps: [5, 10, 15, 20, 30, 45] }
  },
  {
    id: "vecuronio",
    name: "Vecuronio",
    intlName: "Vecuronium Bromide",
    drugClass: "Bloccante neuromuscolare (Miorilassante) non depolarizzante aminosteroideo",
    tags: ["Miorilassanti", "Anestesia"],
    summary: "Miorilassante a durata intermedia privo di effetti cardiovascolari e di rilascio istaminico; reversibile sia con Neostigmina che con Sugammadex (on-label).",
    indicationsMain: ["Intubazione endotracheale elettiva e miorisoluzione chirurgica", "Miorisoluzione in Terapia Intensiva"],
    indicationsSecondary: ["Alternativa al rocuronio per mantenimento intraoperatorio"],
    dosing: [
      { pathology: "Intubazione elettiva (NON per RSI)", route: "EV", dose: "0,08–0,1 mg/kg EV (onset 2–3 min; durata 25–40 min)" },
      { pathology: "Mantenimento intraoperatorio", route: "EV / Infusione", dose: "Boli 0,02–0,03 mg/kg ogni 20–40 min (TOF) oppure infusione 0,8–1,5 mcg/kg/min" }
    ],
    contraindications: ["Ipersensibilità nota al vecuronio/bromuro", "Impossibilità di ventilare/intubare"],
    sideEffects: ["Blocco neuromuscolare residuo (monitorare TOF)", "Accumulo del metabolita attivo 3-desacetil-vecuronio in insufficienza renale/epatica (blocco prolungato in ICU)", "Debolezza acquisita in ICU"],
    infusion: { unit: "mcg/kg/min", min: 0.5, max: 2.0, defaultDose: 1.0, dilutions: [{ label: "50 mg in 50 mL (1000 mcg/mL)", mg: 50, ml: 50 }], steps: [0.5, 0.8, 1.0, 1.5, 2.0] }
  },
  {
    id: "verapamil",
    name: "Verapamil",
    intlName: "Verapamil Hydrochloride",
    drugClass: "Calcio-antagonista non diidropiridinico (Antiaritmico Classe IV)",
    tags: ["Arrh", "BP--"],
    summary: "Rallenta potentemente la conduzione attraverso il nodo AV e riduce la frequenza ventricolare; possiede effetto inotropo negativo (evitare nello scompenso cardiaco).",
    indicationsMain: ["Controllo frequenza in fibrillazione atriale / flutter atriale (in assenza di scompenso cardiaco)", "TPSV refrattaria ad adenosina (seconda scelta)"],
    indicationsSecondary: ["Tachicardia ventricolare fascicolare idiopatica (TV di Belhassen — verapamil-sensibile)", "Vasospasmo cerebrale (intra-arterioso in neuroradiologia)"],
    dosing: [
      { pathology: "TPSV / Controllo frequenza FA acuta", route: "EV lenta", dose: "2,5–5 mg EV lenta in 2–3 minuti sotto monitoraggio ECG/PA; eventuale 2ª dose 5–10 mg dopo 15–30 min (max 20 mg)" }
    ],
    contraindications: ["Tachicardia a QRS largo di origine incerta o TV (rischio collasso emodinamico e FV!)", "FA pre-eccitata (WPW — ASSOLUTAMENTE CONTROINDICATO!)", "Scompenso cardiaco con FE ridotta / shock cardiogeno", "Bradicardia / blocco AV 2°–3° grado", "Associazione EV con β-bloccanti (rischio asistolia!)"],
    sideEffects: ["Ipotensione severa", "Bradicardia e blocco AV completo", "Scompenso cardiaco acuto", "Stipsi (uso orale)"],
    infusion: null
  },
  {
    id: "vitamina_k",
    name: "Vitamina K1 (Fitomenadione)",
    intlName: "Vitamin K1 (Phytomenadione)",
    drugClass: "Emostatico / Antidoto — Cofattore sintesi epatica fattori II, VII, IX, X",
    tags: ["Coagulazione", "Emergenza"],
    summary: "Ripristina la sintesi epatica dei fattori della coagulazione vitamina K-dipendenti; l'effetto EV inizia in 4–6 ore (picco 12–24h), quindi nell'emorragia maggiore va SEMPRE associata al PCC (Complesso Protrombinico Concentrato).",
    indicationsMain: ["Reversal di sovradosaggio da Warfarin / Acenocumarolo (con o senza sanguinamento)", "Emorragia maggiore da AVK (sempre in associazione immediata al 4F-PCC)", "Coagulopatia da deficit di vitamina K (malassorbimento, colestasi, malnutrizione in ICU)"],
    indicationsSecondary: ["Intossicazione da rodenticidi superwarfarinici (dosi alte e prolungate)"],
    dosing: [
      { pathology: "Emorragia maggiore da Warfarin (+ PCC immediato)", route: "EV lenta", dose: "5–10 mg EV diluita in 50 mL SF/G5% in 20–30 minuti (lenta per evitare reazioni anafilattoidi!)" },
      { pathology: "INR elevato (>10) senza emorragia", route: "OS", dose: "2,5–5 mg OS (la via orale è più sicura della EV se non c'è emergenza; EVITARE la via SC/IM per assorbimento imprevedibile ed ematomi!)" }
    ],
    contraindications: ["Ipersensibilità nota (cautela con somministrazione EV rapida per rischio anafilattoide)"],
    sideEffects: ["Reazioni anafilattoidi gravi (ipotensione, broncospasmo, arresto — solo con EV rapida: infondere sempre diluita in 20–30 min!)", "Resistenza temporanea al warfarin nei giorni successivi se dosi elevate (10 mg)"],
    infusion: null
  }
];
