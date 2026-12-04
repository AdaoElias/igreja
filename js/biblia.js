(function () {
  "use strict";

  var STORAGE_KEY = "icg.biblia.progresso.v1";
  var CACHE_KEY = "icg.biblia.cache.v1";
  var TOTAL = window.BibliaPlano ? window.BibliaPlano.totalDias : 365;
  var API_BASE = "https://api.getbible.net/v2/livre/";

  var ICONS = {
    at:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/><path d="M8 7h8M8 11h6"/></svg>',
    nt:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M6 9h12"/><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>',
    salmos:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>'
  };

  var els = {
    diaAtual: document.getElementById("dia-atual"),
    progressoFill: document.getElementById("progresso-fill"),
    progressoBar: document.getElementById("barra-progresso"),
    progressoTexto: document.getElementById("progresso-texto"),
    resumo: document.getElementById("resumo-leituras"),
    leituras: document.getElementById("leituras"),
    btnConcluir: document.getElementById("btn-concluir"),
    btnProximo: document.getElementById("btn-proximo"),
    btnAnterior: document.getElementById("btn-anterior"),
    btnReiniciar: document.getElementById("btn-reiniciar"),
    formIr: document.getElementById("form-ir"),
    inputDia: document.getElementById("input-dia"),
    status: document.getElementById("biblia-status")
  };

  if (!els.leituras || !window.BibliaPlano) return;

  function loadState() {
    var fallback = { dia: 1, concluidos: [], iniciadoEm: null };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      var dia = Math.min(Math.max(parseInt(parsed.dia, 10) || 1, 1), TOTAL);
      var concluidos = Array.isArray(parsed.concluidos)
        ? parsed.concluidos
            .map(function (n) {
              return parseInt(n, 10);
            })
            .filter(function (n) {
              return n >= 1 && n <= TOTAL;
            })
        : [];
      return {
        dia: dia,
        concluidos: Array.from(new Set(concluidos)).sort(function (a, b) {
          return a - b;
        }),
        iniciadoEm: parsed.iniciadoEm || null
      };
    } catch (error) {
      return fallback;
    }
  }

  function saveState() {
    try {
      if (!state.iniciadoEm) state.iniciadoEm = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      return false;
    }
  }

  var state = loadState();

  function announce(message) {
    if (!els.status) return;
    els.status.hidden = false;
    els.status.textContent = message;
  }

  function cleanText(value) {
    return String(value || "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function readCache() {
    try {
      return JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
    } catch (error) {
      return {};
    }
  }

  function writeCache(key, verses) {
    try {
      var cache = readCache();
      cache[key] = verses;
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (error) {
      /* cache é opcional */
    }
  }

  function fetchChapter(item) {
    var cacheKey = "livre|" + item.num + "|" + item.capitulo;
    var cache = readCache();
    if (cache[cacheKey] && cache[cacheKey].length) {
      return Promise.resolve(cache[cacheKey]);
    }

    var url = API_BASE + item.num + "/" + item.capitulo + ".json";
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = controller
      ? setTimeout(function () {
          controller.abort();
        }, 12000)
      : null;

    return fetch(url, { signal: controller ? controller.signal : undefined })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (data) {
        var verses = (data.verses || []).map(function (verse) {
          return { verse: verse.verse, text: cleanText(verse.text) };
        });
        if (!verses.length && data.text) {
          verses = [{ verse: 1, text: cleanText(data.text) }];
        }
        if (!verses.length) throw new Error("Sem conteúdo");
        writeCache(cacheKey, verses);
        return verses;
      })
      .finally(function () {
        if (timer) clearTimeout(timer);
      });
  }

  function renderVerses(container, verses) {
    container.innerHTML = "";
    verses.forEach(function (verse) {
      var line = document.createElement("span");
      line.className = "verse";
      if (verse.verse) {
        var num = document.createElement("span");
        num.className = "verse-num";
        num.textContent = verse.verse;
        line.appendChild(num);
      }
      line.appendChild(document.createTextNode(verse.text));
      container.appendChild(line);
    });
  }

  function renderError(container, item) {
    container.innerHTML = "";
    var message = document.createElement("p");
    message.className = "chapter__status";
    message.appendChild(document.createTextNode("Não foi possível carregar o texto agora. "));
    var link = document.createElement("a");
    link.href =
      "https://www.biblegateway.com/passage/?search=" +
      encodeURIComponent(item.referencia) +
      "&version=ARC";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Ler em outra versão";
    message.appendChild(link);
    message.appendChild(document.createTextNode("."));
    container.appendChild(message);
  }

  function loadChapter(item, container) {
    if (container.dataset.loaded === "true") return;
    container.dataset.loaded = "true";

    var skeleton = document.createElement("div");
    skeleton.className = "skeleton";
    skeleton.setAttribute("aria-hidden", "true");
    skeleton.appendChild(document.createElement("span"));
    skeleton.appendChild(document.createElement("span"));
    skeleton.appendChild(document.createElement("span"));
    container.appendChild(skeleton);

    fetchChapter(item)
      .then(function (verses) {
        container.innerHTML = "";
        renderVerses(container, verses);
      })
      .catch(function () {
        container.innerHTML = "";
        renderError(container, item);
      });
  }

  function buildChapter(item, group, open) {
    var details = document.createElement("details");
    details.className = "chapter";
    if (open) details.open = true;

    var summary = document.createElement("summary");
    var badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = group.badge;
    summary.appendChild(badge);
    summary.appendChild(document.createTextNode(item.referencia));

    var body = document.createElement("div");
    body.className = "chapter__text";

    details.appendChild(summary);
    details.appendChild(body);

    loadChapter(item, body);
    return details;
  }

  function buildGroup(group) {
    var article = document.createElement("article");
    article.className = "reading-group";

    var head = document.createElement("div");
    head.className = "reading-group__head";

    var icon = document.createElement("span");
    icon.innerHTML = group.icon;

    var text = document.createElement("div");
    var title = document.createElement("h2");
    title.textContent = group.title;
    var subtitle = document.createElement("small");
    subtitle.textContent =
      group.items.length === 1 ? "1 capítulo" : group.items.length + " capítulos";
    text.appendChild(title);
    text.appendChild(subtitle);

    head.appendChild(icon);
    head.appendChild(text);

    var body = document.createElement("div");
    body.className = "reading-group__body";

    group.items.forEach(function (item, index) {
      body.appendChild(buildChapter(item, group, index === 0));
    });

    article.appendChild(head);
    article.appendChild(body);
    return article;
  }

  function renderSummary(day) {
    if (!els.resumo) return;
    var refs = [];
    day.at.forEach(function (item) {
      refs.push(item.referencia);
    });
    day.nt.forEach(function (item) {
      refs.push(item.referencia);
    });
    day.salmos.forEach(function (item) {
      refs.push(item.referencia);
    });
    els.resumo.textContent = "Leituras de hoje: " + refs.join(" · ");
  }

  function renderProgress() {
    var total = state.concluidos.length;
    var pct = Math.round((total / TOTAL) * 100);
    if (total > 0 && pct === 0) pct = 1;

    if (els.diaAtual) els.diaAtual.textContent = state.dia;
    if (els.progressoFill) els.progressoFill.style.width = pct + "%";
    if (els.progressoBar) els.progressoBar.setAttribute("aria-valuenow", String(total));
    if (els.progressoTexto) {
      els.progressoTexto.textContent =
        total + " de " + TOTAL + " dias concluídos · " + pct + "%";
    }

    var done = state.concluidos.indexOf(state.dia) !== -1;
    if (els.btnConcluir) {
      els.btnConcluir.disabled = done;
      els.btnConcluir.textContent = done
        ? "Leitura de hoje concluída"
        : "Li a leitura de hoje";
    }
    if (els.btnAnterior) els.btnAnterior.disabled = state.dia <= 1;
    if (els.btnProximo) els.btnProximo.disabled = state.dia >= TOTAL;
    if (els.inputDia) els.inputDia.value = state.dia;
  }

  function renderDay() {
    var day = window.BibliaPlano.getDia(state.dia);
    if (!day) return;

    els.leituras.innerHTML = "";

    var groups = [
      { key: "at", title: "Antigo Testamento", badge: "AT", icon: ICONS.at, items: day.at },
      { key: "nt", title: "Novo Testamento", badge: "NT", icon: ICONS.nt, items: day.nt },
      { key: "salmos", title: "Salmos", badge: "Salmo", icon: ICONS.salmos, items: day.salmos }
    ];

    groups.forEach(function (group) {
      if (group.items && group.items.length) {
        els.leituras.appendChild(buildGroup(group));
      }
    });

    renderSummary(day);
    renderProgress();
  }

  function goToDay(number, message) {
    var target = Math.min(Math.max(parseInt(number, 10) || 1, 1), TOTAL);
    state.dia = target;
    saveState();
    renderDay();
    if (message) announce(message);
    if (els.leituras) {
      try {
        els.leituras.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (error) {
        els.leituras.scrollIntoView();
      }
    }
  }

  if (els.btnConcluir) {
    els.btnConcluir.addEventListener("click", function () {
      if (state.concluidos.indexOf(state.dia) === -1) {
        state.concluidos.push(state.dia);
        state.concluidos.sort(function (a, b) {
          return a - b;
        });
        var saved = saveState();
        renderProgress();
        if (saved) {
          announce(
            "Dia " +
              state.dia +
              " concluído. " +
              state.concluidos.length +
              " de " +
              TOTAL +
              " dias lidos até agora."
          );
        } else {
          announce(
            "Não foi possível salvar o progresso neste navegador. Verifique se o armazenamento local está habilitado."
          );
        }
        if (state.concluidos.length === TOTAL) {
          announce("Parabéns! Você concluiu a leitura da Bíblia em 365 dias.");
        }
      }
    });
  }

  if (els.btnProximo) {
    els.btnProximo.addEventListener("click", function () {
      if (state.dia < TOTAL) {
        goToDay(state.dia + 1, "Agora você está no dia " + (state.dia + 1) + " de " + TOTAL + ".");
      } else {
        announce("Você já está no último dia do plano.");
      }
    });
  }

  if (els.btnAnterior) {
    els.btnAnterior.addEventListener("click", function () {
      if (state.dia > 1) {
        goToDay(state.dia - 1, "Agora você está no dia " + (state.dia - 1) + " de " + TOTAL + ".");
      }
    });
  }

  if (els.formIr) {
    els.formIr.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = parseInt(els.inputDia.value, 10);
      if (!value || value < 1 || value > TOTAL) {
        announce("Informe um dia entre 1 e " + TOTAL + ".");
        return;
      }
      goToDay(value, "Você foi para o dia " + value + " de " + TOTAL + ".");
    });
  }

  if (els.btnReiniciar) {
    els.btnReiniciar.addEventListener("click", function () {
      var confirmar = window.confirm(
        "Tem certeza que deseja apagar todo o progresso de leitura salvo neste navegador?"
      );
      if (!confirmar) return;
      state = { dia: 1, concluidos: [], iniciadoEm: null };
      saveState();
      renderDay();
      announce("Progresso reiniciado. Você está no dia 1 de " + TOTAL + ".");
    });
  }

  state.iniciadoEm = state.iniciadoEm || new Date().toISOString();
  saveState();
  renderDay();
})();
