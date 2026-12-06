// The game picker on the home page: a chip per game; the chosen game's colour fills the panel and its words and
// screen change. Without JavaScript the page still shows Mafia, the default. Nothing here talks to a server.
(function () {
  var games = {
    spy: { name: "Spy", c: "#1F3FAE", on: "#FFFFFF", meta: "3 TO 20 PLAYERS · ONE PHONE",
      text: "The phone goes around the table. Everyone sees the same place except the spy. Ask questions, find the spy, and don't give the place away.",
      access: "Free, more places with Spy Pro", shot: "img/screen-spyCard.jpg" },
    bunker: { name: "Bunker", c: "#F2BE1D", on: "#1A1B1E", meta: "4 TO 16 PLAYERS · QR CARDS",
      text: "The world outside is gone and the bunker has room for half of you. Everyone gets ten cards: job, health, baggage and more. Open them round by round and argue your way in.",
      access: "First game free", shot: "img/screen-bunkerVote.jpg" },
    mafia: { name: "Mafia", c: "#6E1E2F", on: "#FFFFFF", meta: "5 TO 20 PLAYERS · QR CARDS",
      text: "Roles arrive by QR code, so nobody sees anyone else's. Play with a narrator, or let the host's phone run the night.",
      access: "One-time purchase", shot: "img/screen-mafiaNight.jpg" },
    detective: { name: "Detective", c: "#0F6B52", on: "#FFFFFF", meta: "4 TO 8 PLAYERS · QR CARDS",
      text: "A murder at dinner, and the killer is one of the guests. New evidence comes every round, and at the end everyone votes in secret.",
      access: "First case free", shot: "img/screen-detectiveEvidence.jpg" },
    missions: { name: "Missions", c: "#5B3CC4", on: "#FFFFFF", meta: "5 TO 10 PLAYERS · QR CARDS",
      text: "Agents run missions while double agents try to sabotage them. Vote on every team and work out who keeps failing.",
      access: "One-time purchase", shot: "img/screen-missionsVote.jpg" },
    codewords: { name: "Code Words", c: "#0A7EA4", on: "#FFFFFF", meta: "4 PLAYERS OR MORE · QR KEY",
      text: "Two teams and 25 words on the host's phone. Only the two captains see the key, and they give their team one-word clues.",
      access: "First grid free", kicker: "Clue", word: "Ocean · 2" },
    dice: { name: "Liar's Dice", c: "#6A2C5E", on: "#FFFFFF", meta: "2 TO 8 PLAYERS · QR DICE",
      text: "Everyone hides five dice. Take turns raising the bid on how many of one face are on the table, or call Liar! The host's phone deals every round and counts every die.",
      access: "One-time purchase", kicker: "Bid", word: "6 fives" },
    likely: { name: "Who's Most Likely", c: "#C2185B", on: "#FFFFFF", meta: "3 TO 20 PLAYERS · ONE PHONE",
      text: "The phone asks a question and counts to three, and everyone points at a friend. At the end of the round, the table's verdict.",
      access: "Free", kicker: "Friends", word: "Late reply" },
    explain: { name: "Explain", c: "#8CC63F", on: "#1A1B1E", ink: "#3F6B12", meta: "4 TO 20 PLAYERS · ONE PHONE",
      text: "Explain the word on the screen to your team without saying it, before the timer runs out.",
      access: "Free", shot: "img/screen-explainTurn.jpg" },
    hat: { name: "Hat", c: "#C8362B", on: "#FFFFFF", meta: "4 TO 20 PLAYERS · ONE PHONE",
      text: "Everyone writes words for the hat. Round one, explain them. Round two, gestures only. Round three, one word.",
      access: "Free", kicker: "Round 2", word: "Stolen bike" }
  };

  var panel = document.getElementById("panel");
  if (!panel) return;
  var chips = document.querySelectorAll(".chip[data-game]");
  var field = function (name) { return panel.querySelector('[data-f="' + name + '"]'); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var timer = null;

  // A game without a real screen yet shows one of its cards instead.
  function art(g) {
    var wrap = document.createElement("div");
    if (g.shot) {
      wrap.className = "ph";
      var img = document.createElement("img");
      img.src = g.shot; img.alt = g.name + " on the phone"; img.width = 600; img.height = 1304;
      wrap.appendChild(img);
    } else {
      wrap.className = "wordcard";
      var k = document.createElement("div"); k.className = "k"; k.style.color = g.ink || g.c; k.textContent = g.kicker;
      var w = document.createElement("div"); w.className = "w"; w.textContent = g.word;
      var bar = document.createElement("div"); bar.className = "bar"; bar.style.background = g.c;
      wrap.append(k, w, bar);
    }
    return wrap;
  }

  function fill(g) {
    field("meta").textContent = g.meta;
    field("name").textContent = g.name;
    field("text").textContent = g.text;
    field("access").textContent = g.access;
    field("shot").replaceChildren(art(g));
  }

  function choose(id) {
    var g = games[id];
    if (!g) return;
    chips.forEach(function (chip) { chip.setAttribute("aria-pressed", chip.dataset.game === id ? "true" : "false"); });
    // The colour changes at once and blends (CSS transition); the words and the screen fade out, swap, fade back in.
    panel.style.setProperty("--c", g.c);
    panel.style.setProperty("--on", g.on);
    panel.classList.toggle("dark-on", g.on !== "#FFFFFF");
    clearTimeout(timer);
    if (reduce) { fill(g); return; }
    panel.classList.add("out");
    timer = setTimeout(function () { fill(g); panel.classList.remove("out"); }, 200);
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () { choose(chip.dataset.game); });
  });

  // Load the other screens after the page, so a switch never waits for a picture.
  window.addEventListener("load", function () {
    Object.keys(games).forEach(function (id) { if (games[id].shot) { new Image().src = games[id].shot; } });
  });
})();
