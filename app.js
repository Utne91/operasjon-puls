"use strict";

const STORAGE_KEY = "operasjon-puls-v2";
const ROOM_COUNT = 10;
const KEY_POSITIONS = [1, 3, 0, 2, 1, 0, 3, 2, 1];
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const rooms = [
  {
    title: "Alarm i ungdomshjernen",
    intro: "Sikkerhetssystemet reagerer på stress. Velg det klokeste svaret i hver situasjon.",
    questions: [
      ["Hva kan litt stress gjøre før en prøve?", ["Gjøre deg skjerpet og konsentrert", "Alltid gjøre deg syk", "Fjerne alle følelser"], 0],
      ["Hva er lurt hvis sterke følelser ofte tar overhånd?", ["Skjule det for alle", "Snakke med en trygg voksen eller helsepersonell", "Bli sint på andre"], 1],
      ["Hva er noe av det siste som blir ferdig utviklet i hjernen?", ["Evnen til å se konsekvenser", "Evnen til å høre", "Evnen til å lære ord"], 0],
      ["Hva er en ansvarlig måte å bli mer selvstendig på?", ["Aldri be om hjelp", "Ta alle sjanser", "Be om hjelp når man trenger det"], 2]
    ],
    hint: "Tenk på hva som hjelper kroppen og hodet på en trygg måte."
  },
  {
    title: "Identitetslaboratoriet",
    intro: "Sorter begrepene i riktig beholder. Trykk først på et kort, så på riktig beholder.",
    sort: {
      zones: ["Kjønnsidentitet", "Seksuell orientering"],
      items: [
        ["Hvem jeg føler at jeg er", 0],
        ["Hvem jeg kan forelske meg i", 1],
        ["Kan være gutt, jente, begge eller ingen", 0],
        ["Heterofil, homofil eller bifil", 1],
        ["Sitter i hodet og handler om egen opplevelse", 0],
        ["Sier noe om hvem man tiltrekkes av", 1]
      ]
    },
    hint: "Identitet handler om hvem du er. Orientering handler om hvem du tiltrekkes av."
  },
  {
    title: "Kroppens kontrollrom",
    intro: "Koble hver kroppsdel til riktig oppgave. Velg ett blått og ett grønt kort.",
    match: [
      ["Eggstokker", "Her modnes eggcellene"],
      ["Bitestikler", "Her lagres og modnes sædcellene"],
      ["Eggledere", "Her kan befruktning skje"],
      ["Prostata", "Her produseres sædvæske"],
      ["Livmor", "Her kan et foster utvikle seg"],
      ["Klitoris", "Følsomt område med mange nerveceller"]
    ],
    hint: "Tenk på hvor celler modnes, hvor væske lages, og hvor et foster kan utvikle seg."
  },
  {
    title: "Samtykkeskanneren",
    intro: "Velg alle utsagnene som beskriver ekte samtykke. Flere svar er riktige.",
    multi: [
      ["Samtykke er frivillig, uten press.", true],
      ["Stillhet betyr ja.", false],
      ["Det er alltid lov å ombestemme seg.", true],
      ["Et ja tidligere gjelder for alltid.", false],
      ["Det tryggeste er å spørre og få et tydelig svar.", true],
      ["Kroppen kan reagere selv om personen ikke vil.", true],
      ["Man kan overtale noen til de gir opp.", false],
      ["Et nei skal respekteres med én gang.", true]
    ],
    hint: "Samtykke er frivillig, tydelig, aktivt og kan trekkes tilbake."
  },
  {
    title: "Beredskapsrekkefølgen",
    intro: "Et privat bilde blir delt uten samtykke. Sett handlingene i en klok rekkefølge ved å trykke på kortene.",
    order: [
      "Ikke del bildet videre",
      "Ta vare på nødvendig bevis uten å spre bildet",
      "Fortell det raskt til en trygg voksen",
      "Be om hjelp til å rapportere og stoppe delingen",
      "Minn den utsatte på at skylden ligger hos den som deler"
    ],
    hint: "Stopp spredningen først, sikre nødvendig hjelp og støtt personen som er utsatt."
  },
  {
    title: "Helsekodelåsen",
    intro: "Les sporene og velg fagordene som åpner de fire låsene.",
    locks: [
      ["Hva bør man helst bruke til vanlig vask av underlivet?", "VANN", ["PARFYME", "VANN", "SÅPE"]],
      ["Hva bør man gjøre etter ubeskyttet sex med en ny partner?", "TESTE", ["VENTE", "TESTE", "SKJULE"]],
      ["Hvilket prevensjonsmiddel beskytter også mot mange SOI?", "KONDOM", ["P-PILLE", "P-STAV", "KONDOM"]],
      ["Hva kalles en sykdom eller betennelse som skyldes bakterier, virus eller sopp?", "INFEKSJON", ["HORMON", "PUBERTET", "INFEKSJON"]]
    ],
    hint: "Svarene finnes i temaene hygiene, testing, beskyttelse og sykdom."
  },
  {
    title: "Akuttmottaket",
    intro: "Velg den klokeste handlingen i hver situasjon. Situasjonene kommer i ulik rekkefølge.",
    questions: [
      ["Kondomet sprakk i går. Hva er klokest?", ["Søke råd raskt om nødprevensjon og testing", "Vente til neste måned", "Vaske med såpe"], 0],
      ["Du har hatt ubeskyttet sex med en ny partner, men ingen symptomer. Hva gjør du?", ["Ingenting, siden du føler deg frisk", "Tester deg når helsepersonell anbefaler det", "Spør om partneren ser frisk ut"], 1],
      ["Du har sterke eller langvarige smerter. Hva er klokest?", ["Søke hjelp hos lege eller helsesykepleier", "Holde det hemmelig", "Bare lese kommentarer på nett"], 0],
      ["En venn blir presset til å sende nakenbilder. Hva råder du vennen til?", ["Si nei og kontakte en trygg voksen", "Sende bildet for å unngå konflikt", "Be om et bilde tilbake"], 0],
      ["En person sier stopp under nærhet. Hva gjør du?", ["Stopper med én gang", "Spør hvorfor før du stopper", "Fortsetter forsiktig"], 0]
    ],
    hint: "Velg handlingen som reduserer risiko og skaffer trygg hjelp raskt."
  },
  {
    title: "Prevensjonssentralen",
    intro: "Sorter kortene i sikker kunnskap og risikable myter.",
    sort: {
      zones: ["Sikker kunnskap", "Risikabel myte"],
      items: [
        ["Kondom beskytter mot graviditet og mange SOI", 0],
        ["Hoppe av i svingen er en trygg metode", 1],
        ["P-stav virker lenge uten daglig husking", 0],
        ["Man kan alltid vite nøyaktig når eggløsning skjer", 1],
        ["Nødprevensjon bør vurderes raskt etter kondomsprekk", 0],
        ["P-piller beskytter mot seksuelt overførbare infeksjoner", 1],
        ["Begge har ansvar for prevensjon", 0],
        ["Man kan se om noen har en SOI", 1]
      ]
    },
    hint: "Sikre påstander reduserer risiko. Myter lover mer sikkerhet enn de kan holde."
  },
  {
    title: "Pulsslangen",
    intro: "Samle 100 energipoeng. Ved 25, 50 og 75 poeng må du åpne en faglig kontrollport.",
    snake: true,
    hint: "Bruk piltastene eller knappene. Planlegg svingen og les kontrollportene nøye."
  },
  {
    title: "Sluttkammeret",
    intro: "Bruk det gule nøkkeltegnet fra hver av de ni kodene. Skriv tegnene i romrekkefølge.",
    vault: true,
    hint: "Sluttkoden består av nøyaktig ett gult, understreket tegn fra hvert utfordringsrom."
  }
];

let state = null;
let currentRoom = 0;
let soundOn = true;
let timerHandle = null;
let snakeHandle = null;
let selectedSortItem = null;

const $ = (selector) => document.querySelector(selector);
const startScreen = $("#startScreen");
const gameScreen = $("#gameScreen");
const roomStage = $("#roomStage");

function freshState(name) {
  return {
    name,
    sessionId: crypto.randomUUID(),
    startedAt: Date.now(),
    completed: Array(ROOM_COUNT).fill(false),
    attempts: Array(ROOM_COUNT).fill(0),
    codes: [],
    finishedAt: null
  };
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (parsed && parsed.name && parsed.sessionId && Array.isArray(parsed.completed)) return parsed;
  } catch (_) {}
  return null;
}

async function makeCodes(sessionId) {
  const codes = [];
  for (let room = 0; room < ROOM_COUNT - 1; room++) {
    const bytes = new TextEncoder().encode(`PULS|${sessionId}|${room}|ARKIV-7319`);
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    codes.push(Array.from(digest.slice(0, 4), b => ALPHABET[b % ALPHABET.length]).join(""));
  }
  return codes;
}

function vaultKey() {
  return state.codes.map((code, i) => code[KEY_POSITIONS[i]]).join("");
}

function sanitizeName(value) {
  return value.replace(/[<>]/g, "").trim().slice(0, 24);
}

function seededShuffle(items, salt) {
  let seed = 2166136261;
  for (const char of `${state.sessionId}|${salt}`) {
    seed ^= char.charCodeAt(0);
    seed = Math.imul(seed, 16777619);
  }
  const result = [...items];
  const random = () => {
    seed += 0x6D2B79F5;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

async function begin(name, existing = false) {
  if (!existing) {
    state = freshState(sanitizeName(name));
    state.codes = await makeCodes(state.sessionId);
    save();
  }
  currentRoom = state.completed.findIndex(done => !done);
  if (currentRoom < 0) currentRoom = ROOM_COUNT - 1;
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  $("#playerLabel").textContent = state.name;
  renderMap();
  renderRoom();
  startTimer();
}

function renderMap() {
  $("#progressText").textContent = `${state.completed.filter(Boolean).length} / ${ROOM_COUNT} rom åpnet`;
  $("#roomMap").innerHTML = rooms.map((room, i) => {
    const accessible = i === 0 || state.completed[i - 1] || state.completed[i];
    const classes = ["map-room", i === currentRoom ? "current" : "", state.completed[i] ? "done" : ""].join(" ");
    return `<button class="${classes}" data-room="${i}" ${accessible ? "" : "disabled"}>
      <span class="map-number">${state.completed[i] ? "✓" : i + 1}</span><span>${room.title}</span>
    </button>`;
  }).join("");
  document.querySelectorAll(".map-room:not(:disabled)").forEach(button => {
    button.addEventListener("click", () => {
      currentRoom = Number(button.dataset.room);
      stopSnake();
      renderMap();
      renderRoom();
    });
  });
}

function renderRoom() {
  stopSnake();
  selectedSortItem = null;
  const room = rooms[currentRoom];
  let body = "";
  if (state.completed[currentRoom]) body = completedRoomMarkup();
  else if (room.questions) body = questionRoomMarkup(room);
  else if (room.sort) body = sortRoomMarkup(room);
  else if (room.match) body = matchRoomMarkup(room);
  else if (room.multi) body = multiRoomMarkup(room);
  else if (room.order) body = orderRoomMarkup(room);
  else if (room.locks) body = locksRoomMarkup(room);
  else if (room.snake) body = snakeRoomMarkup();
  else if (room.vault) body = vaultRoomMarkup();

  roomStage.innerHTML = `<article class="room-card">
    <p class="eyebrow">ROM ${String(currentRoom + 1).padStart(2, "0")} / SIKKERHETSNIVÅ ${Math.min(currentRoom + 1, ROOM_COUNT)}</p>
    <h2>${room.title}</h2>
    <p class="room-intro">${room.intro}</p>
    ${body}
  </article>`;

  bindRoomEvents();
  if (room.snake && !state.completed[currentRoom]) setupSnake();
}

function questionRoomMarkup(room) {
  const orderedQuestions = seededShuffle(room.questions.map((q, source) => ({q, source})), `room-${currentRoom}-questions`);
  return orderedQuestions.map(({q, source}, qi) => {
    const orderedAnswers = seededShuffle(q[1].map((answer, sourceAnswer) => ({answer, sourceAnswer})), `room-${currentRoom}-question-${source}`);
    return `
    <div class="question-card" data-question="${qi}" data-source="${source}">
      <p>${qi + 1}. ${q[0]}</p>
      <div class="choices">
        ${orderedAnswers.map(({answer, sourceAnswer}) => `<button class="choice" data-answer="${sourceAnswer}">${answer}</button>`).join("")}
      </div>
    </div>`;
  }).join("") +
    `<div id="hintArea"></div><div class="room-footer"><button id="checkAnswers" class="small-button">KONTROLLER SVARENE</button><span class="feedback" id="feedback"></span></div>`;
}

function sortRoomMarkup(room) {
  return `<div id="sortItems" class="sort-items">
      ${room.sort.items.map((item, i) => `<button class="sort-item" data-item="${i}" data-zone="${item[1]}">${item[0]}</button>`).join("")}
    </div>
    <div class="sort-grid">
      ${room.sort.zones.map((zone, i) => `<div class="sort-zone" data-zone="${i}"><h3>${zone}</h3><button class="zone-target" data-zone="${i}">PLASSER HER</button><div class="zone-items"></div></div>`).join("")}
    </div>
    <div id="hintArea"></div><div class="room-footer"><button id="checkSort" class="small-button">KONTROLLER SORTERINGEN</button><span class="feedback" id="feedback"></span></div>`;
}

function matchRoomMarkup(room) {
  const left = seededShuffle(room.match.map((pair, i) => [pair[0], i]), `match-left-${currentRoom}`);
  const right = seededShuffle(room.match.map((pair, i) => [pair[1], i]), `match-right-${currentRoom}`);
  return `<div class="match-grid">
    <div><h3>Kroppsdel</h3>${left.map(item => `<button class="match-card left" data-pair="${item[1]}" data-side="left">${item[0]}</button>`).join("")}</div>
    <div><h3>Oppgave</h3>${right.map(item => `<button class="match-card right" data-pair="${item[1]}" data-side="right">${item[0]}</button>`).join("")}</div>
  </div><div id="hintArea"></div><div class="room-footer"><span class="feedback" id="feedback">0 av ${room.match.length} koblinger funnet</span></div>`;
}

function multiRoomMarkup(room) {
  const items = seededShuffle(room.multi.map((item, i) => [item[0], item[1], i]), `multi-${currentRoom}`);
  return `<div class="multi-list">${items.map(item => `<button class="multi-choice" data-correct="${item[1]}" data-item="${item[2]}"><span class="checkmark">□</span>${item[0]}</button>`).join("")}</div>
    <div id="hintArea"></div><div class="room-footer"><button id="checkMulti" class="small-button">SKANN VALGENE</button><span class="feedback" id="feedback"></span></div>`;
}

function orderRoomMarkup(room) {
  const items = seededShuffle(room.order.map((text, i) => [text, i]), `order-${currentRoom}`);
  return `<div class="order-layout">
    <div><h3>Handlinger</h3><div id="orderSource">${items.map(item => `<button class="order-card" data-order="${item[1]}">${item[0]}</button>`).join("")}</div></div>
    <div><h3>Din rekkefølge</h3><div id="orderTarget" class="order-target"><p>Trykk på kortene i riktig rekkefølge.</p></div></div>
  </div><div id="hintArea"></div><div class="room-footer"><button id="checkOrder" class="small-button">KONTROLLER REKKEFØLGEN</button><button id="resetOrder" class="small-button alt">NULLSTILL</button><span class="feedback" id="feedback"></span></div>`;
}

function locksRoomMarkup(room) {
  return `<div class="locks-grid">${room.locks.map((lock, i) => {
    const options = seededShuffle(lock[2], `lock-${currentRoom}-${i}`);
    return `<div class="lock-card" data-lock="${i}"><span class="eyebrow">LÅS ${i + 1}</span><p>${lock[0]}</p><div class="word-bank">${options.map(word => `<button class="word-choice" data-word="${word}">${word}</button>`).join("")}</div></div>`;
  }).join("")}</div>
    <div id="hintArea"></div><div class="room-footer"><button id="checkLocks" class="small-button">PRØV FAGORDENE</button><span class="feedback" id="feedback"></span></div>`;
}

function completedRoomMarkup() {
  if (currentRoom === ROOM_COUNT - 1) return certificateMarkup();
  const code = state.codes[currentRoom];
  const pos = KEY_POSITIONS[currentRoom];
  const marked = [...code].map((c, i) => `<span class="${i === pos ? "key-char" : ""}">${c}</span>`).join("");
  return `<div class="success-box"><strong>Rommet er åpnet.</strong> Denne koden tilhører bare spilløkten din.</div>
    <div class="code-panel"><span class="eyebrow">PERSONLIG ROMKODE</span><div class="room-code">${marked}</div><p>Skriv ned det <strong>gule, understrekede tegnet</strong>. Du trenger det i sluttkammeret.</p></div>
    <div class="room-footer">${currentRoom < ROOM_COUNT - 2 ? `<button id="nextRoom" class="small-button">GÅ TIL NESTE ROM</button>` : `<button id="nextRoom" class="small-button">GÅ TIL SLUTTKAMMERET</button>`}</div>`;
}

function snakeRoomMarkup() {
  return `<div class="snake-wrap">
      <div>
        <canvas id="snakeCanvas" width="520" height="520"></canvas>
        <div class="mobile-controls">
          <button class="up" data-dir="up">↑</button>
          <button class="left" data-dir="left">←</button>
          <button class="down" data-dir="down">↓</button>
          <button class="right" data-dir="right">→</button>
        </div>
      </div>
      <div class="snake-info">
        <span class="eyebrow">ENERGIPOENG</span>
        <div class="snake-score"><span id="snakeScore">0</span> / 100</div>
        <p>Samle de gule punktene. Du får 5 poeng per punkt. Poengene beholdes hvis du krasjer.</p>
        <button id="startSnake" class="small-button">START / FORTSETT</button>
        <div id="snakeGate"></div><div id="hintArea"></div>
      </div>
    </div>`;
}

function vaultRoomMarkup() {
  const slots = state.codes.map((code, i) => `<div class="vault-slot">Rom ${i + 1}: ${[...code].map((c, j) => j === KEY_POSITIONS[i] ? `<span class="key-char">${c}</span>` : "•").join("")}</div>`).join("");
  return `${state.completed.slice(0, ROOM_COUNT - 1).every(Boolean) ? `
    <div class="vault-grid">${slots}</div>
    <label for="vaultInput">Sluttkode med 9 tegn</label>
    <input id="vaultInput" maxlength="9" autocomplete="off" placeholder="XXXXXXXXX">
    <div class="room-footer"><button id="openVault" class="small-button">ÅPNE ARKIVET</button><span class="feedback" id="feedback"></span></div>` :
    `<div class="alert-box">Du må åpne de ni første rommene før sluttkammeret virker.</div>`}`;
}

function certificateMarkup() {
  const seconds = Math.max(1, Math.round((state.finishedAt - state.startedAt) / 1000));
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, "0");
  return `<div class="certificate">
    <p>OPERASJON PULS</p>
    <h2>Oppdrag fullført</h2>
    <p>Dette bekrefter at</p>
    <div class="winner">${state.name}</div>
    <p>har åpnet Identitetsarkivet ved å vise kunnskap, respekt og kloke valg.</p>
    <div class="stamp">ARKIVET ER SIKRET</div>
    <p><strong>Tid:</strong> ${mins}:${secs} &nbsp; <strong>Feilforsøk:</strong> ${state.attempts.reduce((a,b) => a + b, 0)}</p>
    <p><strong>Kontroll-ID:</strong> ${state.sessionId.slice(0, 8).toUpperCase()}</p>
  </div>
  <div class="room-footer"><button id="printCertificate" class="small-button">SKRIV UT / LAGRE DIPLOM</button></div>`;
}

function bindRoomEvents() {
  document.querySelectorAll(".choice").forEach(button => button.addEventListener("click", () => {
    button.closest(".choices").querySelectorAll(".choice").forEach(b => b.classList.remove("selected", "correct", "wrong"));
    button.classList.add("selected");
    beep(320, .04);
  }));
  $("#checkAnswers")?.addEventListener("click", checkAnswers);
  $("#checkSort")?.addEventListener("click", checkSort);
  $("#checkMulti")?.addEventListener("click", checkMulti);
  $("#checkOrder")?.addEventListener("click", checkOrder);
  $("#resetOrder")?.addEventListener("click", renderRoom);
  $("#checkLocks")?.addEventListener("click", checkLocks);
  $("#nextRoom")?.addEventListener("click", () => {
    currentRoom = Math.min(currentRoom + 1, ROOM_COUNT - 1);
    renderMap();
    renderRoom();
  });
  $("#openVault")?.addEventListener("click", openVault);
  $("#printCertificate")?.addEventListener("click", () => window.print());

  document.querySelectorAll(".sort-item").forEach(item => item.addEventListener("click", event => {
    event.stopPropagation();
    document.querySelectorAll(".sort-item").forEach(x => x.classList.remove("active"));
    selectedSortItem = item;
    item.classList.add("active");
  }));
  document.querySelectorAll(".zone-target").forEach(zone => zone.addEventListener("click", () => {
    if (!selectedSortItem) return;
    zone.closest(".sort-zone").querySelector(".zone-items").append(selectedSortItem);
    selectedSortItem.classList.remove("active");
    selectedSortItem.dataset.placed = zone.dataset.zone;
    selectedSortItem = null;
    beep(360, .04);
  }));
  bindMatchEvents();
  document.querySelectorAll(".multi-choice").forEach(button => button.addEventListener("click", () => {
    button.classList.toggle("selected");
    button.querySelector(".checkmark").textContent = button.classList.contains("selected") ? "✓" : "□";
  }));
  document.querySelectorAll(".word-choice").forEach(button => button.addEventListener("click", () => {
    button.closest(".word-bank").querySelectorAll(".word-choice").forEach(choice => choice.classList.remove("selected", "wrong"));
    button.classList.add("selected");
    beep(340, .04);
  }));
  document.querySelectorAll(".order-card").forEach(button => button.addEventListener("click", () => {
    const target = $("#orderTarget");
    target.querySelector("p")?.remove();
    button.innerHTML = `<span class="order-number">${target.querySelectorAll(".order-card").length + 1}</span>${button.textContent}`;
    button.disabled = true;
    target.append(button);
    beep(360, .04);
  }));
}

function bindMatchEvents() {
  let selected = null;
  document.querySelectorAll(".match-card").forEach(card => card.addEventListener("click", () => {
    if (card.classList.contains("matched")) return;
    if (!selected || selected.dataset.side === card.dataset.side) {
      document.querySelectorAll(`.match-card[data-side="${card.dataset.side}"]`).forEach(x => x.classList.remove("selected"));
      selected = card;
      card.classList.add("selected");
      return;
    }
    if (selected.dataset.pair === card.dataset.pair) {
      selected.classList.remove("selected");
      selected.classList.add("matched");
      card.classList.add("matched");
      const found = document.querySelectorAll(".match-card.matched").length / 2;
      setFeedback(`${found} av ${rooms[currentRoom].match.length} koblinger funnet`);
      selected = null;
      if (found === rooms[currentRoom].match.length) setTimeout(completeRoom, 350);
    } else {
      const first = selected;
      first.classList.add("wrong");
      card.classList.add("wrong");
      state.attempts[currentRoom]++;
      save();
      setTimeout(() => { first.classList.remove("selected", "wrong"); card.classList.remove("wrong"); }, 450);
      selected = null;
    }
  }));
}

function checkAnswers() {
  const room = rooms[currentRoom];
  const cards = [...document.querySelectorAll(".question-card")];
  const allAnswered = cards.every(card => card.querySelector(".selected"));
  if (!allAnswered) return setFeedback("Svar på alle spørsmålene først.");

  let correct = 0;
  cards.forEach(card => {
    const picked = card.querySelector(".selected");
    const right = room.questions[Number(card.dataset.source)][2];
    picked.classList.add(Number(picked.dataset.answer) === right ? "correct" : "wrong");
    if (Number(picked.dataset.answer) === right) correct++;
  });
  if (correct === cards.length) completeRoom();
  else failAttempt(`${correct} av ${cards.length} riktige. Se hintet og prøv igjen.`);
}

function checkSort() {
  const items = [...document.querySelectorAll(".sort-item")];
  if (items.some(item => item.dataset.placed === undefined)) return setFeedback("Plasser alle kortene først.");
  const correct = items.every(item => item.dataset.placed === item.dataset.zone);
  if (correct) completeRoom();
  else failAttempt("Noen kort ligger feil. Les hintet og sorter på nytt.");
}

function checkMulti() {
  const choices = [...document.querySelectorAll(".multi-choice")];
  const correct = choices.every(button => button.classList.contains("selected") === (button.dataset.correct === "true"));
  if (correct) completeRoom();
  else failAttempt("Noen trygge utsagn mangler, eller et usikkert utsagn er valgt.");
}

function checkOrder() {
  const chosen = [...$("#orderTarget").querySelectorAll(".order-card")];
  if (chosen.length !== rooms[currentRoom].order.length) return setFeedback("Plasser alle handlingene først.");
  const correct = chosen.every((button, i) => Number(button.dataset.order) === i);
  if (correct) completeRoom();
  else failAttempt("Rekkefølgen er ikke helt trygg ennå. Nullstill og prøv igjen.");
}

function checkLocks() {
  const room = rooms[currentRoom];
  const cards = [...document.querySelectorAll(".lock-card")];
  if (cards.some(card => !card.querySelector(".word-choice.selected"))) return setFeedback("Velg ett ord til hver lås først.");
  const correct = cards.every(card => card.querySelector(".word-choice.selected").dataset.word === room.locks[Number(card.dataset.lock)][1]);
  if (correct) return completeRoom();
  cards.forEach(card => {
    const selected = card.querySelector(".word-choice.selected");
    if (selected.dataset.word !== room.locks[Number(card.dataset.lock)][1]) selected.classList.add("wrong");
  });
  failAttempt("Minst ett valgt fagord passer ikke til sporet.");
}

function failAttempt(message) {
  state.attempts[currentRoom]++;
  save();
  setFeedback(message);
  $("#hintArea").innerHTML = `<div class="hint-box"><strong>Hint:</strong> ${rooms[currentRoom].hint || "Se over valgene og prøv igjen."}</div>`;
  beep(135, .16);
}

function completeRoom() {
  state.completed[currentRoom] = true;
  save();
  beep(720, .08);
  setTimeout(() => beep(950, .12), 100);
  toast("Sikkerhetsrom åpnet. Personlig kode generert.");
  renderMap();
  renderRoom();
}

function openVault() {
  const entered = $("#vaultInput").value.toUpperCase().replace(/\s/g, "");
  if (entered !== vaultKey()) return failAttempt("Koden stemmer ikke. Bruk ett gult tegn fra hvert rom, i rekkefølge.");
  state.completed[ROOM_COUNT - 1] = true;
  state.finishedAt = Date.now();
  save();
  beep(900, .1);
  setTimeout(() => beep(1150, .16), 120);
  renderMap();
  renderRoom();
}

function setFeedback(message) {
  const target = $("#feedback");
  if (target) target.textContent = message;
}

function toast(message) {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  setTimeout(() => element.classList.remove("show"), 2700);
}

function startTimer() {
  clearInterval(timerHandle);
  const render = () => {
    const elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
    const remaining = Math.max(0, 1800 - elapsed);
    const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
    const seconds = String(remaining % 60).padStart(2, "0");
    $("#timer").textContent = `${minutes}:${seconds}`;
    if (remaining === 0) $("#timer").style.color = "var(--red)";
  };
  render();
  timerHandle = setInterval(render, 1000);
}

function beep(frequency, duration) {
  if (!soundOn) return;
  try {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + duration);
  } catch (_) {}
}

function setupSnake() {
  const canvas = $("#snakeCanvas");
  const ctx = canvas.getContext("2d");
  const cells = 20;
  const size = canvas.width / cells;
  const gates = [
    ["Hva beskytter både mot graviditet og mange SOI?", ["P-pille", "Kondom", "Hoppe av i svingen"], 1],
    ["Hva gjelder for samtykke?", ["Det kan trekkes tilbake", "Stillhet betyr ja", "Det varer for alltid"], 0],
    ["Hva bør man helst bruke til vanlig vask av underlivet?", ["Parfyme", "Mye såpe", "Vann"], 2]
  ];
  const obstacles = [{x:4,y:4},{x:5,y:4},{x:14,y:5},{x:14,y:6},{x:5,y:14},{x:6,y:14},{x:14,y:14},{x:15,y:14}];
  let snake = [];
  let direction = {x: 1, y: 0};
  let queued = direction;
  let food = {x: 14, y: 10};
  let score = 0;
  let gateIndex = 0;

  const resetSnake = () => {
    snake = [{x: 7, y: 10}, {x: 6, y: 10}, {x: 5, y: 10}];
    direction = {x: 1, y: 0};
    queued = direction;
  };

  const draw = () => {
    ctx.fillStyle = "#06131d";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(85,231,255,.07)";
    for (let i = 0; i <= cells; i++) {
      ctx.beginPath(); ctx.moveTo(i * size, 0); ctx.lineTo(i * size, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * size); ctx.lineTo(canvas.width, i * size); ctx.stroke();
    }
    ctx.fillStyle = "#ffd166";
    ctx.fillRect(food.x * size + 4, food.y * size + 4, size - 8, size - 8);
    if (score >= 50) obstacles.forEach(part => {
      ctx.fillStyle = "#ff6b75";
      ctx.fillRect(part.x * size + 3, part.y * size + 3, size - 6, size - 6);
    });
    snake.forEach((part, i) => {
      ctx.fillStyle = i === 0 ? "#55e7ff" : "#8fffb5";
      ctx.fillRect(part.x * size + 2, part.y * size + 2, size - 4, size - 4);
    });
  };

  const placeFood = () => {
    do food = {x: Math.floor(Math.random() * cells), y: Math.floor(Math.random() * cells)};
    while (snake.some(p => p.x === food.x && p.y === food.y) || (score >= 50 && obstacles.some(p => p.x === food.x && p.y === food.y)));
  };

  const startRound = () => {
    clearInterval(snakeHandle);
    resetSnake();
    placeFood();
    $("#hintArea").innerHTML = "";
    $("#startSnake").disabled = true;
    draw();
    snakeHandle = setInterval(tick, score >= 75 ? 88 : score >= 50 ? 102 : 118);
  };

  const showGate = () => {
    clearInterval(snakeHandle);
    snakeHandle = null;
    $("#startSnake").disabled = true;
    const gate = gates[gateIndex];
    $("#snakeGate").innerHTML = `<div class="gate-card"><span class="eyebrow">KONTROLLPORT ${gateIndex + 1} / 3</span><p>${gate[0]}</p>${gate[1].map((answer, i) => `<button class="gate-choice" data-answer="${i}">${answer}</button>`).join("")}</div>`;
    document.querySelectorAll(".gate-choice").forEach(button => button.addEventListener("click", () => {
      if (Number(button.dataset.answer) !== gate[2]) {
        button.classList.add("wrong");
        state.attempts[currentRoom]++;
        save();
        return;
      }
      button.classList.add("correct");
      gateIndex++;
      setTimeout(() => {
        $("#snakeGate").innerHTML = "";
        startRound();
      }, 450);
    }));
  };

  const tick = () => {
    direction = queued;
    const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};
    const hitsObstacle = score >= 50 && obstacles.some(p => p.x === head.x && p.y === head.y);
    if (head.x < 0 || head.x >= cells || head.y < 0 || head.y >= cells || snake.some(p => p.x === head.x && p.y === head.y) || hitsObstacle) {
      clearInterval(snakeHandle);
      snakeHandle = null;
      state.attempts[currentRoom]++;
      save();
      $("#startSnake").disabled = false;
      $("#hintArea").innerHTML = `<div class="hint-box"><strong>Krasj!</strong> Du beholder ${score} poeng. Trykk fortsett når du er klar.</div>`;
      beep(120, .2);
      return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 5;
      $("#snakeScore").textContent = score;
      beep(540, .04);
      if (score >= 100) {
        clearInterval(snakeHandle);
        snakeHandle = null;
        completeRoom();
        return;
      }
      placeFood();
      if ([25, 50, 75].includes(score)) {
        draw();
        showGate();
        return;
      }
    } else snake.pop();
    draw();
  };

  const setDirection = dir => {
    const next = {up: {x:0,y:-1}, down:{x:0,y:1}, left:{x:-1,y:0}, right:{x:1,y:0}}[dir];
    if (next.x + direction.x === 0 && next.y + direction.y === 0) return;
    queued = next;
  };

  const keyHandler = event => {
    const map = {ArrowUp:"up", ArrowDown:"down", ArrowLeft:"left", ArrowRight:"right"};
    if (map[event.key]) { event.preventDefault(); setDirection(map[event.key]); }
  };
  document.addEventListener("keydown", keyHandler);
  canvas._cleanup = () => document.removeEventListener("keydown", keyHandler);
  document.querySelectorAll("[data-dir]").forEach(button => button.addEventListener("click", () => setDirection(button.dataset.dir)));
  $("#startSnake").addEventListener("click", startRound);
  resetSnake();
  placeFood();
  draw();
}

function stopSnake() {
  clearInterval(snakeHandle);
  snakeHandle = null;
  const canvas = $("#snakeCanvas");
  if (canvas?._cleanup) canvas._cleanup();
}

$("#startButton").addEventListener("click", () => {
  const name = sanitizeName($("#playerName").value);
  if (name.length < 3) return toast("Skriv minst tre tegn som spillernavn.");
  begin(name);
});

$("#resumeButton").addEventListener("click", () => begin(state.name, true));

$("#resetButton").addEventListener("click", () => {
  if (!confirm("Vil du slette alle koder og starte helt på nytt?")) return;
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
});

$("#soundButton").addEventListener("click", () => {
  soundOn = !soundOn;
  $("#soundButton").textContent = soundOn ? "LYD PÅ" : "LYD AV";
});

state = load();
if (state) {
  $("#resumeButton").classList.remove("hidden");
  $("#resumeButton").textContent = `FORTSETT SOM ${state.name.toUpperCase()}`;
}
