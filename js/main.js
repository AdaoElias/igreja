(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-principal");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("main-nav--open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeNav();
      } else {
        nav.classList.add("main-nav--open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Fechar menu");
      }
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = new Date().getFullYear();
  });

  var revealNodes = document.querySelectorAll("[data-reveal]");
  if (revealNodes.length) {
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealNodes.forEach(function (node) {
        observer.observe(node);
      });
    } else {
      revealNodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
    }
  }

  var VERSES = [
    { ref: "Salmos 23:1", num: 19, chapter: 23, verse: 1, text: "O Senhor é o meu pastor; nada me faltará." },
    { ref: "Filipenses 4:13", num: 50, chapter: 4, verse: 13, text: "Posso todas as coisas naquele que me fortalece." },
    {
      ref: "Jeremias 29:11",
      num: 24,
      chapter: 29,
      verse: 11,
      text: "Porque eu bem sei os pensamentos que penso de vós, diz o Senhor, pensamentos de paz e não de mal, para vos dar o fim que esperais."
    },
    {
      ref: "Isaías 41:10",
      num: 23,
      chapter: 41,
      verse: 10,
      text: "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel."
    },
    { ref: "Salmos 46:1", num: 19, chapter: 46, verse: 1, text: "Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia." },
    { ref: "Mateus 11:28", num: 40, chapter: 11, verse: 28, text: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei." },
    {
      ref: "Provérbios 3:5",
      num: 20,
      chapter: 3,
      verse: 5,
      text: "Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento."
    },
    {
      ref: "Josué 1:9",
      num: 6,
      chapter: 1,
      verse: 9,
      text: "Não to mandei eu? Esforça-te, e tem bom ânimo; não temas, nem te espantes, porque o Senhor teu Deus é contigo, por onde quer que andares."
    },
    { ref: "Salmos 121:2", num: 19, chapter: 121, verse: 2, text: "O meu socorro vem do Senhor, que fez o céu e a terra." },
    {
      ref: "Romanos 8:28",
      num: 45,
      chapter: 8,
      verse: 28,
      text: "E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus, daqueles que são chamados por seu decreto."
    },
    { ref: "João 14:6", num: 43, chapter: 14, verse: 6, text: "Eu sou o caminho, e a verdade, e a vida; ninguém vem ao Pai senão por mim." },
    { ref: "Salmos 91:1", num: 19, chapter: 91, verse: 1, text: "Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará." }
  ];

  var BIBLE_API = "https://api.getbible.net/v2/livre/";

  function dayOfYear(date) {
    var start = new Date(date.getFullYear(), 0, 0);
    return Math.floor((date - start) / 86400000);
  }

  function cleanText(value) {
    return String(value || "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function initDailyVerse() {
    var textNode = document.getElementById("versiculo-texto");
    var refNode = document.getElementById("versiculo-referencia");
    if (!textNode || !refNode) return;

    var today = new Date();
    var verse = VERSES[dayOfYear(today) % VERSES.length];

    textNode.textContent = verse.text;
    refNode.textContent = verse.ref;

    if (typeof fetch !== "function") return;

    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = controller
      ? setTimeout(function () {
          controller.abort();
        }, 10000)
      : null;

    fetch(BIBLE_API + verse.num + "/" + verse.chapter + ".json", {
      signal: controller ? controller.signal : undefined
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Falha na resposta");
        return response.json();
      })
      .then(function (data) {
        var match = (data.verses || []).filter(function (item) {
          return Number(item.verse) === verse.verse;
        })[0];
        var text = cleanText(match ? match.text : "");
        if (text) textNode.textContent = text;
      })
      .catch(function () {
        /* mantém o texto local como fallback */
      })
      .finally(function () {
        if (timer) clearTimeout(timer);
      });
  }

  initDailyVerse();
})();
