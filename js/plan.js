(function () {
  "use strict";

  var AT_BOOKS = [
    { num: 1, nome: "Gênesis", caps: 50 },
    { num: 2, nome: "Êxodo", caps: 40 },
    { num: 3, nome: "Levítico", caps: 27 },
    { num: 4, nome: "Números", caps: 36 },
    { num: 5, nome: "Deuteronômio", caps: 34 },
    { num: 6, nome: "Josué", caps: 24 },
    { num: 7, nome: "Juízes", caps: 21 },
    { num: 8, nome: "Rute", caps: 4 },
    { num: 9, nome: "1 Samuel", caps: 31 },
    { num: 10, nome: "2 Samuel", caps: 24 },
    { num: 11, nome: "1 Reis", caps: 22 },
    { num: 12, nome: "2 Reis", caps: 25 },
    { num: 13, nome: "1 Crônicas", caps: 29 },
    { num: 14, nome: "2 Crônicas", caps: 36 },
    { num: 15, nome: "Esdras", caps: 10 },
    { num: 16, nome: "Neemias", caps: 13 },
    { num: 17, nome: "Ester", caps: 10 },
    { num: 18, nome: "Jó", caps: 42 },
    { num: 20, nome: "Provérbios", caps: 31 },
    { num: 21, nome: "Eclesiastes", caps: 12 },
    { num: 22, nome: "Cânticos", caps: 8 },
    { num: 23, nome: "Isaías", caps: 66 },
    { num: 24, nome: "Jeremias", caps: 52 },
    { num: 25, nome: "Lamentações", caps: 5 },
    { num: 26, nome: "Ezequiel", caps: 48 },
    { num: 27, nome: "Daniel", caps: 12 },
    { num: 28, nome: "Oséias", caps: 14 },
    { num: 29, nome: "Joel", caps: 3 },
    { num: 30, nome: "Amós", caps: 9 },
    { num: 31, nome: "Obadias", caps: 1 },
    { num: 32, nome: "Jonas", caps: 4 },
    { num: 33, nome: "Miquéias", caps: 7 },
    { num: 34, nome: "Naum", caps: 3 },
    { num: 35, nome: "Habacuque", caps: 3 },
    { num: 36, nome: "Sofonias", caps: 3 },
    { num: 37, nome: "Ageu", caps: 2 },
    { num: 38, nome: "Zacarias", caps: 14 },
    { num: 39, nome: "Malaquias", caps: 4 }
  ];

  var NT_BOOKS = [
    { num: 40, nome: "Mateus", caps: 28 },
    { num: 41, nome: "Marcos", caps: 16 },
    { num: 42, nome: "Lucas", caps: 24 },
    { num: 43, nome: "João", caps: 21 },
    { num: 44, nome: "Atos", caps: 28 },
    { num: 45, nome: "Romanos", caps: 16 },
    { num: 46, nome: "1 Coríntios", caps: 16 },
    { num: 47, nome: "2 Coríntios", caps: 13 },
    { num: 48, nome: "Gálatas", caps: 6 },
    { num: 49, nome: "Efésios", caps: 6 },
    { num: 50, nome: "Filipenses", caps: 4 },
    { num: 51, nome: "Colossenses", caps: 4 },
    { num: 52, nome: "1 Tessalonicenses", caps: 5 },
    { num: 53, nome: "2 Tessalonicenses", caps: 3 },
    { num: 54, nome: "1 Timóteo", caps: 6 },
    { num: 55, nome: "2 Timóteo", caps: 4 },
    { num: 56, nome: "Tito", caps: 3 },
    { num: 57, nome: "Filemom", caps: 1 },
    { num: 58, nome: "Hebreus", caps: 13 },
    { num: 59, nome: "Tiago", caps: 5 },
    { num: 60, nome: "1 Pedro", caps: 5 },
    { num: 61, nome: "2 Pedro", caps: 3 },
    { num: 62, nome: "1 João", caps: 5 },
    { num: 63, nome: "2 João", caps: 1 },
    { num: 64, nome: "3 João", caps: 1 },
    { num: 65, nome: "Judas", caps: 1 },
    { num: 66, nome: "Apocalipse", caps: 22 }
  ];

  var SALMOS = { num: 19, nome: "Salmos", caps: 150 };

  var TOTAL_DIAS = 365;

  function buildChapters(books) {
    var chapters = [];
    books.forEach(function (book) {
      for (var c = 1; c <= book.caps; c += 1) {
        chapters.push({
          livro: book.nome,
          num: book.num,
          capitulo: c,
          referencia: book.nome + " " + c
        });
      }
    });
    return chapters;
  }

  function distribute(items, days) {
    var buckets = [];
    for (var d = 0; d < days; d += 1) {
      var start = Math.floor((d * items.length) / days);
      var end = Math.floor(((d + 1) * items.length) / days);
      buckets.push(items.slice(start, end));
    }
    return buckets;
  }

  function interleave(a, b) {
    var out = [];
    var i = 0;
    var j = 0;
    while (i < a.length || j < b.length) {
      if (j >= b.length) {
        out.push(a[i]);
        i += 1;
      } else if (i >= a.length) {
        out.push(b[j]);
        j += 1;
      } else if ((i + 1) / a.length <= (j + 1) / b.length) {
        out.push(a[i]);
        i += 1;
      } else {
        out.push(b[j]);
        j += 1;
      }
    }
    return out;
  }

  var atChapters = buildChapters(AT_BOOKS);
  var ntChapters = buildChapters(NT_BOOKS).map(function (item) {
    item.grupo = "nt";
    return item;
  });
  var salmosChapters = buildChapters([SALMOS]).map(function (item) {
    item.grupo = "salmos";
    return item;
  });

  var devocionalChapters = interleave(ntChapters, salmosChapters);

  var atPlan = distribute(atChapters, TOTAL_DIAS);
  var devocionalPlan = distribute(devocionalChapters, TOTAL_DIAS);

  var plan = [];
  for (var d = 0; d < TOTAL_DIAS; d += 1) {
    var devocional = devocionalPlan[d];
    plan.push({
      dia: d + 1,
      at: atPlan[d],
      nt: devocional.filter(function (item) {
        return item.grupo === "nt";
      }),
      salmos: devocional.filter(function (item) {
        return item.grupo === "salmos";
      }),
      total: atPlan[d].length + devocional.length
    });
  }

  window.BibliaPlano = {
    totalDias: TOTAL_DIAS,
    getDia: function (numero) {
      var n = Number(numero);
      if (!n || n < 1 || n > TOTAL_DIAS) return null;
      return plan[n - 1];
    },
    getPlano: function () {
      return plan;
    }
  };
})();
