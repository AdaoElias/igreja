# Memória do Projeto — Site da Igreja Comunidade da Graça

> **Sessão:** 04/12/2026
> **Responsável técnico:** Adao Elias (GitHub: `AdaoElias`)
> **Repositório:** https://github.com/AdaoElias/igreja
> **Site publicado:** https://adaoelias.github.io/igreja/
> **Objetivo deste documento:** registrar, de forma completa e reproduzível, tudo o que foi solicitado, decidido, implementado e corrigido nesta sessão, para que qualquer outra pessoa consiga entender o estado do projeto e continuá-lo.

---

## 1. Resumo executivo

Site institucional de igreja, **100% estático** (HTML + CSS + JavaScript puro, sem build e sem frameworks), dividido em páginas HTML separadas para funcionar em qualquer hospedagem estática (GitHub Pages, Netlify, etc.).

Nesta sessão foram concluídas:

- **Etapa 3:** páginas de **Ministérios** e **Discipulado** (com validação).
- **Etapa 4:** páginas de **Contribua (Pix)**, **Cultos** e **Contatos**.
- **Refinamento final:** SEO estruturado (JSON-LD), `robots.txt`, `sitemap.xml`, imagem de compartilhamento em PNG, auditorias automáticas de links/IDS/acessibilidade/SEO.
- **Publicação:** repositório Git criado, commit enviado e **GitHub Pages ativado** (site respondendo HTTP 200).

O site está no ar. Faltam apenas **dados reais** (telefone/WhatsApp, redes sociais, chave Pix, CNPJ/banco, link do grupo e fotos), listados na seção 7.

---

## 2. Contexto anterior à sessão (histórico resumido)

O projeto já existia quando esta sessão começou. O resumo recebido no início registrava:

- **Stack:** HTML5 semântico, CSS3 com variáveis, JavaScript vanilla; fontes Google Fonts **Inter** + **Merriweather**; meta tags de SEO/Open Graph.
- **Paleta:** azul-marinho `#0b2545`, dourado `#d4af37`, branco; criada a variável `--dourado-texto: #7a5c00` para garantir contraste AA em textos pequenos sobre fundo claro.
- **API bíblica:** `bible-api.com` com `translation=almeida` retornava **404** (código inexistente). Foi substituída pela **getbible.net v2** com a tradução `livre` (Bíblia Livre, português moderno, licença CC BY 3.0 BR, CORS liberado).
- **Plano de leitura:** 365 dias, 1189 capítulos (AT 779, NT 260, Salmos 150), 3–5 capítulos por dia, sem dias incompletos; Antigo Testamento em fluxo próprio e NT + Salmos intercalados no “devocional”.
- **Persistência:** `localStorage` com as chaves `icg.biblia.progresso.v1` e `icg.biblia.cache.v1`; progresso exibe no mínimo 1% quando há capítulos lidos.
- **Etapas 1 e 2 já prontas:** Home, Bíblia Online, História e Obras Sociais.
- **Etapa 3 em andamento:** Ministérios concluída e Discipulado escrita (ainda não validada).

Essas decisões foram mantidas e são detalhadas na seção 5.

---

## 3. Estrutura de arquivos (estado atual)

```
Igreja/
├── index.html                 # Home (versículo do dia, cultos, caminhos, CTA)
├── memoria.md                 # Este documento
├── robots.txt                 # Libera indexação + aponta o sitemap
├── sitemap.xml                # 9 URLs (home + 8 páginas)
├── qrcode.png                 # QR Code Pix fornecido pelo usuário
├── .gitignore                 # Ignora lixo de SO/editor
├── .nojekyll                  # Evita processamento Jekyll no GitHub Pages
├── css/
│   └── styles.css             # Design system + todos os componentes (~302 blocos)
├── js/
│   ├── main.js                # Menu hambúrguer, ano do rodapé, reveal, versículo do dia
│   ├── plan.js                # Gera o plano de leitura de 365 dias
│   └── biblia.js              # Fetch/getbible, cache, localStorage, progresso, ações
├── img/
│   ├── logo.svg               # Logo provisório
│   ├── hero.svg               # Ilustração provisória do hero
│   ├── placeholder.svg        # Imagem provisória genérica
│   ├── og-image.svg           # Fonte da imagem de compartilhamento (1200×630)
│   └── og-image.png           # Versão PNG gerada para redes sociais
└── pages/
    ├── biblia.html            # Leitura da Bíblia em 365 dias
    ├── historia.html          # História da igreja
    ├── obras-sociais.html     # Projetos sociais
    ├── ministerios.html       # Ministérios + formulário de interesse
    ├── discipulado.html       # Discipulado + etapas + FAQ
    ├── contribua.html         # Pix (QR + copiar chave) e outras formas
    ├── cultos.html            # Horários + mapa
    └── contatos.html          # Formulário + canais + redes sociais
```

Total de 23 arquivos versionados no commit inicial.

---

## 4. Linha do tempo das interações

### Interação 1 — “What did we do so far?”
- **Solicitação:** resumo do estado atual do trabalho.
- **Resposta/ação:** apresentado o resumo (objetivo, stack, API bíblica, plano de 365 dias, persistência, etapas concluídas e pendências). Também foi atualizada a lista de tarefas: CSS de formulários, Ministérios e Discipulado marcados como concluídos.
- **Validação executada:** script Node percorrendo todos os HTMLs → **9 páginas, 0 problemas**; CSS com **271/271** chaves balanceadas.
- **Resultado:** Etapa 3 reportada como pronta; aberta a pergunta para seguir à Etapa 4.

### Interação 2 — “coloquei o arquivo png para o qrcode na pasta do projeto.”
- **Solicitação:** informar que o QR Code estava disponível.
- **Resposta/ação:** localizado `qrcode.png` (52.715 bytes) na raiz do projeto; confirmado que seria usado na página Contribua.
- **Resultado:** aguardado “ok” para iniciar a Etapa 4.

### Interação 3 — “sim”
- **Solicitação:** prosseguir com a Etapa 4.
- **Ação:** ampliado o CSS e criadas três páginas completas (ver seção 5.6). Validação: **9 HTMLs, 0 problemas; CSS 302/302**.
- **Resultado:** Etapa 4 concluída; typos antigos corrigidos (seção 9).

### Interação 4 — agenda de cultos (quinta, domingo, quarta; “demais pelo Zap”)
- **Solicitação:** atualizar os horários reais: quinta 19h30–21h30; domingo 19h30–21h30; quarta 15h30–“77h30” a cada 15 dias; demais encontros pelo grupo do WhatsApp.
- **Ação:** atualizados o texto do hero da Home e os cards de cultos; reescrita a lista de horários da página Cultos; adicionado aviso do Grupo do WhatsApp (link placeholder).
- **Decisão:** “77h30” é impossível e foi interpretado como **17h30** (sinalizado ao usuário).
- **Resultado:** validação 0 problemas.

### Interação 5 — “Santa ceia 1º domingo do mês”
- **Solicitação:** acrescentar a informação da Santa Ceia.
- **Ação:** adicionada ao card de Domingo (Home) e à linha de Domingo em Cultos.
- **Resultado:** validação 0 problemas.

### Interação 6 — endereço real
- **Solicitação:** endereço “Rua Dr. Jurumenha, 5196 - Santa Catarina - SG - CEP:24.415-230”.
- **Ação:** endereço atualizado nos rodapés das 9 páginas, nos blocos de Contatos/Cultos, no botão “Abrir no Google Maps” e no `iframe` do mapa. A nota “substitua o endereço” foi trocada pelo endereço real.
- **Decisão:** “SG” interpretado como **São Gonçalo (RJ)**.
- **Resultado:** validação 0 problemas.

### Interação 7 — “prossiga com as etapas”
- **Solicitação:** avançar para o refinamento final e preparação da publicação.
- **Ação:**
  - Auditoria de SEO básico em todas as páginas: **todas OK** (lang, viewport, description, canonical, og:title, og:image, skip-link, `h1` único, title).
  - Screenshots mobile gerados (390px) para Contribua, Cultos e Contatos.
  - Adicionado **JSON-LD `Church`** (endereço, telefone, horários, redes) em `index.html` e `contatos.html`; JSON validado por `JSON.parse`.
  - Criados `robots.txt` e `sitemap.xml` (9 URLs, todas conferidas contra os arquivos reais).
  - Gerado `img/og-image.png` (1200×630) a partir do SVG usando Chrome headless; as 9 páginas passaram a apontar `og:image` para o PNG.
- **Resultado:** refinamento concluído; aberta a opção de preparar Git/Netlify.

### Interação 8 — “da para publicar no github?”
- **Solicitação:** saber se é possível publicar no GitHub.
- **Resposta:** sim, via **GitHub Pages** (grátis para repositório público). Explicados os passos e os dois ajustes necessários (canonical/sitemap para o endereço do GitHub; domínio próprio opcional via `CNAME`).

### Interação 9 — link do repositório `https://github.com/AdaoElias/igreja`
- **Ação:**
  - Verificado Git 2.55.0; pasta ainda não era repositório; repositório remoto vazio (sem refs).
  - URLs trocadas de `https://www.suaigreja.com.br` para `https://adaoelias.github.io/igreja` em **11 arquivos** (9 HTML + sitemap + robots).
  - Criados `.gitignore` e `.nojekyll`.
  - `git init -b main` → `git add .` → commit **`04dee05`** (“Publica site institucional da Igreja Comunidade da Graca”) com **23 arquivos** e **5.109 inserções**.
  - Adicionado `origin` e executado `git push -u origin main` com sucesso.
  - `gh` (GitHub CLI) **não está instalado**, então a ativação do Pages ficou para o usuário no painel.

### Interação 10 — “faça o commint e push”
- **Ação:** `git status` mostrou árvore limpa e `main` sincronizada com `origin/main`; nada novo para commitar. Informado que o commit `04dee05` **já havia sido enviado**.

### Interação 11 — “feito”
- **Ação:** verificado o site publicado via requisição HTTP → **STATUS 200**, título “Igreja Comunidade da Graça | Fé, esperança e comunhão” (caracteres exibidos quebrados apenas por codificação do console, não do site).

### Interação 12 — “obrigado”
- **Resposta:** confirmação do site no ar e lembrete de que, ao fornecer os dados reais, é possível atualizar e refazer o push.

### Interação 13 — criação deste `memoria.md`
- **Solicitação:** documentar toda a sessão (solicitações, respostas, soluções e erros em área separada ao final).

---

## 5. Soluções técnicas implementadas

### 5.1 Design system e CSS
- Variáveis CSS em `:root`: cores (`--azul-900`, `--dourado`, `--dourado-texto`, `--cinza-*`), tipografia, raios, sombras e espaçamentos.
- Componentes reutilizáveis: `.container`, `.btn` (variantes `--gold`, `--navy`, `--ghost`), `.card`, `.grid--2/3`, `.section`, `.section--muted`, `.eyebrow`, `.lead`, `.notice`.
- Componentes específicos adicionados nesta sessão:
  - Formulários: `.form-shell`, `.form-grid`, `.field`, `.field--full`, `.optional`, `.form-actions`, `.form-note`, `.form-feedback`.
  - Informação: `.info-list`, `.info-list__icon`, `.check-list`.
  - Passos/FAQ: `.step-grid`, `.step`, `.faq-*`.
  - **Pix:** `.pix-shell`, `.pix-qr`, `.pix-key`, `.pix-key__row`, `.copy-feedback`.
  - **Agenda:** `.schedule-list`, `.schedule-row` (`__day`, `__time`, `__name`).
  - **Mapa:** `.map-card`, `.map-card__body` (iframe responsivo, 360px).
  - **Redes:** `.social-links`, `.social-link`.
  - **Contato:** `.contact-grid`.
- Responsividade: breakpoints em 900px e 640px (grids viram coluna única; botões e campo Pix ocupam largura total).

### 5.2 Navegação e comportamentos globais (`js/main.js`)
- Menu hambúrguer acessível: botão `.nav-toggle` com `aria-expanded`/`aria-controls`, alternando a classe de abertura.
- Ano automático do rodapé via `[data-year]`.
- Animação de entrada com `IntersectionObserver` em elementos `[data-reveal]`.
- Versículo do dia na Home, buscado na getbible.

### 5.3 Bíblia Online (`js/plan.js` + `js/biblia.js`)
- **API:** `https://api.getbible.net/v2/livre/{livro}/{capitulo}.json` (livros numerados de 1 a 66; ex.: Salmos = 19, Mateus = 40, João = 43, Filipenses = 50, Apocalipse = 66).
- **Plano:** 365 dias, 1189 capítulos, grupos de 3–5 capítulos, sem dias incompletos.
- **Cache:** `localStorage["icg.biblia.cache.v1"]` guarda capítulos já baixados.
- **Progresso:** `localStorage["icg.biblia.progresso.v1"]` = `{ dia, concluidos, iniciadoEm }`.
- **Ações:** concluir dia, próximo, anterior, ir para dia específico, reiniciar.
- **Acessibilidade:** blocos `<details>` por capítulo (primeiro de cada grupo aberto), status em `aria-live`, atribuição à Bíblia Livre (CC BY 3.0 BR).
- **Teste de persistência (feito em etapa anterior):** dia 1 → marcar lido → próximo → recarregar mantém `dia: 2` e `concluidos: [1]`.

### 5.4 Formulários que abrem o WhatsApp
- **Ministérios:** monta uma mensagem com nome/telefone/ministerio/interesse e abre `https://wa.me/<numero>?text=...`.
- **Contatos:** valida campos nativos (`required`, `type=email`) e monta mensagem com nome, e-mail, assunto e texto; abre o WhatsApp e limpa o formulário; feedback via `aria-live`.
- Número atual é **placeholder** `5511999999999`.

### 5.5 Pix copiável (`pages/contribua.html`)
- QR Code exibido a partir de `../qrcode.png`.
- Campo somente leitura com a chave (`[SUA-CHAVE-PIX-AQUI]` — placeholder).
- Botão “Copiar chave”:
  - usa `navigator.clipboard.writeText` quando disponível;
  - **fallback** com `textarea` + `document.execCommand('copy')` para navegadores antigos ou contextos sem HTTPS;
  - feedback visual temporário com `aria-live`.

### 5.6 Páginas criadas nesta sessão
- **`pages/contribua.html`:** hero, bloco Pix (QR + copiar), transparência (como a oferta é usada), dados de favorecido (placeholders), outras formas (presencial, TED, doações sociais).
- **`pages/cultos.html`:** horários reais (quinta, domingo, quarta quinzenal + Santa Ceia), aviso do grupo do WhatsApp, endereço real, botão do Google Maps e mapa incorporado.
- **`pages/contatos.html`:** formulário → WhatsApp, cartões de endereço/telefone/e-mail, links de WhatsApp/Instagram/YouTube e aviso de pedidos de oração.

### 5.7 SEO e compartilhamento
- **JSON-LD `Church`** em `index.html` e `contatos.html`: nome, descrição, URL, logo, imagem, telefone, e-mail, endereço postal (São Gonçalo/RJ, 24415-230), `openingHoursSpecification` (quinta/domingo 19:30–21:30; quarta 15:30–17:30) e `sameAs` (Instagram/YouTube).
- **`robots.txt`:** permite tudo e aponta o sitemap.
- **`sitemap.xml`:** 9 URLs com `changefreq`/`priority`; todas verificadas contra arquivos existentes.
- **`og-image.png`:** gerada a 1200×630 via Chrome headless a partir de `og-image.svg` e referenciada em todas as páginas (redes sociais não renderizam SVG de forma confiável).

### 5.8 Validação automatizada
Script Node usado repetidamente para checar:
- links/`src` internos existentes (ignorando `http`, `mailto`, `tel`, `#`, `data:`);
- IDs duplicados;
- imagens sem `alt`;
- `iframe` sem `title`;
- balanceamento de chaves do CSS.

Script adicional de SEO verifica `lang`, `viewport`, `description`, `canonical`, `og:title`, `og:image`, `skip-link`, `h1` único e `title`.

Exemplo do verificador principal (pode ser recriado em `check.js`):

```js
const fs = require('fs'), path = require('path');
const root = process.cwd();
function walk(d) {
  let a = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== '.git') a = a.concat(walk(p)); }
    else if (e.name.endsWith('.html')) a.push(p);
  }
  return a;
}
let problems = 0;
for (const file of walk(root)) {
  const html = fs.readFileSync(file, 'utf8');
  const base = path.dirname(file);
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|mailto:|tel:|#|data:)/.test(ref)) continue;
    const clean = ref.split('#')[0].split('?')[0];
    if (!clean) continue;
    if (!fs.existsSync(path.resolve(base, clean))) { console.log('BROKEN', file, ref); problems++; }
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  const dup = [...new Set(ids.filter((v, i) => ids.indexOf(v) !== i))];
  if (dup.length) { console.log('DUPID', file, dup); problems++; }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(m[0])) problems++;
  for (const m of html.matchAll(/<iframe\b[^>]*>/g)) if (!/\stitle=/.test(m[0])) problems++;
}
const css = fs.readFileSync(path.join(root, 'css', 'styles.css'), 'utf8');
const open = (css.match(/\{/g) || []).length, close = (css.match(/\}/g) || []).length;
console.log('Problemas:', problems, '| CSS braces:', open + '/' + close);
```

### 5.9 Publicação no GitHub Pages
- Repositório: `https://github.com/AdaoElias/igreja` (branch `main`).
- Commit inicial: **`04dee05`**.
- `.nojekyll` incluído para evitar processamento Jekyll.
- URLs absolutas (canonical, OG, sitemap, JSON-LD) apontando para `https://adaoelias.github.io/igreja/`.
- Pages configurado pelo usuário: **Settings → Pages → Deploy from a branch → main / (root)**.
- Verificação final: **HTTP 200** e título correto.

### 5.10 Comandos para atualizar no futuro

```powershell
git add .
git commit -m "Descrição da alteração"
git push
```

O GitHub Pages republica automaticamente a cada push na branch `main`.

---

## 6. Estado atual

| Item | Status |
|------|--------|
| Home | Concluída |
| Bíblia Online (365 dias) | Concluída e testada |
| História | Concluída |
| Obras Sociais | Concluída |
| Ministérios | Concluída |
| Discipulado | Concluída |
| Contribua (Pix) | Concluída (dados placeholder) |
| Cultos | Concluída (horários + endereço reais) |
| Contatos | Concluída (dados placeholder) |
| SEO / sitemap / robots / OG | Concluídos |
| Publicação | No ar em https://adaoelias.github.io/igreja/ |
| Auditorias | 0 problemas; CSS 302/302; JS válido |

---

## 7. Pendências (dados reais que o usuário deve fornecer)

1. **Domínio próprio (opcional):** se sair do `github.io`, atualizar canonical/OG/sitemap/robots/JSON-LD e criar arquivo `CNAME`.
2. **WhatsApp/telefone:** hoje `5511999999999`, `(11) 99999-9999`, `(00) 0000-0000`.
3. **E-mail:** `contato@suaigreja.com.br` (confirmar se o domínio existe).
4. **Instagram:** `https://www.instagram.com/suaigreja`.
5. **YouTube:** `https://www.youtube.com/@suaigreja`.
6. **Pix:** chave real (`[SUA-CHAVE-PIX-AQUI]`), favorecido, CNPJ `[00.000.000/0000-00]`.
7. **Dados bancários:** banco, agência, conta, favorecido.
8. **Grupo do WhatsApp:** link `https://chat.whatsapp.com/SEU-CONVITE`.
9. **Fotos reais:** hero, logo, imagens de ações sociais (hoje SVGs provisórios/`placeholder.svg`).

---

## 8. Referências

- Repositório: https://github.com/AdaoElias/igreja
- Site: https://adaoelias.github.io/igreja/
- API bíblica (getbible v2, tradução Livre): https://api.getbible.net/v2/livre/
- Bíblia Livre (CC BY 3.0 BR): https://sites.google.com/site/biblialivre
- Documentação GitHub Pages: https://docs.github.com/pages

---

## 9. Erros, incidentes e correções

> Seção separada conforme solicitado. Inclui tanto erros reais quanto falsos positivos/limitações encontrados durante a sessão.

### 9.1 API bíblica com tradução inválida (404)
- **Sintoma:** chamadas a `https://bible-api.com/...?translation=almeida` retornavam **404**.
- **Causa:** o código de tradução `almeida` não existe na API.
- **Correção:** migração para `getbible.net` v2 com a tradução **`livre`**, que tem CORS liberado e licença aberta.

### 9.2 Marcador “Nun :” no versículo do dia
- **Sintoma:** Salmos 119:105 vinha com o prefixo “Nun :” (letra do acróstico hebraico).
- **Correção:** versículo do dia trocado para **Salmos 121:2**.

### 9.3 Screenshots em lote parcialmente gerados
- **Sintoma:** em um dos lotes de screenshot, apenas `ministerios-desktop.png` foi efetivamente criado.
- **Causa provável:** execução sequencial no Chrome headless reutilizando o mesmo perfil/instância.
- **Correção:** screenshots foram refeitos individualmente em lotes posteriores; a conferência final passou a depender também dos scripts automáticos (links, IDs, `alt`, CSS).

### 9.4 Typos de conteúdo e ícone
- `pages/discipulado.html`: “Cada **persona**” → “Cada **pessoa**”.
- `pages/discipulado.html`: path SVG malformado `M12 3v18M5 10l7-7 7 7` (seta duplicada/ambígua) → corrigido para `M12 3v18` + `m6 9 6-6 6 6` (seta para cima) + linha de base.
- `pages/obras-sociais.html`: figcaption “[Foto de uma ação: **distribua** substitua pela imagem real]” → “[Foto de uma ação: substitua pela imagem real]”.

### 9.5 Horário impossível “77h30”
- **Sintoma:** usuário informou “quarta-feira 15h30 às **77h30**”.
- **Decisão:** interpretado como **17h30** (duração de 2 horas, coerente com os demais cultos). **A confirmar pelo usuário.**

### 9.6 “SG” no endereço
- **Sintoma:** endereço com “Santa Catarina - SG”.
- **Decisão:** interpretado como **São Gonçalo – RJ**. **A confirmar pelo usuário.**

### 9.7 `og:image` em SVG
- **Problema:** muitas redes sociais (WhatsApp, Facebook, X) não renderizam SVG em `og:image`.
- **Correção:** `img/og-image.png` 1200×630 gerado via Chrome headless; todas as 9 páginas atualizadas para o PNG.

### 9.8 URLs apontando para domínio fictício
- **Problema:** canonical/OG/sitemap/robots/JSON-LD usavam `https://www.suaigreja.com.br`.
- **Correção:** trocados para `https://adaoelias.github.io/igreja` em **11 arquivos**.

### 9.9 `rg` (ripgrep) indisponível
- **Sintoma:** `rg: O termo 'rg' não é reconhecido...` no PowerShell.
- **Correção:** buscas feitas com a ferramenta **Grep** do ambiente e com scripts Node (`fs` + regex), sem depender de ferramentas externas.

### 9.10 `gh` (GitHub CLI) indisponível
- **Sintoma:** `gh: ... CommandNotFoundException`.
- **Impacto:** não foi possível ativar o GitHub Pages via API.
- **Correção:** usuário ativou manualmente em **Settings → Pages**. Com `gh` instalado e autenticado, o equivalente seria `gh api repos/AdaoElias/igreja/pages -X POST -f source[branch]=main -f source[path]=/`.

### 9.11 Push com saída em “erro” no PowerShell
- **Sintoma:** `git push` gerou `NativeCommandError/RemoteException` no PowerShell.
- **Causa:** o Git escreve mensagens normais no *stderr*; o PowerShell 5.1 as trata como erro.
- **Resultado real:** push **bem-sucedido** (`[new branch] main -> main`), confirmado por `git ls-remote` e `git status` sincronizado.

### 9.12 Avisos LF → CRLF
- **Sintoma:** warnings do Git sobre conversão de fim de linha ao adicionar arquivos.
- **Causa:** padrão `core.autocrlf=true` no Windows.
- **Impacto:** nenhum; não é erro e não afeta o site.

### 9.13 Caracteres quebrados ao verificar o site
- **Sintoma:** título exibido como “Igreja Comunidade da Gra�a | F�, esperan�a...” no console.
- **Causa:** codificação do **console do PowerShell**, não do site.
- **Resultado:** HTML está em UTF-8 e com `<meta charset="UTF-8">`; o site renderiza corretamente no navegador.

### 9.14 Limitação do assistente com imagens
- **Sintoma:** ao tentar abrir os PNGs de screenshot, o modelo retornou que não suporta entrada de imagem.
- **Impacto:** os screenshots não puderam ser inspecionados visualmente.
- **Mitigação:** validação feita por scripts automáticos de estrutura, acessibilidade básica e SEO; recomenda-se conferência visual manual no navegador.

### 9.15 Nada a commitar na Interação 10
- **Sintoma:** usuário pediu commit/push, mas `git status` estava limpo.
- **Causa:** o commit `04dee05` e o push já haviam sido feitos na Interação 9.
- **Resultado:** nenhuma ação necessária; estado confirmado como sincronizado.
