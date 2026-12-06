// Prontuario Anestesia, Rianimazione ed Emergenza — Parte 1 (Farmaci 1-40: A - I)
window.DRUGS_PART1 = [
  {
    id: "abciximab",
    name: "Abciximab",
    intlName: "Abciximab",
    drugClass: "Antiaggregante piastrinico — Anticorpo monoclonale inibitore della glicoproteina IIb/IIIa",
    tags: ["Coagulazione"],
    summary: "Frammento Fab di anticorpo monoclonale chimerico che blocca il recettore piastrinico GP IIb/IIIa impedendo il legame del fibrinogeno e l'aggregazione piastrinica.",
    indicationsMain: ["Prevenzione complicanze ischemiche cardiache in angioplastica coronarica (PCI) ad alto rischio", "Angina instabile/NSTEMI non responsiva in attesa di PCI entro 24h"],
    indicationsSecondary: ["Trombo coronarico intraprocedurale (bail-out durante PCI)"],
    dosing: [
      { pathology: "PCI / Sindrome coronarica acuta (bail-out)", route: "EV", dose: "Bolo 0,25 mg/kg EV 10–60 min prima della PCI, seguito da infusione continua 0,125 mcg/kg/min (max 10 mcg/min) per 12 ore" }
    ],
    contraindications: ["Emorragia interna attiva", "Ictus negli ultimi 2 anni", "Chirurgia maggiore o trauma cranico/spinale recente (<2 mesi)", "Trombocitopenia (<100.000/mm³)", "Ipertensione grave non controllata", "Diatesi emorragica o INR >1,2"],
    sideEffects: ["Emorragie maggiori e minori", "Trombocitopenia acuta severa (monitorare piastrine a 2–4h e 24h)", "Ipotensione", "Bradicardia", "Reazioni anafilattiche (rare)"],
    infusion: { unit: "mcg/kg/min", min: 0.05, max: 0.125, defaultDose: 0.125, maxAbsMcgMin: 10, dilutions: [{ label: "10 mg in 50 mL (200 mcg/mL)", mg: 10, ml: 50 }, { label: "10 mg in 250 mL (40 mcg/mL)", mg: 10, ml: 250 }], steps: [0.05, 0.075, 0.1, 0.125] }
  },
  {
    id: "acetilsalicilato_lisina",
    name: "Acetilsalicilato di Lisina (ASA EV)",
    intlName: "Lysine Acetylsalicylate (IV Aspirin)",
    drugClass: "FANS / Antiaggregante piastrinico — Inibitore irreversibile della COX-1",
    tags: ["Coagulazione", "Analgesia"],
    summary: "Sale idrosolubile dell'acido acetilsalicilico somministrabile per via endovenosa o intramuscolare; inibisce irreversibilmente la cicloossigenasi-1 piastrinica riducendo la sintesi di trombossano A2.",
    indicationsMain: ["Sindrome coronarica acuta (STEMI / NSTEMI) quando la via orale non è praticabile", "Dolore acuto lieve-moderato e febbre elevata refrattaria"],
    indicationsSecondary: ["Pericardite acuta (in associazione a colchicina)", "Prevenzione secondaria tromboembolica acuta"],
    dosing: [
      { pathology: "Sindrome coronarica acuta (carico EV)", route: "EV", dose: "250–500 mg EV (equivalenti a ~150–300 mg di ASA) in bolo lento" },
      { pathology: "Dolore acuto / Febbre elevata", route: "EV / IM", dose: "500–1000 mg EV lenta o IM ogni 6–8 ore (max 3–4 g/die)" }
    ],
    contraindications: ["Ulcera peptica attiva o emorragia gastrointestinale", "Asma indotta da FANS/salicilati (triade di Samter)", "Diatesi emorragica severa", "Insufficienza renale o epatica grave", "Terzo trimestre di gravidanza", "Bambini/adolescenti con infezioni virali (rischio sindrome di Reye)"],
    sideEffects: ["Gastropatia erosiva ed emorragia GI", "Broncospasmo in soggetti sensibili", "Prolungamento del tempo di sanguinamento", "Nefrotossicità", "Acufeni a dosi elevate"],
    infusion: null
  },
  {
    id: "acido_tranexamico",
    name: "Acido Tranexamico",
    intlName: "Tranexamic Acid (TXA)",
    drugClass: "Antifibrinolitico — Analogo sintetico della lisina",
    tags: ["Coagulazione", "Emergenza"],
    summary: "Blocca reversibilmente i siti di legame della lisina sul plasminogeno, impedendone la conversione in plasmina e stabilizzando il coagulo di fibrina.",
    indicationsMain: ["Emorragia maggiore da trauma (entro 3 ore dall'evento — studio CRASH-2)", "Emorragia post-partum (entro 3 ore — studio WOMAN)", "Riduzione sanguinamento in cardiochirurgia e chirurgia ortopedica/maggiore"],
    indicationsSecondary: ["Epistassi severa (uso topico/EV)", "Emottisi (nebulizzato/EV)", "Angioedema ereditario"],
    dosing: [
      { pathology: "Trauma maggiore / Emorragia post-partum", route: "EV", dose: "1 g EV in 10 min (entro 3h), seguito da 1 g in infusione EV continua in 8 ore" },
      { pathology: "Chirurgia maggiore / Cardiochirurgia", route: "EV", dose: "10–15 mg/kg EV in 10–15 min prima dell'incisione, poi 1–2 mg/kg/h se indicato" },
      { pathology: "Epistassi / Emottisi locale", route: "Topica / Nebulizzata", dose: "500 mg imbibiti su garza o nebulizzati in 5 mL SF" }
    ],
    contraindications: ["Trombosi venosa o arteriosa acuta attiva", "Storia di convulsioni (relativa, soprattutto ad alte dosi)", "Ematuria massiva delle alte vie urinarie (rischio ostruzione ureterale da coaguli)", "CID con fibrinolisi reattiva"],
    sideEffects: ["Convulsioni dose-dipendenti (antagonismo GABA-A, specie in cardiochirurgia)", "Eventi tromboembolici (TVP/EP)", "Ipotensione se infuso troppo rapidamente", "Nausea e disturbi visivi del colore"],
    infusion: null
  },
  {
    id: "acido_valproico",
    name: "Acido Valproico (Valproato di Sodio)",
    intlName: "Valproic Acid / Sodium Valproate",
    drugClass: "Antiepilettico ad ampio spettro",
    tags: ["Emergenza"],
    summary: "Aumenta la disponibilità cerebrale di GABA e blocca i canali del sodio voltaggio-dipendenti e i canali del calcio tipo T; ha ottimo profilo emodinamico nello stato epilettico.",
    indicationsMain: ["Stato epilettico convulsivo di seconda linea (dopo benzodiazepine)", "Crisi epilettiche generalizzate o focali in emergenza"],
    indicationsSecondary: ["Profilassi crisi post-neurochirurgiche", "Stato epilettico non convulsivo"],
    dosing: [
      { pathology: "Stato epilettico (2ª linea)", route: "EV", dose: "Carico 40 mg/kg EV (max 3000 mg) in 10–15 min (velocità max 3–6 mg/kg/min)" },
      { pathology: "Mantenimento EV", route: "EV", dose: "10–15 mg/kg/die divisi in 2–3 dosi o infusione 1–2 mg/kg/h (monitorare valproemia)" }
    ],
    contraindications: ["Epatopatia grave attiva", "Disturbi del ciclo dell'urea / malattie mitocondriali (mutazioni POLG)", "Porfiria", "Gravidanza (elevata teratogenicità — usare solo se nessuna alternativa sicura)"],
    sideEffects: ["Epatotossicità e iperammoniemia (encefalopatia iperammoniemica anche con transaminasi normali)", "Piastrinopenia e alterazioni coagulative", "Pancreatite acuta", "Sedazione lieve", "Tremore"],
    infusion: null
  },
  {
    id: "adenosina",
    name: "Adenosina",
    intlName: "Adenosine",
    drugClass: "Antiaritmico (Classe V / Nucleoside endogeno)",
    tags: ["Arrh", "Emergenza"],
    summary: "Nucleoside purinico ad emivita ultrabreve (<10 secondi) che attiva i recettori A1 del nodo AV, iperpolarizzando le cellule e determinando un blocco AV transitorio completo.",
    indicationsMain: ["Cardioversione farmacologica di tachicardia parossistica sopraventricolare (TPSV) da rientro nodale o AV", "Diagnosi differenziale di tachicardie a QRS stretto (smascheramento flutter atriale)"],
    indicationsSecondary: ["Tachicardia a QRS largo regolare monomorfa di probabile origine sopraventricolare con aberranza"],
    dosing: [
      { pathology: "TPSV (adulto)", route: "EV (bolo ultrarapido)", dose: "1ª dose: 6 mg EV in bolo rapidissimo (1–2 sec) seguito da flush immediato di 20 mL SF; se inefficace dopo 1–2 min: 12 mg; eventuale 3ª dose: 12 mg (o 18 mg)" },
      { pathology: "Via centrale / Paziente trapiantato / In terapia con dipiridamolo", route: "EV", dose: "Ridurre dose iniziale a 3 mg EV" }
    ],
    contraindications: ["Blocco AV di 2° o 3° grado (senza pacemaker)", "Sindrome del seno malato", "Asma bronchiale grave / broncospasmo attivo", "Fibrillazione atriale pre-eccitata (WPW — rischio degenerazione in FV)"],
    sideEffects: ["Asistolia transitoria (2–5 sec) e senso di morte imminente", "Flushing facciale", "Dispnea e broncospasmo", "Dolore toracico transitorio", "Nausea"],
    infusion: null
  },
  {
    id: "adrenalina",
    name: "Adrenalina (Epinefrina)",
    intlName: "Epinephrine",
    drugClass: "Catecolamina endogena — Agonista adrenergico α1, α2, β1, β2",
    tags: ["BP++", "Ino++", "Emergenza"],
    summary: "Simpaticomimetico potente dose-dipendente: a basse dosi prevalgono effetti β1/β2 (inotropo, cronotropo, broncodilatatore); a dosi medio-alte domina la vasocostrizione α1 sistemica.",
    indicationsMain: ["Arresto cardiaco (ACLS/ALS)", "Shock anafilattico (farmaco di prima scelta)", "Shock cardiogeno/distributivo con ipotensione refrattaria", "Bradicardia sintomatica refrattaria ad atropina"],
    indicationsSecondary: ["Asma grave refrattario / Croup severo (nebulizzata)", "Adiuvante con anestetici locali per vasocostrizione"],
    dosing: [
      { pathology: "Arresto cardiaco (FV/TV senza polso, PEA, Asistolia)", route: "EV / IO", dose: "1 mg EV/IO (10 mL di 1:10.000 o 1 mL di 1:1.000 + flush) ogni 3–5 minuti" },
      { pathology: "Shock anafilattico (adulto)", route: "IM (1ª scelta)", dose: "0,5 mg IM (0,5 mL di 1:1.000) nella faccia antero-laterale della coscia; ripetibile ogni 5–15 min. Se refrattario: infusione EV 0,05–0,1 mcg/kg/min" },
      { pathology: "Shock anafilattico (pediatrico)", route: "IM", dose: "0,01 mg/kg IM (max 0,3–0,5 mg/dose)" },
      { pathology: "Shock / Bradicardia sintomatica", route: "Infusione EV", dose: "0,02–0,5 mcg/kg/min (o 2–10 mcg/min in bradicardia) titolando su PAM e FC" },
      { pathology: "Croup / Edema laringeo", route: "Inalatoria (nebulizzata)", dose: "3–5 mg (3–5 mL di 1:1.000) nebulizzati con O2" }
    ],
    contraindications: ["Nessuna controindicazione assoluta in arresto cardiaco o anafilassi", "Cautela in cardiopatia ischemica acuta, tachiaritmie severe, ipertiroidismo, feocromocitoma"],
    sideEffects: ["Tachiaritmie ventricolari e sopraventricolari", "Ischemia miocardica e aumento consumo O2", "Crisi ipertensiva ed emorragia cerebrale (se bolo EV improprio in anafilassi)", "Iperglicemia e acidosi lattica", "Ipokaliemia", "Necrosi tissutale da stravaso"],
    infusion: { unit: "mcg/kg/min", min: 0.01, max: 0.5, defaultDose: 0.05, dilutions: [{ label: "4 mg in 50 mL (80 mcg/mL)", mg: 4, ml: 50 }, { label: "5 mg in 50 mL (100 mcg/mL)", mg: 5, ml: 50 }, { label: "10 mg in 50 mL (200 mcg/mL)", mg: 10, ml: 50 }], steps: [0.02, 0.05, 0.1, 0.2, 0.3, 0.5] }
  },
  {
    id: "aloperidolo",
    name: "Aloperidolo",
    intlName: "Haloperidol",
    drugClass: "Antipsicotico tipico (Butirrofenone) — Antagonista dopaminergico D2",
    tags: ["Anestesia", "Emergenza"],
    summary: "Neurolettico ad alta potenza con spiccato blocco dei recettori D2 centrali; minimo effetto depressivo respiratorio ma rischio di prolungamento del tratto QTc.",
    indicationsMain: ["Delirium iperattivo in Terapia Intensiva", "Agitazione psicomotoria acuta severa"],
    indicationsSecondary: ["Prevenzione e trattamento di nausea e vomito post-operatorio (PONV) a basse dosi", "Singhiozzo intrattabile"],
    dosing: [
      { pathology: "Delirium / Agitazione acuta in ICU", route: "EV / IM", dose: "2,5–5 mg EV lenta o IM (nell'anziano iniziare con 0,5–1 mg); ripetibile ogni 30–60 min se necessario (monitorare QTc)" },
      { pathology: "PONV (nausea/vomito post-operatorio)", route: "EV", dose: "0,5–1 mg EV" }
    ],
    contraindications: ["Prolungamento del QTc (>500 ms) o storia di Torsione di Punta", "Malattia di Parkinson e Demenza a corpi di Lewy", "Coma / depressione grave del SNC", "Feocromocitoma"],
    sideEffects: ["Prolungamento QTc e Torsione di Punta", "Sintomi extrapiramidali (distonia acuta, acatisia)", "Sindrome neurolettica maligna (rara ma grave)", "Ipotensione ortostatica"],
    infusion: null
  },
  {
    id: "alteplase",
    name: "Alteplase (rt-PA)",
    intlName: "Alteplase (Recombinant Tissue Plasminogen Activator)",
    drugClass: "Trombolitico / Fibrinolitico — Attivatore tissutale ricombinante del plasminogeno",
    tags: ["Coagulazione", "Emergenza"],
    summary: "Enzima fibrino-specifico che converte il plasminogeno legato alla fibrina in plasmina, determinando la lisi rapida del trombo.",
    indicationsMain: ["Ictus ischemico acuto (entro 4,5 ore dall'esordio)", "Embolia polmonare massiva ad alto rischio (con shock/ipotensione)", "STEMI quando la PCI primaria non è disponibile nei tempi"],
    indicationsSecondary: ["Arresto cardiaco da sospetta embolia polmonare massiva", "Disostruzione cateteri venosi centrali (basse dosi locali)"],
    dosing: [
      { pathology: "Ictus ischemico acuto", route: "EV", dose: "0,9 mg/kg (max 90 mg): 10% in bolo EV in 1 min, restante 90% in infusione EV in 60 min" },
      { pathology: "Embolia polmonare ad alto rischio (shock)", route: "EV", dose: "100 mg EV in 2 ore (10 mg bolo in 1–2 min + 90 mg in 2h); in arresto cardiaco: 50 mg bolo EV ripetibile dopo 15 min" },
      { pathology: "STEMI (schema accelerato)", route: "EV", dose: "15 mg bolo EV, poi 0,75 mg/kg in 30 min (max 50 mg), poi 0,5 mg/kg in 60 min (max 35 mg); max totale 100 mg" }
    ],
    contraindications: ["Emorragia intracranica attiva o pregressa", "Ictus ischemico o trauma cranico grave <3 mesi", "Chirurgia intracranica/spinale recente", "Sanguinamento interno attivo", "Sospetta dissezione aortica", "PA >185/110 mmHg refrattaria (nell'ictus)", "Piastrine <100.000/mm³ o anticoagulazione terapeutica attiva (DOAC/INR >1,7)"],
    sideEffects: ["Emorragia intracranica (complicanza più temibile)", "Emorragie sistemiche maggiori", "Angioedema orolinguale (specie in pazienti in ACE-inibitori)", "Aritmie da riperfusione"],
    infusion: null
  },
  {
    id: "aminofillina",
    name: "Aminofillina",
    intlName: "Aminophylline",
    drugClass: "Broncodilatatore metilxantinico (Teofillina + Etilendiammina)",
    tags: ["Emergenza"],
    summary: "Inibitore non selettivo delle fosfodiesterasi e antagonista dei recettori dell'adenosina; induce broncodilatazione, lieve stimolazione diaframmatica e diuresi, con indice terapeutico stretto.",
    indicationsMain: ["Asma acuto grave refrattario a β2-agonisti, anticolinergici e corticosteroidi", "Riacutizzazione grave di BPCO"],
    indicationsSecondary: ["Antagonismo degli effetti avversi da dipiridamolo/adenosina", "Bradicardia post-trapianto cardiaco (off-label)"],
    dosing: [
      { pathology: "Broncospasmo grave refrattario (non in terapia con teofillina)", route: "EV", dose: "Carico 5 mg/kg EV lenta in 20–30 min, poi infusione 0,5 mg/kg/h (ridurre a 0,2–0,3 mg/kg/h in anziani, scompenso cardiaco o epatopatia)" }
    ],
    contraindications: ["Tachiaritmie acute non controllate", "Infarto miocardico acuto recente", "Epilessia non controllata", "Ipersensibilità all'etilendiammina"],
    sideEffects: ["Tachicardia e aritmie ventricolari/sopraventricolari", "Convulsioni", "Nausea, vomito, reflusso", "Ipotensione se infusa rapidamente", "Ipokaliemia"],
    infusion: null
  },
  {
    id: "amiodarone",
    name: "Amiodarone",
    intlName: "Amiodarone",
    drugClass: "Antiaritmico di Classe III (bloccante canali K+, con attività su Na+, Ca2+ e β-recettori)",
    tags: ["Arrh", "Emergenza"],
    summary: "Antiaritmico ad ampio spettro che prolunga la durata del potenziale d'azione e il periodo refrattario senza deprimere significativamente la contrattilità miocardica.",
    indicationsMain: ["Arresto cardiaco con FV / TV senza polso refrattaria a 3 defibrillazioni", "Tachicardia ventricolare stabile", "Fibrillazione atriale / Flutter atriale (controllo del ritmo o della frequenza in scompenso)"],
    indicationsSecondary: ["Prevenzione recidive di aritmie ventricolari maligne", "Tachiaritmie post-cardiochirurgia"],
    dosing: [
      { pathology: "Arresto cardiaco (FV/TV senza polso)", route: "EV / IO", dose: "300 mg EV/IO in bolo dopo il 3° shock (diluiti in 20 mL G5%); eventuale 2ª dose 150 mg dopo il 5° shock" },
      { pathology: "TV stabile / FA parossistica", route: "EV", dose: "Carico 150–300 mg EV in 10–30 min (in G5%), seguito da infusione 900 mg nelle 24 ore (es. 1 mg/min per 6h poi 0,5 mg/min per 18h)" }
    ],
    contraindications: ["Bradicardia sinusale severa o blocco AV 2°–3° grado senza pacemaker", "Shock cardiogeno grave (relativa)", "Distiroidismo severo", "Ipersensibilità allo iodio", "Prolungamento severo del QTc / Torsione di Punta"],
    sideEffects: ["Ipotensione (da solvente polisorbato-80 durante infusione rapida)", "Bradicardia e blocco AV", "Flebite (preferire CVC per infusioni prolungate)", "Prolungamento QTc", "Tossicità cronica tiroidea, polmonare, epatica e corneale"],
    infusion: null
  },
  {
    id: "atropina",
    name: "Atropina",
    intlName: "Atropine Sulfate",
    drugClass: "Anticolinergico / Parasimpaticolitico — Antagonista muscarinico competitivo",
    tags: ["Arrh", "Emergenza"],
    summary: "Blocca i recettori muscarinici dell'acetilcolina, aumentando l'automatismo del nodo del seno e la conduzione AV e riducendo le secrezioni bronchiali/salivari.",
    indicationsMain: ["Bradicardia sinusale sintomatica o blocco AV nodale (1° grado / 2° grado Mobitz I)", "Intossicazione da organofosfati, carbammati o funghi muscarinici"],
    indicationsSecondary: ["Premedicazione antisecretiva in anestesia", "In associazione a neostigmina per il decurarizzazione (blocco effetti muscarinici)"],
    dosing: [
      { pathology: "Bradicardia sintomatica (adulto)", route: "EV", dose: "0,5–1 mg EV in bolo ogni 3–5 min fino a un massimo di 3 mg (evitare dosi <0,5 mg per rischio bradicardia paradossa)" },
      { pathology: "Intossicazione da organofosfati", route: "EV", dose: "1–3 mg EV iniziali, raddoppiando la dose ogni 5 min fino ad asciugamento delle secrezioni bronchiali (atropinizzazione)" },
      { pathology: "Decurarizzazione con neostigmina", route: "EV", dose: "0,015–0,02 mg/kg EV (circa 0,5–1 mg)" }
    ],
    contraindications: ["Glaucoma ad angolo chiuso (relativa in emergenza)", "Ipertrofia prostatica con ritenzione urinaria", "Ileo paralitico / megacolon tossico", "Tachiaritmie", "Inefficace nei blocchi AV sottonodali (Mobitz II / 3° grado a QRS largo) e nel cuore trapiantato"],
    sideEffects: ["Tachicardia e aumento consumo miocardico O2", "Midriasi e cicloplegia", "Secchezza delle fauci", "Ritenzione urinaria", "Delirium anticolinergico (specie negli anziani)"],
    infusion: null
  },
  {
    id: "betametasone",
    name: "Betametasone",
    intlName: "Betamethasone",
    drugClass: "Corticosteroide sintetico a lunga durata d'azione",
    tags: ["Emergenza"],
    summary: "Glucocorticoide molto potente con attività mineralcorticoide quasi nulla; riduce rapidamente edema tissutale, risposta infiammatoria e iperreattività bronchiale.",
    indicationsMain: ["Reazioni allergiche acute / edema laringeo / anafilassi (terapia adiuvante dopo adrenalina)", "Crisi asmatica acuta", "Edema cerebrale peritumorale"],
    indicationsSecondary: ["Maturazione polmonare fetale in minaccia di parto pretermine (12 mg IM × 2 dosi a 24h)", "Prevenzione PONV"],
    dosing: [
      { pathology: "Reazione allergica acuta / Edema laringeo / Asma", route: "EV / IM", dose: "4–8 mg EV lenta o IM (ripetibile fino a 16–24 mg/die nei casi gravi)" },
      { pathology: "Maturazione polmonare fetale", route: "IM", dose: "12 mg IM ogni 24 ore per 2 dosi" }
    ],
    contraindications: ["Infezioni micotiche sistemiche non trattate", "Ulcera peptica perforata", "Ipersensibilità al principio attivo (in emergenza valutare sempre rischio/beneficio)"],
    sideEffects: ["Iperglicemia", "Ipertensione e ritenzione idrica (lieve)", "Gastrite/ulcera peptica", "Agitazione/insonnia", "Immunosoppressione e ritardo guarigione ferite"],
    infusion: null
  },
  {
    id: "bicarbonato_sodio",
    name: "Bicarbonato di Sodio (8,4% / 1,4%)",
    intlName: "Sodium Bicarbonate",
    drugClass: "Alcalinizzante sistemico / Tampone acido-base",
    tags: ["Emergenza"],
    summary: "Fornisce ioni bicarbonato (1 mEq/mL nella soluzione 8,4%) per tamponare l'acidosi metabolica grave, alcalinizzare le urine e spostare il potassio nello spazio intracellulare.",
    indicationsMain: ["Intossicazione da antidepressivi triciclici o bloccanti canali Na+ (con QRS >100 ms)", "Iperkaliemia severa con acidosi metabolica", "Acidosi metabolica grave (pH <7,10–7,15) con instabilità emodinamica"],
    indicationsSecondary: ["Alcalinizzazione urinaria in intossicazione da salicilati/fenobarbital o rabdomiolisi"],
    dosing: [
      { pathology: "Intossicazione da TCA / Iperkaliemia grave / Acidosi pH <7,1", route: "EV", dose: "1 mEq/kg (1 mL/kg di soluzione 8,4%) EV lenta; guidare dosi successive su EGA arterioso (formula deficit: 0,3 × peso × BE, infondere metà)" },
      { pathology: "Alcalinizzazione urinaria", route: "Infusione EV", dose: "150 mEq in 850 mL G5% a 150–250 mL/h (target pH urinario 7,5–8,0)" }
    ],
    contraindications: ["Alcalosi metabolica o respiratoria", "Ipocalcemia severa (peggiora il calcio ionizzato)", "Ipokaliemia grave", "Sovraccarico di sodio/edema polmonare acuto", "Uso routinario nell'arresto cardiaco (non raccomandato)"],
    sideEffects: ["Alcalosi metabolica e ipokaliemia", "Acidosi intracellulare paradossa (generazione di CO2 se ventilazione inadeguata)", "Ipernatriemia e sovraccarico volemico", "Ipocalcemia ionizzata", "Necrosi tissutale da stravaso (soluzione 8,4% iperosmolare)"],
    infusion: null
  },
  {
    id: "bivalirudina",
    name: "Bivalirudina",
    intlName: "Bivalirudin",
    drugClass: "Anticoagulante — Inibitore diretto reversibile della trombina",
    tags: ["Coagulazione"],
    summary: "Polipeptide sintetico che inibisce direttamente la trombina libera e legata al coagulo senza richiedere antitrombina III; non causa trombocitopenia indotta da eparina (HIT).",
    indicationsMain: ["Anticoagulazione durante PCI (incluso STEMI)", "Anticoagulazione in pazienti con Trombocitopenia Indotta da Eparina (HIT) confermata o sospetta"],
    indicationsSecondary: ["Anticoagulazione in ECMO / cardiochirurgia nei pazienti con HIT"],
    dosing: [
      { pathology: "PCI / STEMI", route: "EV", dose: "Bolo 0,75 mg/kg EV seguito da infusione 1,75 mg/kg/h per la durata della procedura (ridurre a 1,4 mg/kg/h se ClCr 30–59 mL/min)" },
      { pathology: "HIT in Terapia Intensiva", route: "Infusione EV", dose: "0,15–0,2 mg/kg/h EV senza bolo (ridurre a 0,05–0,1 mg/kg/h in IRC) titolando su aPTT 1,5–2,5× basale" }
    ],
    contraindications: ["Sanguinamento attivo maggiore", "Ipertensione grave non controllata", "Endocardite batterica subacuta", "Insufficienza renale severa (ClCr <30 mL/min) per schema PCI standard"],
    sideEffects: ["Emorragie maggiori e minori", "Trombosi acuta di stent (se sospesa bruscamente post-PCI)", "Ipotensione", "Nessun antidoto specifico (emivita breve ~25 min in funzione renale normale)"],
    infusion: null
  },
  {
    id: "calcio_cloruro",
    name: "Calcio Cloruro 10%",
    intlName: "Calcium Chloride 10%",
    drugClass: "Elettrolita / Stabilizzatore di membrana miocardica",
    tags: ["Emergenza"],
    summary: "Fornisce 3 volte più calcio elementare rispetto al calcio gluconato (10 mL di CaCl2 10% = 1 g = ~272 mg Ca2+ = 13,6 mEq). Stabilizza istantaneamente la membrana miocardica.",
    indicationsMain: ["Iperkaliemia grave con alterazioni ECG", "Intossicazione da calcio-antagonisti", "Ipocalcemia sintomatica grave (tetania, shock, trasfusione massiva)", "Ipermagnesiemia sintomatica"],
    indicationsSecondary: ["Arresto cardiaco da iperkaliemia o ipocalcemia"],
    dosing: [
      { pathology: "Iperkaliemia con alterazioni ECG / Ipocalcemia grave", route: "EV (preferibilmente CVC)", dose: "500–1000 mg (5–10 mL di soluzione 10%) EV lenta in 3–5 min sotto monitoraggio ECG; ripetibile dopo 5–10 min" },
      { pathology: "Intossicazione da calcio-antagonisti", route: "EV / Infusione CVC", dose: "1 g (10 mL) EV in 5 min (ripetibile fino a 3–4 g), poi infusione 20–50 mg/kg/h monitorando Ca2+ ionizzato" }
    ],
    contraindications: ["Ipercalcemia", "Intossicazione digitalica (rischio aritmie fatali — usare solo se strettamente necessario e molto lentamente)", "Incompatibile nella stessa linea con bicarbonato di sodio (precipitazione)"],
    sideEffects: ["Necrosi tissutale severa in caso di stravaso (preferire accesso venoso centrale)", "Bradicardia e aritmie se infuso troppo rapidamente", "Vampate, sapore metallico", "Vasospasmo coronarico/cerebrale"],
    infusion: null
  },
  {
    id: "calcio_gluconato",
    name: "Calcio Gluconato 10%",
    intlName: "Calcium Gluconate 10%",
    drugClass: "Elettrolita / Stabilizzatore di membrana miocardica",
    tags: ["Emergenza"],
    summary: "Sale di calcio meno irritante per le vene periferiche rispetto al cloruro; 10 mL al 10% (1 g) contengono ~93 mg di calcio elementare (4,65 mEq, circa un terzo del cloruro).",
    indicationsMain: ["Iperkaliemia con alterazioni ECG (via venosa periferica)", "Ipocalcemia acuta sintomatica / post-trasfusione massiva", "Ipermagnesiemia sintomatica (antidoto del MgSO4)"],
    indicationsSecondary: ["Ustioni chimiche da acido fluoridrico (gel topico o EV)", "Intossicazione da calcio-antagonisti"],
    dosing: [
      { pathology: "Iperkaliemia con modifiche ECG / Ipocalcemia acuta", route: "EV", dose: "1–3 g (10–30 mL di soluzione 10%) EV lenta in 5–10 min sotto monitoraggio ECG" },
      { pathology: "Infusione di mantenimento ipocalcemia", route: "Infusione EV", dose: "0,5–1,5 mg/kg/h di calcio elementare (monitorare Ca2+ ionizzato ogni 4–6h)" }
    ],
    contraindications: ["Ipercalcemia", "Intossicazione da digossina (cautela estrema)", "Incompatibile nella stessa via con bicarbonati o fosfati"],
    sideEffects: ["Bradicardia, ipotensione se bolo troppo rapido", "Irritazione venosa locale (minore rispetto al CaCl2)", "Senso di calore/flushing"],
    infusion: null
  },
  {
    id: "cangrelor",
    name: "Cangrelor",
    intlName: "Cangrelor",
    drugClass: "Antiaggregante piastrinico — Inibitore diretto reversibile P2Y12 (EV)",
    tags: ["Coagulazione"],
    summary: "Analogo dell'ATP ad azione immediata (<2 min) ed emivita plasmatica di 3–6 minuti; ripristina la funzione piastrinica entro 60 minuti dalla sospensione.",
    indicationsMain: ["Riduzione eventi trombotici durante PCI in pazienti non pretrattati con inibitore P2Y12 orale"],
    indicationsSecondary: ["Terapia ponte (bridging) perioperatoria a basso dosaggio in pazienti con stent coronarico recente che devono sospendere P2Y12 orale"],
    dosing: [
      { pathology: "PCI (dose standard)", route: "EV", dose: "Bolo 30 mcg/kg EV prima della PCI seguito subito da infusione 4 mcg/kg/min per almeno 2 ore (o durata PCI)" },
      { pathology: "Bridging perioperatorio (off-label)", route: "Infusione EV", dose: "0,75 mcg/kg/min EV senza bolo (sospendere 1–6h prima della chirurgia)" }
    ],
    contraindications: ["Emorragia attiva o elevato rischio emorragico", "Storia di ictus o TIA"],
    sideEffects: ["Emorragie", "Dispnea transitoria", "Peggioramento funzione renale (raro)"],
    infusion: { unit: "mcg/kg/min", min: 0.5, max: 4.0, defaultDose: 4.0, dilutions: [{ label: "50 mg in 250 mL (200 mcg/mL)", mg: 50, ml: 250 }], steps: [0.75, 1.0, 2.0, 4.0] }
  },
  {
    id: "carbone_attivato",
    name: "Carbone Attivato",
    intlName: "Activated Charcoal",
    drugClass: "Adsorbente gastrointestinale / Decontaminante tossicologico",
    tags: ["Emergenza"],
    summary: "Polvere altamente porosa ad ampia superficie adsorbente che lega numerosi farmaci e tossici nel tratto gastroenterico impedendone l'assorbimento sistemico.",
    indicationsMain: ["Intossicazioni acute per ingestione di sostanze adsorbili entro 1–2 ore (es. paracetamolo, TCA, barbiturici, carbamazepina, teofillina)"],
    indicationsSecondary: ["Dosi ripetute (MDAC) per farmaci a ricircolo entero-epatico (carbamazepina, dapsone, fenobarbital, chinino, teofillina)"],
    dosing: [
      { pathology: "Decontaminazione acuta (singola dose)", route: "OS / SNG", dose: "Adulto: 50 g (o 1 g/kg, max 100 g) in sospensione acquosa per OS o via SNG (solo a vie aeree protette!)" },
      { pathology: "Dosi multiple (MDAC)", route: "OS / SNG", dose: "25–50 g ogni 4 ore (o 12,5 g/h)" }
    ],
    contraindications: ["Vie aeree non protette in paziente soporoso/comatoso (rischio polmonite ab ingestis fatale — intubare prima!)", "Ingestione di caustici (acidi/alcali), idrocarburi, alcoli (etanolo/metanolo), metalli (ferro, litio)", "Ostruzione o perforazione intestinale"],
    sideEffects: ["Polmonite da aspirazione (grave)", "Vomito", "Stipsi / occlusione intestinale", "Feci nere"],
    infusion: null
  },
  {
    id: "cisatracurio",
    name: "Cisatracurio",
    intlName: "Cisatracurium Besylate",
    drugClass: "Bloccante neuromuscolare (Miorilassante) non depolarizzante benzilisochinolinico",
    tags: ["Miorilassanti", "Anestesia"],
    summary: "Miorilassante a durata intermedia eliminato tramite degradazione spontanea di Hofmann (indipendente da fegato e rene); non libera istamina e offre eccellente stabilità emodinamica.",
    indicationsMain: ["Intubazione endotracheale e miorisoluzione chirurgica (ideale in insufficienza renale/epatica)", "Miorisoluzione continua in ARDS severa (PaO2/FiO2 <150)"],
    indicationsSecondary: ["Controllo brividi in ipotermia terapeutica", "Facilitazione ventilazione meccanica in ICU"],
    dosing: [
      { pathology: "Intubazione endotracheale (elettiva)", route: "EV", dose: "0,15–0,2 mg/kg EV (onset 2–3 min; durata 45–60 min; NON ideale per RSI)" },
      { pathology: "Mantenimento intraoperatorio (boli)", route: "EV", dose: "0,03 mg/kg EV ogni 20–30 min guidato da TOF" },
      { pathology: "Infusione continua in ICU / ARDS", route: "Infusione EV", dose: "1–3 mcg/kg/min (0,06–0,18 mg/kg/h) titolando su sincronia ventilatoria / TOF" }
    ],
    contraindications: ["Ipersensibilità nota al cisatracurio o all'acido benzensolfonico", "Impossibilità di ventilare/intubare il paziente (senza adeguato piano di gestione vie aeree)"],
    sideEffects: ["Blocco neuromuscolare residuo (monitorare TOF)", "Debolezza acquisita in ICU (se infusione prolungata con steroidi)", "Bradicardia / ipotensione (rare)", "Reazioni anafilattiche (rare)"],
    infusion: { unit: "mcg/kg/min", min: 0.5, max: 3.5, defaultDose: 1.5, dilutions: [{ label: "100 mg in 50 mL (2000 mcg/mL)", mg: 100, ml: 50 }, { label: "50 mg in 50 mL (1000 mcg/mL)", mg: 50, ml: 50 }], steps: [0.5, 1.0, 1.5, 2.0, 3.0] }
  },
  {
    id: "clevidipina",
    name: "Clevidipina",
    intlName: "Clevidipine",
    drugClass: "Antipertensivo — Calcio-antagonista diidropiridinico arteriolare ad azione ultrabreve",
    tags: ["BP--"],
    summary: "Vasodilatatore arteriolare puro metabolizzato rapidamente dalle esterasi plasmatiche (emivita ~1 minuto), consentendo un controllo millimetrico della pressione arteriosa senza tachicardia riflessa marcata.",
    indicationsMain: ["Emergenze ipertensive", "Controllo rapido della pressione arteriosa in ambito perioperatorio (cardiochirurgia, neurochirurgia)"],
    indicationsSecondary: ["Ipertensione acuta in ictus emorragico o dissezione aortica (dopo β-bloccante)"],
    dosing: [
      { pathology: "Emergenza ipertensiva / Perioperatorio", route: "Infusione EV", dose: "Inizio 1–2 mg/h EV; raddoppiare ogni 90 sec–2 min fino a target (mantenimento usuale 4–6 mg/h; max 16–32 mg/h)" }
    ],
    contraindications: ["Allergia a soia o uova (emulsione lipidica)", "Alterazioni severe del metabolismo lipidico (iperlipidemia patologica, pancreatite lipemica)", "Stenosi aortica severa"],
    sideEffects: ["Ipotensione", "Tachicardia riflessa", "Cefalea", "Fibrillazione atriale", "Ipertrigliceridemia (considerare apporto calorico lipidico; sostituire flacone ogni 12h)"],
    infusion: { unit: "mg/h", min: 1, max: 32, defaultDose: 2, dilutions: [{ label: "Flacone pronto 0,5 mg/mL (25 mg / 50 mL)", mg: 25, ml: 50 }], steps: [1, 2, 4, 6, 8, 12, 16] }
  },
  {
    id: "clonidina",
    name: "Clonidina",
    intlName: "Clonidine",
    drugClass: "Agonista α2-adrenergico centrale",
    tags: ["BP--", "Anestesia", "Analgesia"],
    summary: "Riduce l'efflusso simpatico centrale determinando riduzione della PA, sedazione leggera, risparmio di oppioidi/anestetici e controllo del brivido post-operatorio.",
    indicationsMain: ["Urgenze/emergenze ipertensive", "Adiuvante in anestesia generale, loco-regionale e sedazione in ICU", "Trattamento del brivido post-operatorio (shivering)"],
    indicationsSecondary: ["Sindrome da astinenza da oppioidi/alcol", "Prevenzione delirium e agitazione da risveglio"],
    dosing: [
      { pathology: "Ipertensione acuta / Adiuvante anestesia", route: "EV lenta", dose: "75–150 mcg EV lenta in 10–15 min (ripetibile fino a 300–600 mcg/die)" },
      { pathology: "Brivido post-operatorio (Shivering)", route: "EV", dose: "75–150 mcg (1–2 mcg/kg) EV lenta" },
      { pathology: "Sedazione/Analgesia in ICU", route: "Infusione EV", dose: "0,3–1,5 mcg/kg/h (o 15–75 mcg/h)" },
      { pathology: "Adiuvante blocco periferico / spinale", route: "Perineurale / Intratecale", dose: "Perineurale: 1 mcg/kg (max 75–150 mcg); Intratecale: 15–45 mcg" }
    ],
    contraindications: ["Bradicardia severa (FC <50 bpm)", "Blocco AV di 2°–3° grado / malattia del nodo del seno", "Ipotensione severa / ipovolemia"],
    sideEffects: ["Ipotensione e bradicardia", "Sedazione", "Secchezza delle fauci", "Ipertensione di rimbalzo alla sospensione brusca dopo uso prolungato"],
    infusion: null
  },
  {
    id: "clorfenamina",
    name: "Clorfenamina (Clorfeniramina)",
    intlName: "Chlorpheniramine Maleate",
    drugClass: "Antistaminico anti-H1 di prima generazione",
    tags: ["Emergenza"],
    summary: "Antagonista competitivo dei recettori istaminici H1; riduce orticaria, prurito ed eritema nelle reazioni allergiche (NON sostituisce mai l'adrenalina nell'anafilassi).",
    indicationsMain: ["Reazioni allergiche acute, orticaria, angioedema", "Terapia adiuvante di seconda linea nell'anafilassi (dopo stabilizzazione con adrenalina)"],
    indicationsSecondary: ["Premedicazione reazioni da mezzo di contrasto o trasfusionali"],
    dosing: [
      { pathology: "Reazione allergica acuta / Anafilassi (adiuvante)", route: "EV / IM", dose: "Adulto: 10 mg EV lenta (in 1 min) o IM; ripetibile ogni 6–8 ore (max 40 mg/die)" },
      { pathology: "Pediatrico (6–12 anni)", route: "EV / IM", dose: "5 mg EV lenta o IM" }
    ],
    contraindications: ["Glaucoma ad angolo chiuso", "Ritenzione urinaria severa", "Pazienti in terapia con IMAO"],
    sideEffects: ["Sonnolenza e sedazione", "Effetti anticolinergici (bocca secca, visione offuscata, ritenzione urinaria)", "Ipotensione transitoria se infusa troppo rapidamente"],
    infusion: null
  },
  {
    id: "pcc",
    name: "Complesso Protrombinico Concentrato (PCC)",
    intlName: "4-Factor Prothrombin Complex Concentrate (4F-PCC)",
    drugClass: "Emostatico — Concentrato di fattori della coagulazione (II, VII, IX, X + Proteine C e S)",
    tags: ["Coagulazione", "Emergenza"],
    summary: "Ripristina immediatamente i fattori vitamina K-dipendenti con piccolo volume di infusione, consentendo il reversal rapido della coagulopatia da warfarin o da inibitori del fattore Xa.",
    indicationsMain: ["Emorragia maggiore o chirurgia urgente in pazienti in terapia con antagonisti della vitamina K (Warfarin / Acenocumarolo)", "Reversal d'emergenza di emorragia maggiore da DOAC anti-Xa (apixaban, rivaroxaban, edoxaban) se andexanet non disponibile"],
    indicationsSecondary: ["Coagulopatia da sanguinamento massivo guidata da test viscoelastici (ROTEM/TEG)"],
    dosing: [
      { pathology: "Reversal Warfarin (INR 2–4)", route: "EV", dose: "25 UI/kg EV lenta (max 2500 UI) + Vitamina K 5–10 mg EV" },
      { pathology: "Reversal Warfarin (INR 4–6 / >6)", route: "EV", dose: "35 UI/kg (INR 4–6) o 50 UI/kg (INR >6, max 5000 UI) + Vitamina K 10 mg EV" },
      { pathology: "Emorragia maggiore da anti-Xa (Apixaban/Rivaroxaban)", route: "EV", dose: "25–50 UI/kg EV (tipicamente 50 UI/kg o 2000 UI dose fissa)" }
    ],
    contraindications: ["Storia di trombocitopenia indotta da eparina (HIT — molti PCC contengono tracce di eparina!)", "CID attiva (valutare attentamente)", "Trombosi acuta recente (valutare rischio/beneficio in emorragia fatale)"],
    sideEffects: ["Eventi tromboembolici arteriosi e venosi (ictus, IMA, TVP/EP)", "Reazioni allergiche/febbrili", "HIT (per preparazioni contenenti eparina)"],
    infusion: null
  },
  {
    id: "dantrolene",
    name: "Dantrolene Sodico",
    intlName: "Dantrolene Sodium",
    drugClass: "Miorilassante ad azione diretta — Antagonista del recettore rianodinico (RyR1)",
    tags: ["Miorilassanti", "Emergenza"],
    summary: "Unico antidoto specifico dell'ipertermia maligna: blocca il rilascio di calcio dal reticolo sarcoplasmatico del muscolo scheletrico arrestando la crisi ipermetabolica.",
    indicationsMain: ["Ipertermia maligna (crisi acuta in anestesia da alogenati o succinilcolina)"],
    indicationsSecondary: ["Sindrome neurolettica maligna severa", "Ipertermia grave da serotonina/MDMA (off-label)"],
    dosing: [
      { pathology: "Crisi acuta di Ipertermia Maligna", route: "EV", dose: "Bolo iniziale 2,5 mg/kg EV rapida (ogni flacone da 20 mg va ricostituito con 60 mL di acqua p.p.i.); ripetere 1–2,5 mg/kg ogni 5–10 min fino a risoluzione (spesso fino a 10 mg/kg o più)" },
      { pathology: "Mantenimento post-crisi (24–48h)", route: "EV", dose: "1 mg/kg EV ogni 4–6 ore (o infusione 0,25 mg/kg/h) per almeno 24–48 ore" }
    ],
    contraindications: ["Nessuna controindicazione assoluta in crisi di ipertermia maligna", "Evitare associazione con calcio-antagonisti (rischio iperkaliemia grave e collasso cardiovascolare)"],
    sideEffects: ["Debolezza muscolare severa (può richiedere ventilazione meccanica)", "Flebite (pH alcalino ~9,5)", "Sovraccarico di liquidi/mannitolo (ogni flacone da 20 mg contiene 3 g di mannitolo)", "Epatotossicità (uso prolungato)", "Iperkaliemia con calcio-antagonisti"],
    infusion: null
  },
  {
    id: "dalteparina",
    name: "Dalteparina",
    intlName: "Dalteparin Sodium",
    drugClass: "Anticoagulante — Eparina a basso peso molecolare (EBPM / LMWH)",
    tags: ["Coagulazione"],
    summary: "Potenzia l'attività dell'antitrombina III con prevalente inibizione del fattore Xa rispetto alla trombina (IIa); farmacocinetica prevedibile senza necessità di monitoraggio aPTT routinario.",
    indicationsMain: ["Profilassi della tromboembolia venosa (TVP/EP) in chirurgia e medicina/ICU", "Trattamento di TVP ed embolia polmonare", "Angina instabile / NSTEMI"],
    indicationsSecondary: ["Prevenzione coagulazione nei circuiti di emodialisi"],
    dosing: [
      { pathology: "Profilassi TVP (chirurgia/ICU)", route: "SC", dose: "2500–5000 UI SC una volta al giorno (5000 UI/die ad alto rischio)" },
      { pathology: "Trattamento TVP / EP", route: "SC", dose: "200 UI/kg SC 1 volta/die (max 18.000 UI) oppure 100 UI/kg SC ogni 12 ore" },
      { pathology: "Sindrome coronarica acuta (NSTEMI)", route: "SC", dose: "120 UI/kg SC ogni 12 ore (max 10.000 UI/12h)" }
    ],
    contraindications: ["Emorragia maggiore attiva", "Storia di HIT (trombocitopenia indotta da eparina)", "Anestesia neurassiale entro 12h (dose profilattica) o 24h (dose terapeutica) dall'ultima dose", "Insufficienza renale severa (ClCr <30 mL/min — preferire ENF o monitorare anti-Xa)"],
    sideEffects: ["Emorragie", "Ematoma epidurale/spinale (se tempi neurassiali non rispettati)", "Trombocitopenia (HIT, più rara rispetto a ENF)", "Iperkaliemia lieve", "Ematomi in sede di iniezione"],
    infusion: null
  },
  {
    id: "dexmedetomidina",
    name: "Dexmedetomidina",
    intlName: "Dexmedetomidine",
    drugClass: "Sedativo-analgesico — Agonista altamente selettivo α2-adrenergico",
    tags: ["Anestesia", "Analgesia"],
    summary: "Induce una sedazione 'cooperativa' (paziente facilmente risvegliabile) senza depressione respiratoria, riducendo incidenza di delirium e fabbisogno di oppioidi.",
    indicationsMain: ["Sedazione leggera-moderata in Terapia Intensiva (pazienti ventilati o in svezzamento)", "Sedazione procedurale (es. intubazione da sveglio a fibre ottiche, chirurgia in loco-regionale)"],
    indicationsSecondary: ["Prevenzione/trattamento delirium in ICU", "Prevenzione agitazione da risveglio in pediatria"],
    dosing: [
      { pathology: "Sedazione in Terapia Intensiva", route: "Infusione EV", dose: "Inizio 0,7 mcg/kg/h (range 0,2–1,4 mcg/kg/h) EV senza bolo (il bolo aumenta il rischio di bradicardia/ipotensione)" },
      { pathology: "Sedazione procedurale / Intubazione da sveglio", route: "EV", dose: "Carico facoltativo 0,5–1 mcg/kg in 10 min, poi mantenimento 0,2–0,7 mcg/kg/h" },
      { pathology: "Premedicazione pediatrica", route: "Intranasale (IN)", dose: "1–2 mcg/kg IN 30–45 min prima della procedura" }
    ],
    contraindications: ["Blocco AV di 2° o 3° grado (senza pacemaker)", "Ipotensione non controllata / shock ipovolemico", "Bradicardia severa", "Eventi cerebrovascolari acuti instabili"],
    sideEffects: ["Bradicardia (fino ad asistolia se bolo rapido)", "Ipotensione (o ipertensione transitoria con bolo)", "Secchezza delle fauci"],
    infusion: { unit: "mcg/kg/h", min: 0.2, max: 1.4, defaultDose: 0.7, dilutions: [{ label: "200 mcg in 50 mL (4 mcg/mL)", mg: 0.2, ml: 50 }, { label: "400 mcg in 50 mL (8 mcg/mL)", mg: 0.4, ml: 50 }], steps: [0.2, 0.4, 0.7, 1.0, 1.4] }
  },
  {
    id: "diazepam",
    name: "Diazepam",
    intlName: "Diazepam",
    drugClass: "Benzodiazepina a lunga durata d'azione — Agonista GABA-A",
    tags: ["Anestesia", "Emergenza"],
    summary: "Benzodiazepina altamente lipofila con ingresso cerebrale rapidissimo (1–2 min EV) per interrompere crisi convulsive; metaboliti attivi a lunga emivita (rischio accumulo).",
    indicationsMain: ["Stato epilettico convulsivo (1ª linea EV o rettale se manca accesso venoso)", "Sindrome da astinenza alcolica severa (delirium tremens)", "Agitazione acuta e spasmi muscolari severi (tetano)"],
    indicationsSecondary: ["Intossicazione da cocaina/amfetamine con agitazione/ipertensione", "Sedazione pre-procedurale"],
    dosing: [
      { pathology: "Stato epilettico (adulto)", route: "EV / Rettale", dose: "EV: 5–10 mg (0,15 mg/kg) EV lenta (2 mg/min), ripetibile 1 volta dopo 5–10 min (max 20–30 mg); Rettale: 10–20 mg" },
      { pathology: "Astinenza alcolica severa", route: "EV", dose: "5–10 mg EV ogni 10–20 min fino a sedazione leggera" }
    ],
    contraindications: ["Depressione respiratoria severa senza ventilazione", "Miastenia gravis", "Apnee notturne gravi", "Insufficienza epatica severa"],
    sideEffects: ["Depressione respiratoria (antidoto: Flumazenil)", "Sedazione prolungata e accumulo (specie nell'anziano)", "Ipotensione", "Flebite (evitare via IM per assorbimento erratico)"],
    infusion: null
  },
  {
    id: "digossina",
    name: "Digossina",
    intlName: "Digoxin",
    drugClass: "Glicoside cardioattivo (Inibitore Na+/K+-ATPasi) — Inotropo positivo / Cronotropo negativo",
    tags: ["Arrh", "Ino++"],
    summary: "Aumenta il tono vagale rallentando la conduzione nel nodo AV senza ridurre la pressione arteriosa; utile nel controllo della frequenza della FA in pazienti con scompenso cardiaco e ipotensione.",
    indicationsMain: ["Controllo della frequenza ventricolare in FA/flutter atriale in pazienti con scompenso cardiaco a FE ridotta o ipotensione (dove β-bloccanti/verapamil sono controindicati)"],
    indicationsSecondary: ["Scompenso cardiaco cronico refrattario sintomatico (OS)"],
    dosing: [
      { pathology: "Digitalizzazione rapida EV (FA in scompenso)", route: "EV lenta", dose: "0,25–0,5 mg EV lenta (in 10–15 min), seguiti da 0,25 mg ogni 6 ore fino a carico totale 0,75–1 mg (ridurre del 50% in IRC/anziano!)" }
    ],
    contraindications: ["Blocco AV 2°–3° grado senza pacemaker", "FA pre-eccitata (WPW — ASSOLUTAMENTE CONTROINDICATO!)", "Tachicardia/fibrillazione ventricolare", "Ipokaliemia o ipomagnesiemia non corrette (aumentano la tossicità!)", "Cardiomiopatia ipertrofica ostruttiva"],
    sideEffects: ["Intossicazione digitalica (indice terapeutico stretto!): nausea, visione giallo-verde, bradicardia, blocco AV, tachicardia atriale con blocco, TV bidirezionale (Antidoto: frammenti Fab anti-digossina!)", "Accumulo in insufficienza renale"],
    infusion: null
  },
  {
    id: "diltiazem",
    name: "Diltiazem",
    intlName: "Diltiazem Hydrochloride",
    drugClass: "Calcio-antagonista non diidropiridinico (Antiaritmico Classe IV)",
    tags: ["Arrh", "BP--"],
    summary: "Rallenta efficacemente la conduzione nel nodo AV con effetto inotropo negativo leggermente inferiore rispetto al verapamil; prima scelta nei pazienti con FA rapida e asma/BPCO.",
    indicationsMain: ["Controllo rapido della frequenza ventricolare in fibrillazione atriale / flutter atriale (specie in pazienti con broncospasmo/BPCO)", "TPSV refrattaria ad adenosina"],
    indicationsSecondary: ["Angina vasospastica di Prinzmetal"],
    dosing: [
      { pathology: "FA/Flutter ad alta risposta ventricolare", route: "EV / Infusione", dose: "Bolo 0,25 mg/kg EV (tipicamente 15–20 mg) in 2 min; se necessario 2° bolo 0,35 mg/kg dopo 15 min; mantenimento infusione 5–15 mg/h" }
    ],
    contraindications: ["Scompenso cardiaco con FE ridotta / shock cardiogeno", "FA pre-eccitata (WPW) o tachicardia a QRS largo di origine incerta", "Bradicardia / blocco AV 2°–3° grado", "PAS <90 mmHg", "Evitare co-somministrazione EV con β-bloccanti"],
    sideEffects: ["Ipotensione", "Bradicardia e blocco AV", "Peggioramento scompenso cardiaco"],
    infusion: { unit: "mg/h", min: 5, max: 15, defaultDose: 10, dilutions: [{ label: "100 mg in 100 mL (1 mg/mL)", mg: 100, ml: 100 }, { label: "50 mg in 50 mL (1 mg/mL)", mg: 50, ml: 50 }], steps: [5, 7.5, 10, 12.5, 15] }
  },
  {
    id: "dobutamina",
    name: "Dobutamina",
    intlName: "Dobutamine",
    drugClass: "Inotropo catecolaminergico sintetico — Prevalente agonista β1 con lieve effetto β2 vasodilatatore",
    tags: ["Ino++", "Emergenza"],
    summary: "Inotropo di prima scelta nello shock cardiogeno e nella bassa gittata cardiaca: aumenta contrattilità e gittata sistolica riducendo lievemente il postcarico; può causare ipotensione (spesso associata a noradrenalina).",
    indicationsMain: ["Shock cardiogeno e scompenso cardiaco acuto a bassa gittata", "Disfunzione miocardica in shock settico con ipoperfusione persistente nonostante PAM adeguata"],
    indicationsSecondary: ["Test eco-stress farmacologico (cardiologia)"],
    dosing: [
      { pathology: "Shock cardiogeno / Bassa gittata", route: "Infusione EV", dose: "Inizio 2–5 mcg/kg/min, titolando fino a 10–15 mcg/kg/min (max 20 mcg/kg/min) su gittata cardiaca, lattati e ScvO2" }
    ],
    contraindications: ["Cardiomiopatia ipertrofica ostruttiva / ostruzione severa all'efflusso VS", "Stenosi aortica critica", "Ipotensione severa non supportata da noradrenalina", "Feocromocitoma"],
    sideEffects: ["Tachicardia sinusale, FA ad alta risposta e aritmie ventricolari", "Ipotensione (vasodilatazione β2 — associare noradrenalina se PAS <90 mmHg)", "Aumento consumo miocardico O2 / ischemia", "Tachifilassi dopo 48–72h"],
    infusion: { unit: "mcg/kg/min", min: 2, max: 20, defaultDose: 5, dilutions: [{ label: "250 mg in 50 mL (5000 mcg/mL)", mg: 250, ml: 50 }, { label: "250 mg in 250 mL (1000 mcg/mL)", mg: 250, ml: 250 }], steps: [2.5, 5, 7.5, 10, 15, 20] }
  },
  {
    id: "dopamina",
    name: "Dopamina",
    intlName: "Dopamine Hydrochloride",
    drugClass: "Catecolamina endogena — Agonista dose-dipendente dopaminergico (D1), β1 e α1",
    tags: ["BP++", "Ino++", "Emergenza"],
    summary: "Effetto dose-dipendente: 2–5 mcg/kg/min (D1), 5–10 mcg/kg/min (inotropo/cronotropo β1), 10–20 mcg/kg/min (vasocostrittore α1). Oggi seconda scelta rispetto alla noradrenalina nello shock per maggiore aritmogenicità.",
    indicationsMain: ["Bradicardia sintomatica refrattaria ad atropina (alternativa ad adrenalina o pacing)", "Shock ipotensivo in pazienti bradicardici selezionati (se noradrenalina non disponibile)"],
    indicationsSecondary: ["Supporto emodinamico temporaneo in emergenza"],
    dosing: [
      { pathology: "Bradicardia sintomatica / Supporto inotropo-vasopressore", route: "Infusione EV (preferibilmente CVC)", dose: "5–20 mcg/kg/min titolando su FC e PAM (evitare 'dosi renali' 1–3 mcg/kg/min: nessuna protezione renale dimostrata)" }
    ],
    contraindications: ["Feocromocitoma", "Tachiaritmie non controllate / fibrillazione ventricolare", "Ipertiroidismo severo"],
    sideEffects: ["Tachicardia e aritmie ventricolari/FA (più frequenti che con noradrenalina — studio SOAP II)", "Ischemia periferica e necrosi da stravaso", "Aumento consumo miocardico O2"],
    infusion: { unit: "mcg/kg/min", min: 2, max: 20, defaultDose: 5, dilutions: [{ label: "200 mg in 50 mL (4000 mcg/mL)", mg: 200, ml: 50 }, { label: "400 mg in 250 mL (1600 mcg/mL)", mg: 400, ml: 250 }], steps: [2.5, 5, 7.5, 10, 15, 20] }
  },
  {
    id: "enoxaparina",
    name: "Enoxaparina Sodica",
    intlName: "Enoxaparin Sodium",
    drugClass: "Anticoagulante — Eparina a basso peso molecolare (EBPM / LMWH)",
    tags: ["Coagulazione"],
    summary: "EBPM più diffusa: potente inibizione del fattore Xa mediata da antitrombina III, emivita prevedibile e ridotta incidenza di HIT rispetto all'eparina non frazionata.",
    indicationsMain: ["Profilassi TVP/EP in chirurgia e Terapia Intensiva", "Trattamento acuto di TVP, embolia polmonare e sindrome coronarica acuta (NSTEMI/STEMI)"],
    indicationsSecondary: ["Bridging perioperatorio in pazienti ad alto rischio tromboembolico"],
    dosing: [
      { pathology: "Profilassi TVP (chirurgia / ICU)", route: "SC", dose: "4000 UI (40 mg) SC 1 volta/die (ridurre a 2000 UI se ClCr 15–30 mL/min)" },
      { pathology: "Trattamento TVP / EP / SCA", route: "SC", dose: "100 UI/kg (1 mg/kg) SC ogni 12 ore (se ClCr 15–30 mL/min: 1 mg/kg 1 volta/die; se ClCr <15 preferire ENF)" }
    ],
    contraindications: ["Emorragia maggiore attiva", "Storia di HIT", "Anestesia spinale/epidurale entro 12h (profilattica) o 24h (terapeutica) dall'ultima dose", "Insufficienza renale terminale (ClCr <15 mL/min)"],
    sideEffects: ["Emorragie maggiori e minori", "Ematoma epidurale/spinale (se intervalli neurassiali violati)", "HIT (rara)", "Iperkaliemia lieve"],
    infusion: null
  },
  {
    id: "eparina",
    name: "Eparina Non Frazionata (ENF / Sodica)",
    intlName: "Unfractionated Heparin (UFH)",
    drugClass: "Anticoagulante parenterale — Potenziatore Antitrombina III (anti-IIa e anti-Xa)",
    tags: ["Coagulazione", "Emergenza"],
    summary: "Anticoagulante EV ad azione immediata, breve emivita (~60–90 min), eliminazione indipendente dal rene e completamente reversibile con Solfato di Protamina.",
    indicationsMain: ["Embolia polmonare, TVP massiva, sindrome coronarica acuta e ischemia arteriosa acuta", "Anticoagulazione in circolazione extracorporea (CEC), ECMO, dialisi/CRRT e chirurgia vascolare", "Anticoagulazione in insufficienza renale severa (ClCr <15–30 mL/min)"],
    indicationsSecondary: ["Profilassi TVP (5000 UI SC ogni 8–12h)"],
    dosing: [
      { pathology: "TVP / Embolia polmonare (schema peso-dipendente)", route: "EV / Infusione", dose: "Bolo 80 UI/kg EV, poi infusione 18 UI/kg/h titolando su aPTT (target 1,5–2,5× basale / 60–80 sec)" },
      { pathology: "Sindrome coronarica acuta (SCA)", route: "EV / Infusione", dose: "Bolo 60 UI/kg EV (max 4000 UI), poi 12 UI/kg/h (max 1000 UI/h)" },
      { pathology: "Cardiochirurgia (CEC)", route: "EV", dose: "300–400 UI/kg EV (target ACT >400–480 sec; antagonista: Protamina 1 mg ogni 100 UI)" }
    ],
    contraindications: ["Emorragia attiva maggiore", "Trombocitopenia indotta da eparina (HIT) attuale o pregressa", "Piastrine <50.000/mm³", "Chirurgia cerebrale/spinale/oculare recentissima"],
    sideEffects: ["Emorragie (Antidoto specifico: Protamina Solfato!)", "Trombocitopenia indotta da eparina (HIT tipo II — monitorare piastrine!)", "Iperkaliemia (ipoaldosteronismo)", "Osteoporosi (uso prolungato)"],
    infusion: { unit: "UI/h", min: 500, max: 2500, defaultDose: 1200, dilutions: [{ label: "25.000 UI in 50 mL (500 UI/mL)", mg: 25000, ml: 50 }, { label: "25.000 UI in 250 mL (100 UI/mL)", mg: 25000, ml: 250 }], steps: [600, 800, 1000, 1200, 1500, 1800, 2000] }
  },
  {
    id: "eptifibatide",
    name: "Eptifibatide",
    intlName: "Eptifibatide",
    drugClass: "Antiaggregante piastrinico — Inibitore reversibile della glicoproteina IIb/IIIa",
    tags: ["Coagulazione"],
    summary: "Eptapeptide ciclico sintetico che inibisce in modo reversibile il recettore GP IIb/IIIa; la funzione piastrinica recupera entro 4–6 ore dalla sospensione.",
    indicationsMain: ["Prevenzione di infarto miocardico acuto in NSTEMI/angina instabile ad alto rischio", "Terapia bail-out durante PCI in presenza di elevato carico trombotico"],
    indicationsSecondary: ["Bridging antiaggregante selezionato in ambito cardiologico"],
    dosing: [
      { pathology: "NSTEMI / PCI", route: "EV", dose: "Bolo 180 mcg/kg EV (ripetibile una 2ª volta a 10 min durante PCI), seguito da infusione 2 mcg/kg/min (ridurre a 1 mcg/kg/min se ClCr 30–50 mL/min)" }
    ],
    contraindications: ["Sanguinamento attivo o diatesi emorragica", "Ictus nei 30 giorni precedenti o emorragico in anamnesi", "Insufficienza renale grave (ClCr <30 mL/min) o dialisi", "Piastrine <100.000/mm³", "Ipertensione severa non controllata"],
    sideEffects: ["Emorragie", "Trombocitopenia acuta", "Ipotensione"],
    infusion: { unit: "mcg/kg/min", min: 0.5, max: 2.0, defaultDose: 2.0, dilutions: [{ label: "Flacone pronto 0,75 mg/mL (75 mg / 100 mL)", mg: 75, ml: 100 }, { label: "Flacone 2 mg/mL (20 mg / 10 mL)", mg: 20, ml: 10 }], steps: [0.5, 1.0, 1.5, 2.0] }
  },
  {
    id: "esmololo",
    name: "Esmololo",
    intlName: "Esmolol Hydrochloride",
    drugClass: "Beta-bloccante β1-selettivo ad azione ultrabreve (Antiaritmico Classe II)",
    tags: ["Arrh", "BP--"],
    summary: "Beta-1 bloccante cardioselettivo rapidamente idrolizzato dalle esterasi eritrocitarie (emivita ~9 min), ideale in sala operatoria e ICU quando serve titolazione rapida e reversibilità immediata.",
    indicationsMain: ["Tachicardia sopraventricolare (FA/flutter a elevata risposta ventricolare, tachicardia sinusale severa)", "Ipertensione e tachicardia perioperatorie (intubazione, estubazione, cardiochirurgia)", "Dissezione aortica acuta (riduzione FC <60 bpm e dP/dt)"],
    indicationsSecondary: ["Tempesta aritmica / FV refrattaria (off-label)", "Crisi tireotossica"],
    dosing: [
      { pathology: "Tachiaritmia / Ipertensione perioperatoria", route: "EV / Infusione", dose: "Bolo facoltativo 500 mcg/kg EV in 1 min, poi infusione 50–200 mcg/kg/min (max 300 mcg/kg/min) titolando ogni 4 min" }
    ],
    contraindications: ["Bradicardia sinusale grave (<50 bpm)", "Blocco AV 2°–3° grado senza pacemaker", "Shock cardiogeno / scompenso cardiaco scompensato", "Ipertensione polmonare severa", "Asma bronchiale grave (cautela nonostante β1-selettività)"],
    sideEffects: ["Ipotensione (frequente, rapida risoluzione alla sospensione)", "Bradicardia e blocco AV", "Broncospasmo ad alte dosi", "Irritazione venosa locale / necrosi se concentrato"],
    infusion: { unit: "mcg/kg/min", min: 25, max: 300, defaultDose: 50, dilutions: [{ label: "Soluzione pronta 10 mg/mL (2500 mg / 250 mL)", mg: 2500, ml: 250 }, { label: "500 mg in 50 mL (10 mg/mL)", mg: 500, ml: 50 }], steps: [25, 50, 100, 150, 200, 300] }
  },
  {
    id: "etomidate",
    name: "Etomidate",
    intlName: "Etomidate",
    drugClass: "Anestetico generale endovenoso (Derivato imidazolico — Agonista GABA-A)",
    tags: ["Anestesia"],
    summary: "Ipnotico a rapidissimo onset (30–60 sec) e breve durata (3–5 min) caratterizzato da eccezionale stabilità cardiovascolare; non ha attività analgesica.",
    indicationsMain: ["Induzione dell'anestesia generale e RSI in pazienti emodinamicamente instabili, cardiopatici gravi, shockati o con trauma cranico"],
    indicationsSecondary: ["Sedazione breve per cardioversione elettrica d'urgenza"],
    dosing: [
      { pathology: "Induzione anestesia / RSI (adulto e pediatrico)", route: "EV", dose: "0,2–0,3 mg/kg EV in 30–60 secondi (ridurre a 0,15–0,2 mg/kg nell'anziano/shockato)" }
    ],
    contraindications: ["Insufficienza surrenalica nota", "Porfiria", "Uso in infusione continua (assolutamente controindicato per soppressione surrenalica prolungata)"],
    sideEffects: ["Soppressione transitoria della sintesi di cortisolo (inibizione 11β-idrossilasi per 6–24h)", "Mioclonie all'induzione", "Dolore all'iniezione", "Nausea e vomito post-operatorio (PONV)"],
    infusion: null
  },
  {
    id: "fenilefrina",
    name: "Fenilefrina",
    intlName: "Phenylephrine",
    drugClass: "Vasopressore — Agonista α1-adrenergico puro",
    tags: ["BP++"],
    summary: "Potente vasocostrittore arterioso e venoso privo di azione β-adrenergica diretta; aumenta la PAM e le resistenze vascolari sistemiche inducendo spesso bradicardia riflessa vagale.",
    indicationsMain: ["Ipotensione da anestesia spinale/epidurale (specie in ostetricia — taglio cesareo)", "Ipotensione perioperatoria in pazienti con tachicardia o stenosi aortica/cardiomiopatia ipertrofica"],
    indicationsSecondary: ["Shock distributivo quando la noradrenalina causa tachiaritmie severe", "Priapismo ischemico (iniezione intracavernosa diluita)"],
    dosing: [
      { pathology: "Ipotensione acuta intraoperatoria (boli)", route: "EV", dose: "50–100 mcg (0,05–0,1 mg) EV in bolo, ripetibili ogni 1–2 min" },
      { pathology: "Ipotensione in anestesia spinale / Shock", route: "Infusione EV", dose: "0,5–3 mcg/kg/min (o 25–100 mcg/min; in taglio cesareo tipicamente 25–50 mcg/min)" }
    ],
    contraindications: ["Ipertensione arteriosa grave", "Tachicardia ventricolare", "Bradicardia severa con bassa gittata cardiaca"],
    sideEffects: ["Bradicardia riflessa (può ridurre la gittata cardiaca)", "Ipertensione di rimbalzo", "Vasocostrizione splancnica e renale", "Necrosi tissutale da stravaso"],
    infusion: { unit: "mcg/kg/min", min: 0.2, max: 5.0, defaultDose: 0.5, dilutions: [{ label: "10 mg in 50 mL (200 mcg/mL)", mg: 10, ml: 50 }, { label: "10 mg in 100 mL (100 mcg/mL)", mg: 10, ml: 100 }], steps: [0.25, 0.5, 1.0, 2.0, 3.0] }
  },
  {
    id: "fenitoina",
    name: "Fenitoina",
    intlName: "Phenytoin Sodium",
    drugClass: "Antiepilettico — Bloccante dei canali del sodio voltaggio-dipendenti",
    tags: ["Emergenza"],
    summary: "Stabilizza le membrane neuronali prolungando lo stato inattivato dei canali Na+ senza causare marcata sedazione; richiede infusione lenta sotto monitoraggio ECG per rischio aritmico.",
    indicationsMain: ["Stato epilettico convulsivo di seconda linea (dopo benzodiazepine)", "Profilassi delle crisi epilettiche precoci post-trauma cranico o post-neurochirurgia"],
    indicationsSecondary: ["Aritmie ventricolari da intossicazione digitalica (uso storico/seconda scelta)"],
    dosing: [
      { pathology: "Stato epilettico (carico EV)", route: "EV (solo in SF 0,9%!)", dose: "15–20 mg/kg EV (max 1500 mg) a velocità MAX 50 mg/min (25 mg/min in anziani/cardiopatici) sotto monitoraggio ECG e PA" },
      { pathology: "Mantenimento", route: "EV / OS", dose: "4–6 mg/kg/die divisi in 2–3 somministrazioni (monitorare fenitoinemia)" }
    ],
    contraindications: ["Bradicardia sinusale", "Blocco seno-atriale o blocco AV di 2°–3° grado", "Sindrome di Adams-Stokes", "Incompatibile con soluzioni glucosate (precipita immediatamente!)"],
    sideEffects: ["Ipotensione e aritmie/asistolia se infusa rapidamente (glicole propilenico)", "Sindrome del guanto viola (necrosi tissutale da stravaso — pH 12!)", "Nistagmo, atassia", "Reazioni cutanee gravi (SJS/TEN)"],
    infusion: null
  },
  {
    id: "fenoldopam",
    name: "Fenoldopam",
    intlName: "Fenoldopam Mesylate",
    drugClass: "Antipertensivo — Agonista selettivo dei recettori dopaminergici D1 periferici",
    tags: ["BP--"],
    summary: "Vasodilatatore arteriolare a breve durata d'azione che riduce la PA mantenendo o aumentando il flusso plasmatico renale e la natriuresi.",
    indicationsMain: ["Emergenze ipertensive severe, in particolare con insufficienza renale acuta/cronica concomitante", "Ipertensione perioperatoria"],
    indicationsSecondary: ["Protezione/perfusione renale in cardiochirurgia ad alto rischio (evidenze contrastanti)"],
    dosing: [
      { pathology: "Emergenza ipertensiva", route: "Infusione EV", dose: "Inizio 0,05–0,1 mcg/kg/min EV (senza bolo), incrementando di 0,05–0,1 mcg/kg/min ogni 15 min fino a target (max 1,6 mcg/kg/min)" }
    ],
    contraindications: ["Glaucoma o ipertensione endoculare (aumenta la pressione intraoculare)", "Ipertensione endocranica", "Allergia ai solfiti"],
    sideEffects: ["Tachicardia riflessa", "Ipotensione", "Cefalea e flushing", "Ipokaliemia", "Aumento pressione intraoculare"],
    infusion: { unit: "mcg/kg/min", min: 0.05, max: 1.6, defaultDose: 0.1, dilutions: [{ label: "10 mg in 50 mL (200 mcg/mL)", mg: 10, ml: 50 }, { label: "10 mg in 250 mL (40 mcg/mL)", mg: 10, ml: 250 }], steps: [0.05, 0.1, 0.2, 0.4, 0.8, 1.2] }
  },
  {
    id: "fentanil",
    name: "Fentanil (Fentanyl)",
    intlName: "Fentanyl Citrate",
    drugClass: "Analgesico oppioide sintetico — Agonista puro dei recettori μ-oppioidi",
    tags: ["Analgesia", "Anestesia"],
    summary: "Oppioide lipofilo circa 80–100 volte più potente della morfina, con onset rapido (1–2 min EV), ottima stabilità emodinamica (non libera istamina) e molteplici vie di somministrazione.",
    indicationsMain: ["Analgesia intraoperatoria e induzione anestesia generale", "Analgo-sedazione in Terapia Intensiva", "Dolore acuto severo in emergenza"],
    indicationsSecondary: ["Dolore cronico neoplastico (cerotti transdermici)", "Dolore episodico intenso (via intranasale/transmucosale)", "Adiuvante anestesia neurassiale (spinale/epidurale)"],
    dosing: [
      { pathology: "Induzione anestesia / Attenuazione risposta laringoscopia", route: "EV", dose: "1–3 mcg/kg EV 2–3 min prima dell'intubazione; mantenimento boli 0,5–1 mcg/kg ogni 30–45 min" },
      { pathology: "Analgesia acuta in emergenza / Trauma", route: "EV / IN", dose: "EV: 0,5–1 mcg/kg (25–100 mcg) titolati; Intranasale (IN): 1,5–2 mcg/kg" },
      { pathology: "Analgo-sedazione in ICU", route: "Infusione EV", dose: "0,5–2 mcg/kg/h (circa 25–150 mcg/h) EV" },
      { pathology: "Anestesia spinale / epidurale", route: "Intratecale / Epidurale", dose: "Intratecale: 10–25 mcg; Epidurale: 50–100 mcg in bolo o 2 mcg/mL in infusione" },
      { pathology: "Dolore cronico severo (non per dolore acuto)", route: "Transdermica", dose: "Cerotto 12–100 mcg/h ogni 72 ore (solo in pazienti già tolleranti agli oppioidi)" }
    ],
    contraindications: ["Depressione respiratoria acuta senza supporto ventilatorio", "Ipersensibilità agli oppioidi", "Cerotti transdermici controindicati nel dolore acuto/post-operatorio"],
    sideEffects: ["Depressione respiratoria (antidoto: Naloxone)", "Rigidità toracica ('wooden chest') con boli rapidi ad alte dosi", "Bradicardia", "Nausea/vomito, prurito, stipsi", "Accumulo in infusione prolungata (emivita sensibile al contesto)"],
    infusion: { unit: "mcg/kg/h", min: 0.5, max: 3.0, defaultDose: 1.0, dilutions: [{ label: "500 mcg (0,5 mg) in 50 mL (10 mcg/mL)", mg: 0.5, ml: 50 }, { label: "1000 mcg (1 mg) in 50 mL (20 mcg/mL)", mg: 1, ml: 50 }], steps: [0.5, 0.75, 1.0, 1.5, 2.0] }
  },
  {
    id: "flecainide",
    name: "Flecainide",
    intlName: "Flecainide Acetate",
    drugClass: "Antiaritmico di Classe IC — Bloccante potente dei canali del sodio",
    tags: ["Arrh"],
    summary: "Rallenta marcatamente la conduzione intraventricolare (prolungamento QRS) ed è molto efficace nella cardioversione farmacologica della FA recente in cuori strutturalmente sani.",
    indicationsMain: ["Cardioversione farmacologica di fibrillazione atriale di recente insorgenza (<48h) in assenza di cardiopatia strutturale", "Tachicardie sopraventricolari parossistiche (incluso WPW)"],
    indicationsSecondary: ["Prevenzione recidive di FA ('pill-in-the-pocket' 200–300 mg OS)"],
    dosing: [
      { pathology: "Cardioversione FA acuta (<48h)", route: "EV", dose: "1,5–2 mg/kg EV (max 150 mg) in 10–30 minuti sotto monitoraggio ECG continuo (interrompere se QRS aumenta >25%)" },
      { pathology: "Cardioversione orale (pill-in-the-pocket)", route: "OS", dose: "200 mg (<70 kg) o 300 mg (≥70 kg) OS in dose singola" }
    ],
    contraindications: ["Cardiopatia ischemica / pregresso infarto miocardico (studio CAST — aumento mortalità)", "Scompenso cardiaco o FE <40%", "Blocco di branca, blocco AV 2°–3° grado", "Sindrome di Brugada", "Flutter atriale senza farmaco rallentante il nodo AV (rischio conduzione 1:1!)"],
    sideEffects: ["Effetto proaritmico (TV monomorfa incessante, flutter 1:1)", "Allargamento QRS e blocchi di conduzione", "Effetto inotropo negativo", "Vertigini, disturbi visivi"],
    infusion: null
  },
  {
    id: "flumazenil",
    name: "Flumazenil",
    intlName: "Flumazenil",
    drugClass: "Antidoto — Antagonista competitivo dei recettori benzodiazepinici (GABA-A)",
    tags: ["Miorilassanti", "Emergenza"],
    summary: "Antagonizza rapidamente sedazione e depressione respiratoria indotte da benzodiazepine e Z-drugs; ha emivita breve (~50 min) con rischio di risedazione.",
    indicationsMain: ["Reversal della sedazione procedurale/anestesiologica da benzodiazepine", "Intossicazione isolata da benzodiazepine con depressione respiratoria severa (casi selezionati)"],
    indicationsSecondary: ["Test diagnostico nel coma da sospetta assunzione di benzodiazepine (solo dopo aver escluso co-ingestioni pro-convulsivanti)"],
    dosing: [
      { pathology: "Reversal sedazione anestesiologica", route: "EV", dose: "0,2 mg EV in 15 sec; se necessario 0,1 mg ogni 60 sec fino a max 1 mg" },
      { pathology: "Sovradosaggio acuto benzodiazepine", route: "EV", dose: "0,2 mg EV in 30 sec, poi 0,3 mg e 0,5 mg a intervalli di 1 min (max 2–3 mg); eventuale infusione 0,1–0,4 mg/h in caso di risedazione" }
    ],
    contraindications: ["Co-ingestione di antidepressivi triciclici (TCA) o farmaci che abbassano la soglia convulsiva (rischio stato epilettico refrattario!)", "Dipendenza cronica da benzodiazepine (scatenamento crisi di astinenza/convulsioni)", "Pazienti trattati con benzodiazepine per epilessia o ipertensione endocranica"],
    sideEffects: ["Convulsioni (specie in co-ingestione TCA o uso cronico di BDZ)", "Risedazione dopo 30–60 min", "Agitazione, ansia, tachicardia", "Aritmie"],
    infusion: null
  },
  {
    id: "furosemide",
    name: "Furosemide",
    intlName: "Furosemide",
    drugClass: "Diuretico dell'ansa — Inibitore del cotrasportatore Na+/K+/2Cl-",
    tags: ["BP--", "Emergenza"],
    summary: "Potente diuretico a rapido onset EV (5–15 min) con iniziale effetto venodilatatore che riduce rapidamente il precarico nell'edema polmonare acuto.",
    indicationsMain: ["Edema polmonare acuto cardiogeno e scompenso cardiaco acuto con congestione", "Sovraccarico volemico in insufficienza renale acuta/cronica o cirrosi", "Iperkaliemia e ipercalcemia (adiuvante in paziente euvolemico)"],
    indicationsSecondary: ["Ipertensione severa con sovraccarico idrico"],
    dosing: [
      { pathology: "Edema polmonare acuto / Scompenso acuto", route: "EV", dose: "20–40 mg EV in pazienti naive; se già in terapia cronica: dose EV pari a 1–2,5× la dose orale abituale" },
      { pathology: "Sovraccarico refrattario in ICU", route: "Infusione EV", dose: "5–20 mg/h EV continua (max 40 mg/h; velocità bolo ≤4 mg/min per evitare ototossicità)" }
    ],
    contraindications: ["Anuria non responsiva / ipovolemia severa / disidratazione", "Ipokaliemia o iponatriemia severa", "Coma epatico (se non monitorato)", "Ipersensibilità grave ai sulfonamidici (relativa)"],
    sideEffects: ["Ipokaliemia, ipomagnesiemia, iponatriemia, alcalosi metabolica", "Ipovolemia e insufficienza renale prerenale", "Ototossicità (specie con boli rapidi ad alte dosi >4 mg/min)", "Iperuricemia"],
    infusion: { unit: "mg/h", min: 2, max: 40, defaultDose: 10, dilutions: [{ label: "250 mg in 50 mL (5 mg/mL)", mg: 250, ml: 50 }, { label: "100 mg in 50 mL (2 mg/mL)", mg: 100, ml: 50 }], steps: [2, 5, 10, 15, 20, 30] }
  },
  {
    id: "glucagone",
    name: "Glucagone",
    intlName: "Glucagon",
    drugClass: "Ormone peptidico iperglicemizzante / Inotropo-cronotropo non adrenergico",
    tags: ["Ino++", "Emergenza"],
    summary: "Stimola la glicogenolisi epatica aumentando rapidamente la glicemia; a livello cardiaco attiva l'adenilato ciclasi indipendentemente dai recettori β-adrenergici, fungendo da antidoto per il sovradosaggio da β-bloccanti.",
    indicationsMain: ["Ipoglicemia severa con alterazione dello stato di coscienza quando manca accesso EV", "Intossicazione grave da β-bloccanti (e calcio-antagonisti) con bradicardia/shock refrattario"],
    indicationsSecondary: ["Anafilassi refrattaria ad adrenalina in pazienti in terapia con β-bloccanti", "Spasmolitico gastrointestinale per procedure endoscopiche/radiologiche"],
    dosing: [
      { pathology: "Ipoglicemia severa", route: "IM / SC / IN", dose: "Adulto: 1 mg IM o SC (oppure 3 mg spray intranasale); pediatrico <25 kg: 0,5 mg IM/SC" },
      { pathology: "Intossicazione da β-bloccanti / Anafilassi in β-bloccato", route: "EV / Infusione", dose: "Bolo 3–5 mg (50–150 mcg/kg) EV in 1–2 min, seguito da infusione 2–5 mg/h (o dose efficace del bolo/ora); pretrattare con antiemetico" }
    ],
    contraindications: ["Feocromocitoma (può scatenare crisi ipertensiva da rilascio catecolaminico)", "Insulinoma (rischio ipoglicemia di rimbalzo)"],
    sideEffects: ["Nausea e vomito molto frequenti ad alte dosi (rischio aspirazione)", "Iperglicemia e ipokaliemia", "Tachicardia"],
    infusion: { unit: "mg/h", min: 1, max: 10, defaultDose: 3, dilutions: [{ label: "10 mg in 50 mL (0,2 mg/mL)", mg: 10, ml: 50 }], steps: [1, 2, 3, 5, 8] }
  },
  {
    id: "glucosio_33",
    name: "Glucosio 33% (Soluzione Ipertonica)",
    intlName: "Dextrose 33% (Hypertonic Glucose)",
    drugClass: "Carboidrato ipertonico / Soluzione energetica di emergenza",
    tags: ["Emergenza"],
    summary: "Soluzione concentrata di destrosio (3,3 g per fiala da 10 mL) che corregge istantaneamente la neuroglicopenia acuta; usata anche in associazione all'insulina nell'iperkaliemia.",
    indicationsMain: ["Ipoglicemia severa sintomatica (coma, convulsioni, glicemia <50–60 mg/dL)", "Co-somministrazione con insulina nel trattamento dell'iperkaliemia acuta"],
    indicationsSecondary: ["Supporto calorico concentrato in nutrizione parenterale (solo via centrale)"],
    dosing: [
      { pathology: "Ipoglicemia severa acuta (adulto)", route: "EV lenta", dose: "15–25 g EV (= 45–75 mL di Glucosio 33%, ossia 4–7 fiale da 10 mL) in vena di buon calibro; ricontrollare glicemia dopo 10–15 min. In etilisti/malnutriti somministrare Tiamina 100 mg EV prima/insieme!" },
      { pathology: "Iperkaliemia (con 10 UI Insulina regolare)", route: "EV", dose: "25 g di glucosio (~75 mL di G33% o 250 mL G10%) + 10 UI insulina rapida EV" }
    ],
    contraindications: ["Iperglicemia severa / coma iperosmolare", "Emorragia intracranica acuta senza ipoglicemia"],
    sideEffects: ["Flebite e necrosi tissutale da stravaso (altissima osmolarità >1800 mOsm/L)", "Iperglicemia di rimbalzo", "Encefalopatia di Wernicke se omessa tiamina in alcolisti/malnutriti", "Ipokaliemia"],
    infusion: null
  },
  {
    id: "insulina",
    name: "Insulina Regolare (Rapida EV)",
    intlName: "Regular Human Insulin",
    drugClass: "Ormone ipoglicemizzante / Anabolico",
    tags: ["Emergenza"],
    summary: "Unica insulina utilizzabile per via endovenosa; abbassa rapidamente la glicemia, blocca la chetogenesi nella DKA e attiva la pompa Na+/K+-ATPasi spostando il potassio dentro le cellule.",
    indicationsMain: ["Chetoacidosi diabetica (DKA) e stato iperglicemico iperosmolare (HHS)", "Iperkaliemia acuta severa (con glucosio)", "Controllo glicemico in Terapia Intensiva (target 140–180 mg/dL)"],
    indicationsSecondary: ["Terapia iperinsulinemica-euglicemica (HIET) nell'intossicazione grave da calcio-antagonisti o β-bloccanti"],
    dosing: [
      { pathology: "Chetoacidosi diabetica (DKA)", route: "Infusione EV", dose: "0,1 UI/kg/h EV (dopo aver verificato K+ >3,3 mEq/L!); ridurre a 0,05 UI/kg/h quando glicemia <250 mg/dL aggiungendo glucosio" },
      { pathology: "Iperkaliemia acuta severa", route: "EV", dose: "5–10 UI Insulina regolare EV + 25 g di Glucosio EV (riduce K+ di 0,5–1,2 mEq/L in 15–30 min; monitorare glicemia per 4h)" },
      { pathology: "Intossicazione grave da Calcio-Antagonisti (HIET)", route: "EV / Infusione", dose: "Bolo 1 UI/kg EV seguito da infusione 0,5–1 UI/kg/h (fino a 2–10 UI/kg/h) con supplementazione di glucosio e potassio" }
    ],
    contraindications: ["Ipoglicemia", "Ipokaliemia severa (<3,3 mEq/L in DKA: reintegrare prima il K+!)"],
    sideEffects: ["Ipoglicemia (monitoraggio orario obbligatorio)", "Ipokaliemia severa", "Ipofosfatemia", "Edema cerebrale (se calo osmolare troppo rapido in DKA pediatrica)"],
    infusion: { unit: "UI/h", min: 1, max: 20, defaultDose: 7, dilutions: [{ label: "50 UI in 50 mL SF (1 UI/mL)", mg: 50, ml: 50 }], steps: [1, 2, 4, 6, 8, 10, 14] }
  },
  {
    id: "ipratropio",
    name: "Ipratropio Bromuro",
    intlName: "Ipratropium Bromide",
    drugClass: "Broncodilatatore anticolinergico (Antagonista muscarinico a breve durata — SAMA)",
    tags: ["Emergenza"],
    summary: "Antimuscarinico inalatorio ad assorbimento sistemico trascurabile; agisce sinergicamente con i β2-agonisti (salbutamolo) nel ridurre il broncospasmo acuto.",
    indicationsMain: ["Riacutizzazione acuta di BPCO", "Asma acuto moderato-grave (in associazione a salbutamolo nelle prime ore)"],
    indicationsSecondary: ["Broncospasmo intraoperatorio (via circuito ventilatorio)", "Broncospasmo indotto da β-bloccanti"],
    dosing: [
      { pathology: "Asma acuto grave / BPCO riacutizzata", route: "Inalatoria (nebulizzata)", dose: "Adulto: 0,5 mg (500 mcg) nebulizzati ogni 20 min per le prime 3 dosi (con salbutamolo), poi ogni 4–6 ore; Pediatrico: 0,25 mg" }
    ],
    contraindications: ["Ipersensibilità ad atropina o derivati", "Cautela in glaucoma ad angolo chiuso (evitare contatto diretto dell'aerosol con gli occhi)"],
    sideEffects: ["Secchezza delle fauci e gusto amaro", "Tosse/irritazione locale", "Midriasi/glaucoma acuto se la maschera perde sugli occhi", "Ritenzione urinaria (rara)"],
    infusion: null
  }
];
