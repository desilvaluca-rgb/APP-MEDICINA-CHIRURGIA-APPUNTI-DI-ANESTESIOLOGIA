// ============================================================================
// Prontuario Anestesia & Rianimazione — Dr. Luca de Silva
// Logica Password SHA-256, Antropometria (BSA/BMI/IBW), Ricerca, Calcolatori
// ============================================================================

(function () {
  "use strict";

  // SHA-256 della password di accesso personalizzata
  const DEFAULT_PASS_HASH = "9776cd463c46a8045582f631df4f1003d8b973f41ad4576589454c7ff1a7b885";
  const AUTH_SESSION_KEY = "anestesia_rx_unlocked_v2";
  const THEME_KEY = "anestesia_rx_theme_v1";

  const ALL_DRUGS = []
    .concat(window.DRUGS_PART1 || [])
    .concat(window.DRUGS_PART2 || [])
    .sort((a, b) => a.name.localeCompare(b.name, "it"));

  const PUBMED_REFS = window.PUBMED_REFS || {};

  // Stato globale
  let activeFilter = "ALL";
  let searchQuery = "";
  let currentDrug = null;

  // Elementi DOM
  const authGate = document.getElementById("authGate");
  const authForm = document.getElementById("authForm");
  const authPassword = document.getElementById("authPassword");
  const authRemember = document.getElementById("authRemember");
  const authError = document.getElementById("authError");
  const appShell = document.getElementById("appShell");

  const ptWeight = document.getElementById("ptWeight");
  const ptHeight = document.getElementById("ptHeight");
  const ptSex = document.getElementById("ptSex");
  const outBsaMosteller = document.getElementById("outBsaMosteller");
  const outBsaDuBois = document.getElementById("outBsaDuBois");
  const outBmi = document.getElementById("outBmi");
  const outIbw = document.getElementById("outIbw");
  const outAdjbw = document.getElementById("outAdjbw");

  const searchInput = document.getElementById("searchInput");
  const filterChips = document.getElementById("filterChips");
  const drugGrid = document.getElementById("drugGrid");
  const emptyState = document.getElementById("emptyState");
  const drugCountBadge = document.getElementById("drugCountBadge");

  // Modale scheda farmaco
  const drugModal = document.getElementById("drugModal");
  const btnCloseModal = document.getElementById("btnCloseModal");
  const modalTags = document.getElementById("modalTags");
  const modalDrugName = document.getElementById("modalDrugName");
  const modalDrugClass = document.getElementById("modalDrugClass");
  const modalSummary = document.getElementById("modalSummary");
  const modalIndMain = document.getElementById("modalIndMain");
  const modalIndSec = document.getElementById("modalIndSec");
  const modalDosingList = document.getElementById("modalDosingList");
  const modalContraind = document.getElementById("modalContraind");
  const modalSideEffects = document.getElementById("modalSideEffects");
  const modalBiblio = document.getElementById("modalBiblio");

  // Calcolatore farmaco
  const modalInfusionSection = document.getElementById("modalInfusionSection");
  const calcPatientSummary = document.getElementById("calcPatientSummary");
  const calcDilutionPreset = document.getElementById("calcDilutionPreset");
  const calcMassUnit = document.getElementById("calcMassUnit");
  const calcMg = document.getElementById("calcMg");
  const calcMl = document.getElementById("calcMl");
  const calcConcDisplay = document.getElementById("calcConcDisplay");
  const calcDoseUnitLabel = document.getElementById("calcDoseUnitLabel");
  const calcDoseInput = document.getElementById("calcDoseInput");
  const calcRateInput = document.getElementById("calcRateInput");
  const calcExtraMetrics = document.getElementById("calcExtraMetrics");
  const thDoseUnit = document.getElementById("thDoseUnit");
  const calcTableBody = document.getElementById("calcTableBody");

  // Calcolatore universale
  const universalCalcModal = document.getElementById("universalCalcModal");
  const btnOpenUniversalCalc = document.getElementById("btnOpenUniversalCalc");
  const btnCloseUniCalc = document.getElementById("btnCloseUniCalc");
  const uniUnit = document.getElementById("uniUnit");
  const uniMg = document.getElementById("uniMg");
  const uniMl = document.getElementById("uniMl");
  const uniConc = document.getElementById("uniConc");
  const uniDoseLabel = document.getElementById("uniDoseLabel");
  const uniDose = document.getElementById("uniDose");
  const uniRate = document.getElementById("uniRate");
  const uniSummary = document.getElementById("uniSummary");

  // ============================================================================
  // 1. AUTENTICAZIONE PASSWORD (SHA-256 con fallback file://)
  // ============================================================================
  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(str);
      const buf = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    // Fallback puro JS SHA-256 per apertura locale file:// senza HTTPS
    return sha256Fallback(str);
  }

  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = (sha256Fallback.h = sha256Fallback.h || []);
    const k = (sha256Fallback.k = sha256Fallback.k || []);
    let primeCounter = k.length;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    const h = hash.slice(0, 8);
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = h.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = h[0], e = h[4];
        const temp1 =
          h[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & h[5]) ^ (~e & h[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h.unshift((temp1 + temp2) | 0);
        h[4] = (h[4] + temp1) | 0;
        h.pop();
      }
      for (let i = 0; i < 8; i++) h[i] = (h[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (h[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  function unlockApp() {
    authGate.hidden = true;
    appShell.hidden = false;
    updatePatientMetrics();
    renderGrid();
  }

  function lockApp() {
    appShell.hidden = true;
    authGate.hidden = false;
    authPassword.value = "";
    authError.hidden = true;
    authPassword.focus();
  }

  // Pulisce eventuali vecchie sessioni salvate: richiede SEMPRE la password a ogni apertura
  sessionStorage.removeItem("anestesia_rx_unlocked_v1");
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  localStorage.removeItem("anestesia_rx_unlocked_v1");
  localStorage.removeItem(AUTH_SESSION_KEY);

  authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const pwd = authPassword.value.trim();
    const hash = await sha256Hex(pwd);
    if (hash === DEFAULT_PASS_HASH) {
      authError.hidden = true;
      unlockApp();
    } else {
      authError.hidden = false;
      authPassword.select();
    }
  });

  document.getElementById("btnLockApp").addEventListener("click", lockApp);

  const btnTogglePwd = document.getElementById("btnTogglePwd");
  if (btnTogglePwd) {
    btnTogglePwd.addEventListener("click", () => {
      authPassword.type = authPassword.type === "password" ? "text" : "password";
    });
  }

  // Tema chiaro/scuro (sincronizzato tra header e schermata login)
  const btnToggleTheme = document.getElementById("btnToggleTheme");
  const btnToggleThemeAuth = document.getElementById("btnToggleThemeAuth");

  function syncThemeUI() {
    const isLight = document.body.classList.contains("light-theme");
    const label = isLight ? "☾ Schermo Scuro" : "☀ Schermo Chiaro";
    if (btnToggleTheme) btnToggleTheme.textContent = label;
    if (btnToggleThemeAuth) btnToggleThemeAuth.textContent = label;
  }

  function toggleTheme() {
    document.body.classList.toggle("light-theme");
    localStorage.setItem(
      THEME_KEY,
      document.body.classList.contains("light-theme") ? "light" : "dark"
    );
    syncThemeUI();
  }

  if (localStorage.getItem(THEME_KEY) === "light") {
    document.body.classList.add("light-theme");
  }
  syncThemeUI();
  if (btnToggleTheme) btnToggleTheme.addEventListener("click", toggleTheme);
  if (btnToggleThemeAuth) btnToggleThemeAuth.addEventListener("click", toggleTheme);

  // ============================================================================
  // 2. ANTROPOMETRIA (PESO, ALTEZZA, BSA MOSTELLER & DUBOIS, BMI, IBW, AdjBW)
  // ============================================================================
  function getPatient() {
    const weight = Math.max(1, parseFloat(ptWeight.value) || 70);
    const height = Math.max(30, parseFloat(ptHeight.value) || 175);
    const sex = ptSex.value || "M";
    const bsaMosteller = Math.sqrt((height * weight) / 3600);
    const bsaDuBois = 0.007184 * Math.pow(weight, 0.425) * Math.pow(height, 0.725);
    const bmi = weight / Math.pow(height / 100, 2);
    const inchesOver60 = height / 2.54 - 60;
    const ibw = Math.max(10, (sex === "M" ? 50 : 45.5) + 2.3 * inchesOver60);
    const adjbw = weight > ibw ? ibw + 0.4 * (weight - ibw) : weight;
    return { weight, height, sex, bsaMosteller, bsaDuBois, bmi, ibw, adjbw };
  }

  function updatePatientMetrics() {
    const p = getPatient();
    outBsaMosteller.textContent = p.bsaMosteller.toFixed(2) + " m²";
    outBsaDuBois.textContent = p.bsaDuBois.toFixed(2) + " m²";
    outBmi.textContent = p.bmi.toFixed(1) + " kg/m²";
    outIbw.textContent = p.ibw.toFixed(1) + " kg";
    outAdjbw.textContent = p.adjbw.toFixed(1) + " kg";

    if (currentDrug && currentDrug.infusion && !drugModal.hidden) {
      refreshDrugCalcFromDose();
    }
    if (!universalCalcModal.hidden) {
      refreshUniversalFromDose();
    }
  }

  [ptWeight, ptHeight, ptSex].forEach((el) =>
    el.addEventListener("input", updatePatientMetrics)
  );

  // ============================================================================
  // 3. MOTORE DI CONVERSIONE INFUSIONE (γ/kg/min, mcg/kg/h, mg/kg/h, mcg/min, mcg/h, mg/h, UI/h)
  // ============================================================================
  function doseToRateMlH(dose, unit, mgInSyringe, mlTotal, weightKg) {
    if (!mgInSyringe || !mlTotal || mgInSyringe <= 0 || mlTotal <= 0) return 0;
    const concMgPerMl = mgInSyringe / mlTotal; // mg/mL (oppure UI/mL per insulina)
    const concMcgPerMl = concMgPerMl * 1000;

    switch (unit) {
      case "mcg/kg/min":
        return (dose * weightKg * 60) / concMcgPerMl;
      case "mcg/kg/h":
        return (dose * weightKg) / concMcgPerMl;
      case "mg/kg/h":
        return (dose * weightKg) / concMgPerMl;
      case "mcg/min":
        return (dose * 60) / concMcgPerMl;
      case "mcg/h":
        return dose / concMcgPerMl;
      case "mg/h":
      case "UI/h":
        return dose / concMgPerMl;
      default:
        return 0;
    }
  }

  function rateMlHToDose(rateMlH, unit, mgInSyringe, mlTotal, weightKg) {
    if (!mgInSyringe || !mlTotal || !weightKg || mgInSyringe <= 0 || mlTotal <= 0) return 0;
    const concMgPerMl = mgInSyringe / mlTotal;
    const concMcgPerMl = concMgPerMl * 1000;

    switch (unit) {
      case "mcg/kg/min":
        return (rateMlH * concMcgPerMl) / (weightKg * 60);
      case "mcg/kg/h":
        return (rateMlH * concMcgPerMl) / weightKg;
      case "mg/kg/h":
        return (rateMlH * concMgPerMl) / weightKg;
      case "mcg/min":
        return (rateMlH * concMcgPerMl) / 60;
      case "mcg/h":
        return rateMlH * concMcgPerMl;
      case "mg/h":
      case "UI/h":
        return rateMlH * concMgPerMl;
      default:
        return 0;
    }
  }

  function formatHourlyAmount(rateMlH, mgInSyringe, mlTotal, isInsulin) {
    const amt = rateMlH * (mgInSyringe / mlTotal);
    if (isInsulin) return amt.toFixed(2) + " UI/h";
    if (amt < 1) return (amt * 1000).toFixed(1) + " mcg/h";
    return amt.toFixed(2) + " mg/h";
  }

  // ============================================================================
  // 4. GRIGLIA FARMACI, RICERCA & FILTRI
  // ============================================================================
  function matchesDrug(d) {
    if (activeFilter === "INFUSION" && !d.infusion) return false;
    if (activeFilter !== "ALL" && activeFilter !== "INFUSION") {
      if (!d.tags || !d.tags.includes(activeFilter)) return false;
    }
    if (!searchQuery) return true;
    const hay = [
      d.name,
      d.intlName,
      d.drugClass,
      d.summary,
      (d.indicationsMain || []).join(" "),
      (d.indicationsSecondary || []).join(" "),
      (d.dosing || []).map((x) => x.pathology + " " + x.route + " " + x.dose).join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(searchQuery);
  }

  function renderGrid() {
    const list = ALL_DRUGS.filter(matchesDrug);
    drugCountBadge.textContent = list.length + " / " + ALL_DRUGS.length + " farmaci";
    drugGrid.innerHTML = "";
    emptyState.hidden = list.length > 0;

    list.forEach((drug) => {
      const card = document.createElement("article");
      card.className = "drug-card";
      card.tabIndex = 0;

      const tagsHtml = (drug.tags || [])
        .map((t) => `<span class="tag tag-${t}">${t}</span>`)
        .join("");

      const infHtml = drug.infusion
        ? `<span class="inf-badge">⚡ ${drug.infusion.unit}</span>`
        : "";

      card.innerHTML = `
        <div class="drug-card-head">
          <h3>${drug.name}</h3>
          ${infHtml}
        </div>
        <p class="drug-class-mini">${drug.drugClass}</p>
        <div class="card-tags">${tagsHtml}</div>
      `;
      card.addEventListener("click", () => openDrugModal(drug));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDrugModal(drug);
        }
      });
      drugGrid.appendChild(card);
    });
  }

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderGrid();
  });

  filterChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    filterChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderGrid();
  });

  // ============================================================================
  // 5. MODALE SCHEDA FARMACO & CALCOLATORE SPECIFICO
  // ============================================================================
  function renderList(ul, items) {
    ul.innerHTML = "";
    (items || []).forEach((txt) => {
      const li = document.createElement("li");
      li.textContent = txt;
      ul.appendChild(li);
    });
  }

  function openDrugModal(drug) {
    currentDrug = drug;
    modalTags.innerHTML = (drug.tags || [])
      .map((t) => `<span class="tag tag-${t}">${t}</span>`)
      .join("");
    modalDrugName.textContent = drug.name;
    modalDrugClass.textContent = drug.drugClass;
    modalSummary.textContent = drug.summary;
    renderList(modalIndMain, drug.indicationsMain);
    renderList(
      modalIndSec,
      drug.indicationsSecondary && drug.indicationsSecondary.length
        ? drug.indicationsSecondary
        : ["Nessuna indicazione secondaria principale segnalata."]
    );

    modalDosingList.innerHTML = (drug.dosing || [])
      .map(
        (row) => `
        <div class="dose-row">
          <div class="dose-row-head">
            <span class="dose-path">${row.pathology}</span>
            <span class="route-badge">${row.route}</span>
          </div>
          <div class="dose-text">${row.dose}</div>
        </div>`
      )
      .join("");

    renderList(modalContraind, drug.contraindications);
    renderList(modalSideEffects, drug.sideEffects);

    // Calcolatore infusione continua
    if (drug.infusion) {
      modalInfusionSection.hidden = false;
      const inf = drug.infusion;
      const isInsulin = inf.unit === "UI/h";
      calcMassUnit.textContent = isInsulin ? "UI" : "mg";
      calcDoseUnitLabel.textContent = inf.unit;
      thDoseUnit.textContent = "Dose (" + inf.unit + ")";

      calcDilutionPreset.innerHTML = "";
      inf.dilutions.forEach((dil, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = dil.label;
        calcDilutionPreset.appendChild(opt);
      });
      const firstDil = inf.dilutions[0];
      calcMg.value = firstDil.mg;
      calcMl.value = firstDil.ml;
      calcDoseInput.value = inf.defaultDose;
      refreshDrugCalcFromDose();
    } else {
      modalInfusionSection.hidden = true;
    }

    // Bibliografia PubMed
    const ref = PUBMED_REFS[drug.id];
    if (ref && ref.pmid) {
      modalBiblio.innerHTML = `
        <p><a href="${ref.url}" target="_blank" rel="noopener">${ref.title}</a></p>
        <div class="biblio-meta">
          ${ref.authors ? ref.authors + " — " : ""}<strong>${ref.journal || "PubMed"}</strong> (${ref.pubdate || ""}) • <strong>PMID: ${ref.pmid}</strong>${ref.doi ? " • DOI: " + ref.doi : ""}
        </div>
      `;
    } else {
      const q = encodeURIComponent(drug.intlName + " anesthesia critical care review");
      modalBiblio.innerHTML = `
        <p><a href="https://pubmed.ncbi.nlm.nih.gov/?term=${q}" target="_blank" rel="noopener">Cerca articoli di riferimento su PubMed per ${drug.intlName} →</a></p>
      `;
    }

    drugModal.hidden = false;
  }

  function updateDrugCalcDisplay(dose, rateMlH) {
    const inf = currentDrug.infusion;
    const p = getPatient();
    const mg = parseFloat(calcMg.value) || 0;
    const ml = parseFloat(calcMl.value) || 1;
    const isInsulin = inf.unit === "UI/h";
    const concMgMl = mg / ml;

    calcPatientSummary.textContent = `Peso: ${p.weight} kg • Altezza: ${p.height} cm • BSA: ${p.bsaMosteller.toFixed(2)} m²`;
    if (isInsulin) {
      calcConcDisplay.textContent = concMgMl.toFixed(2) + " UI/mL";
    } else if (concMgMl < 1) {
      calcConcDisplay.textContent = (concMgMl * 1000).toFixed(1) + " mcg/mL";
    } else {
      calcConcDisplay.textContent = `${concMgMl.toFixed(2)} mg/mL (${(concMgMl * 1000).toFixed(0)} mcg/mL)`;
    }

    const hourlyStr = formatHourlyAmount(rateMlH, mg, ml, isInsulin);
    const perBsa = isInsulin
      ? ((rateMlH * concMgMl) / p.bsaMosteller).toFixed(2) + " UI/h/m²"
      : ((rateMlH * concMgMl * 1000) / 60 / p.bsaMosteller).toFixed(2) + " mcg/min/m²";

    calcExtraMetrics.innerHTML = `
      <strong>Infusione attuale:</strong> ${rateMlH.toFixed(2)} mL/h = <strong>${hourlyStr}</strong>
      • Dose indicizzata su BSA (${p.bsaMosteller.toFixed(2)} m²): <strong>${perBsa}</strong>
      • Range clinico indicativo: <strong>${inf.min} – ${inf.max} ${inf.unit}</strong>
    `;

    // Tabella di conversione dinamica
    calcTableBody.innerHTML = (inf.steps || [])
      .map((stepDose) => {
        const r = doseToRateMlH(stepDose, inf.unit, mg, ml, p.weight);
        const hAmt = formatHourlyAmount(r, mg, ml, isInsulin);
        const bsaAmt = isInsulin
          ? ((r * concMgMl) / p.bsaMosteller).toFixed(2) + " UI/h/m²"
          : ((r * concMgMl * 1000) / 60 / p.bsaMosteller).toFixed(2) + " mcg/min/m²";
        return `
          <tr>
            <td><strong>${stepDose} ${inf.unit}</strong></td>
            <td><strong>${r.toFixed(2)} mL/h</strong></td>
            <td>${hAmt}</td>
            <td>${bsaAmt}</td>
          </tr>`;
      })
      .join("");
  }

  function refreshDrugCalcFromDose() {
    if (!currentDrug || !currentDrug.infusion) return;
    const p = getPatient();
    const dose = Math.max(0, parseFloat(calcDoseInput.value) || 0);
    const mg = parseFloat(calcMg.value) || 0;
    const ml = parseFloat(calcMl.value) || 1;
    const rate = doseToRateMlH(dose, currentDrug.infusion.unit, mg, ml, p.weight);
    calcRateInput.value = rate.toFixed(2);
    updateDrugCalcDisplay(dose, rate);
  }

  function refreshDrugCalcFromRate() {
    if (!currentDrug || !currentDrug.infusion) return;
    const p = getPatient();
    const rate = Math.max(0, parseFloat(calcRateInput.value) || 0);
    const mg = parseFloat(calcMg.value) || 0;
    const ml = parseFloat(calcMl.value) || 1;
    const dose = rateMlHToDose(rate, currentDrug.infusion.unit, mg, ml, p.weight);
    calcDoseInput.value = dose.toFixed(3);
    updateDrugCalcDisplay(dose, rate);
  }

  calcDilutionPreset.addEventListener("change", () => {
    if (!currentDrug || !currentDrug.infusion) return;
    const dil = currentDrug.infusion.dilutions[parseInt(calcDilutionPreset.value, 10)];
    if (dil) {
      calcMg.value = dil.mg;
      calcMl.value = dil.ml;
      refreshDrugCalcFromDose();
    }
  });
  calcMg.addEventListener("input", refreshDrugCalcFromDose);
  calcMl.addEventListener("input", refreshDrugCalcFromDose);
  calcDoseInput.addEventListener("input", refreshDrugCalcFromDose);
  calcRateInput.addEventListener("input", refreshDrugCalcFromRate);

  btnCloseModal.addEventListener("click", () => (drugModal.hidden = true));
  drugModal.addEventListener("click", (e) => {
    if (e.target === drugModal) drugModal.hidden = true;
  });

  // ============================================================================
  // 6. CALCOLATORE UNIVERSALE γ/kg/min ↔ mL/h
  // ============================================================================
  function updateUniSummary(dose, rate) {
    const p = getPatient();
    const mg = parseFloat(uniMg.value) || 0;
    const ml = parseFloat(uniMl.value) || 1;
    const concMgMl = mg / ml;
    uniConc.textContent =
      concMgMl < 1
        ? (concMgMl * 1000).toFixed(1) + " mcg/mL"
        : `${concMgMl.toFixed(2)} mg/mL (${(concMgMl * 1000).toFixed(0)} mcg/mL)`;
    const mgH = rate * concMgMl;
    const mcgMin = (mgH * 1000) / 60;
    uniSummary.innerHTML = `
      Paziente: <strong>${p.weight} kg</strong> • BSA: <strong>${p.bsaMosteller.toFixed(2)} m²</strong><br>
      Equivalente: <strong>${rate.toFixed(2)} mL/h</strong> = <strong>${mgH.toFixed(3)} mg/h</strong> = <strong>${mcgMin.toFixed(2)} mcg/min</strong> (${(mcgMin / p.bsaMosteller).toFixed(2)} mcg/min/m²)
    `;
  }

  function refreshUniversalFromDose() {
    const p = getPatient();
    const unit = uniUnit.value;
    uniDoseLabel.textContent = unit;
    const dose = Math.max(0, parseFloat(uniDose.value) || 0);
    const mg = parseFloat(uniMg.value) || 0;
    const ml = parseFloat(uniMl.value) || 1;
    const rate = doseToRateMlH(dose, unit, mg, ml, p.weight);
    uniRate.value = rate.toFixed(2);
    updateUniSummary(dose, rate);
  }

  function refreshUniversalFromRate() {
    const p = getPatient();
    const unit = uniUnit.value;
    uniDoseLabel.textContent = unit;
    const rate = Math.max(0, parseFloat(uniRate.value) || 0);
    const mg = parseFloat(uniMg.value) || 0;
    const ml = parseFloat(uniMl.value) || 1;
    const dose = rateMlHToDose(rate, unit, mg, ml, p.weight);
    uniDose.value = dose.toFixed(3);
    updateUniSummary(dose, rate);
  }

  btnOpenUniversalCalc.addEventListener("click", () => {
    universalCalcModal.hidden = false;
    refreshUniversalFromDose();
  });
  btnCloseUniCalc.addEventListener("click", () => (universalCalcModal.hidden = true));
  universalCalcModal.addEventListener("click", (e) => {
    if (e.target === universalCalcModal) universalCalcModal.hidden = true;
  });
  [uniUnit, uniMg, uniMl, uniDose].forEach((el) =>
    el.addEventListener("input", refreshUniversalFromDose)
  );
  uniRate.addEventListener("input", refreshUniversalFromRate);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      drugModal.hidden = true;
      universalCalcModal.hidden = true;
    }
  });

  // ============================================================================
  // 7. PWA (identico a ModelColor: registrazione immediata ./sw.js + pulsanti Installa)
  // ============================================================================
  function initPwa() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((r) => {
          if (r.active && r.active.scriptURL && r.active.scriptURL.endsWith("service-worker.js")) {
            r.unregister();
          }
        });
      }).catch(() => {});
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    const installBtns = [
      document.getElementById("btn-install-pwa"),
      document.getElementById("btn-install-pwa-auth")
    ].filter(Boolean);

    let deferredPrompt = null;

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtns.forEach((b) => (b.hidden = false));
    });

    installBtns.forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtns.forEach((b) => (b.hidden = true));
      });
    });

    window.addEventListener("appinstalled", () => {
      installBtns.forEach((b) => (b.hidden = true));
    });
  }

  initPwa();
})();
