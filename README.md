# 🌞 Festival Gastronômico Piauiense — Hotsite

> 🌐 **Acesse o projeto online:** <https://grimoverlord2809.github.io/festival-do-piaui/>

> **Participantes:** Ana Lee, Stenio, Mateus Silva e Valdeney Sousa

### Desenvolvedores

- **Ana Lee**
- **Stenio**
- **Mateus Silva**
- **Valdeney Sousa**

Hotsite institucional do **Festival Gastronômico Piauiense**, um trabalho da disciplina de *Desenvolvimento Front-end* (IFPI). O site divulga os pratos típicos, a receita da semana, a Rota dos Sabores, a programação cultural e recebe inscrições de participantes.

Desenvolvido com **HTML5 semântico + CSS3 + JavaScript (vanilla)** e um servidor **Node.js sem dependências externas**, que serve os arquivos estáticos e persiste as inscrições em JSON.

---

## Índice

1. [Requisitos](#1-requisitos)
2. [Como executar](#2-como-executar)
3. [Estrutura do projeto](#3-estrutura-do-projeto)
4. [Arquitetura e fluxo](#4-arquitetura-e-fluxo)
5. [Documentação do HTML](#5-documentação-do-html)
6. [Documentação do CSS](#6-documentação-do-css)
7. [Documentação do JavaScript](#7-documentação-do-javascript)
8. [Documentação do servidor e API](#8-documentação-do-servidor-e-api)
9. [Persistência de dados](#9-persistência-de-dados)
10. [Acessibilidade e SEO](#10-acessibilidade-e-seo)
11. [Testes executados](#11-testes-executados)
12. [Problemas conhecidos e pontos de atenção](#12-problemas-conhecidos-e-pontos-de-atenção)
13. [Conformidade com o enunciado da atividade](#13-conformidade-com-o-enunciado-da-atividade)
14. [Requisitos do trabalho atendidos](#14-requisitos-do-trabalho-atendidos)
15. [Navegadores suportados](#15-navegadores-suportados)

---

## 1. Requisitos

| Item | Versão |
|---|---|
| Node.js | **18 ou superior** (declarado em `package.json` → `engines`) |
| Navegador | Chrome/Edge/Firefox/Safari atuais (suporte a CSS Grid, Flexbox, `clamp()` e `fetch`) |
| Dependências npm | **Nenhuma** (`npm install` não é necessário) |

> Verificado com **Node v24.16.0** no Windows.

---

## 2. Como executar

### Opção A — Servidor Node (recomendada, habilita o formulário)

```bash
npm start
```

Acesse <http://127.0.0.1:3000>.

Para usar outra porta:

```bash
# Linux / macOS / Git Bash
PORT=8080 npm start
```

```powershell
# Windows PowerShell
$env:PORT=8080; npm start
```

### Opção B — Abrir o `index.html` direto no navegador

Abra `index.html` duplo-clique. O site renderiza normalmente, **mas o formulário de inscrição não grava nada**, porque `fetch('/api/participacoes')` não encontra o servidor.

### Opção C — Apache do XAMPP

Como o projeto está em `htdocs`, o Apache (porta 80) também serve o site em <http://localhost/trabalho/>. Porém **a API Node continua sendo a única forma de salvar inscrições** — no Apache o POST retorna 404/405 e o formulário exibe a mensagem de erro.

### Verificar que está no ar

```bash
curl http://127.0.0.1:3000/api/health
# {"status":"ok"}
```

---

## 3. Estrutura do projeto

```text
trabalho/
├── index.html                # Página única, estrutura semântica
├── asset/
│   ├── css/
│   │   └── estilo.css        # Design tokens, layout, animações e responsividade
│   ├── js/
│   │   └── main.js           # Menu, modais, animações de scroll e formulário
│   └── img/                  # 12 imagens (logo, banner e 10 pratos)
├── data/
│   └── participacoes.json    # Persistência das inscrições (array JSON)
├── pdf/
│   └── Trabalho Final - Festival Gastronômico Piauiense.pdf   # Enunciado do trabalho
├── server.js                 # Servidor HTTP estático + API (sem dependências)
├── package.json              # Script `start` e versão mínima do Node
└── README.md                 # Esta documentação
```

> O enunciado pede `css/style.css` e `img/`; aqui os arquivos foram nomeados em
> português (`asset/css/estilo.css`, `asset/img/`), mantendo a mesma separação por responsabilidade e
> centralizando os arquivos estáticos em `asset/`.

### Imagens (`asset/img/`)

| Arquivo | Uso |
|---|---|
| `logo-sol.png` | Marca no cabeçalho e no rodapé |
| `hero-festival.png` | Banner do hero |
| `carne-de-sol-macaxeira.png`, `pirao-de-peixe.png`, `tapioca-da-feira.png`, `maria-isabel.png`, `pacoca-carne-de-sol.png`, `panelada.png`, `mungunza-doce.png`, `doce-de-buriti.png`, `capote.png`, `cajuina.png` | 10 cards de pratos (reaproveitados no modal de detalhes) |

---

## 4. Arquitetura e fluxo

```text
┌────────────┐  GET /  ┌──────────────┐  lê   ┌──────────────────┐
│  Navegador │ ──────► │   server.js  │ ─────►│  index.html +     │
│  (front)   │ ◄────── │  (Node puro) │       │  asset/ (css,js,  │
└─────┬──────┘  HTML   └──────┬───────┘       └──────────────────┘
      │                       │
      │ POST /api/            │ grava de forma atômica
      │ participacoes         ▼
      │              ┌──────────────────────┐
      └─────────────►│ data/participacoes   │
         JSON        │      .json (array)   │
                     └──────────────────────┘
```

1. O navegador recebe `index.html` e carrega `asset/css/estilo.css` + `asset/js/main.js`.
2. O JS adiciona sombra no header ao rolar, controla o menu mobile, anima a entrada das seções (`.revelar`), abre modais e intercepta o submit do formulário.
3. No submit, o formulário é serializado para JSON e enviado via `fetch` para `POST /api/participacoes`.
4. O servidor valida, serializa as gravações em fila e reescreve `data/participacoes.json` de forma atômica (arquivo temporário + `rename`).
5. O front recebe `201`, exibe o modal de confirmação por ~3 s e limpa o formulário.

---

## 5. Documentação do HTML

Arquivo único, `lang="pt-BR"`, com meta description e Open Graph.

### Mapa de seções e âncoras

| Âncora | Seção | Conteúdo |
|---|---|---|
| `#topo` | `<header>` | Faixa de topo, logo, navegação, botão *Participar* e botão hambúrguer |
| — | `.hero` | **Hero section**: selo de destaque, `<h1>`, texto de chamada, 2 botões de ação e o banner do festival como imagem de fundo (`.hero{background:linear-gradient(...) , url(hero-festival.png)}`) |
| — | `.faixa` | Marquee com nomes de pratos (2 trilhos, `aria-hidden`) |
| `#sobre` | `.sobre` | Cordel, texto institucional, checklist e faixa de números (01 / 4 / 12h / +60) |
| `#pratos` | `.pratos` | Grade com **10 cards** de pratos (preço, foto, região, tags) |
| `#receita` | `.receita` | Receita da semana: ingredientes + 4 passos |
| `#rota` | `.rota` | Timeline de 5 paradas (Teresina → Terra do gergelim) |
| `#programacao` | `.programacao` | 3 cards de programação (aulas-show, feira, cultura) |
| — | `.terra-sec` | 12 pills de ingredientes da despensa |
| — | `.depo` | Depoimento com 5 estrelas em SVG |
| `#visite` | `.cta` | Chamada final + **formulário de inscrição** |
| — | `<footer>` | Navegação, programação, contato, newsletter e base |

### Modais

| ID | Função |
|---|---|
| `#modal-confirmacao` | Confirmação da inscrição (auto-expira em 3 s) |
| `#modal-prato` | Detalhe do prato: imagem, região, resumo, origem, preparo, relação com o Piauí e **fontes consultadas** |

Ambos possuem `role="dialog"`, `aria-modal`, `aria-labelledby`, `aria-describedby` e `tabindex="-1"`.

### Formulário de inscrição (`#inscricao`)

Campos com validação nativa do HTML5:

| Campo | `name` | Tipo | Atributos |
|---|---|---|---|
| Nome completo | `nome` | `text` | `required`, `autocomplete="name"` |
| E-mail | `email` | `email` | `required`, `autocomplete="email"` |
| Telefone | `telefone` | `tel` | `required`, `autocomplete="tel"` |
| Dia de preferência | `dia` | `select` | `required` — opções `sexta`, `sabado`, `domingo`, `todos` |

O status é anunciado por `#inscricao-status` com `role="status"` + `aria-live="polite"`.

---

## 6. Documentação do CSS

`asset/css/estilo.css` — organizado por responsabilidade, com blocos comentados (`/* HEADER */`, `/* MODAL */`, `/* RESPONSIVO */`…).

### Design tokens (`:root`)

| Token | Valor | Uso |
|---|---|---|
| `--creme` | `#FAF6F0` | Fundo creme suave (paleta do enunciado) |
| `--papel` | `#FBE9CC` | Fundo alternado (pratos, depoimento) |
| `--tinta` | `#241109` | Texto e bordas |
| `--tinta-70` | `rgba(36,17,9,.72)` | Texto secundário |
| `--terra` | `#D95D39` | Laranja-caju: destaque / CTA (paleta do enunciado) |
| `--terra-esc` | `#B23508` | *definida, sem uso atual* |
| `--sol` | `#F0A202` | Amarelo-buriti (paleta do enunciado) |
| `--verde` | `#2E5A36` | Verde-caatinga: seção da receita (paleta do enunciado) |
| `--azul` | `#1B6FA8` | Seção da programação |
| `--rosa` | `#D6255E` | Apoio |
| `--borda` | `3px solid var(--tinta)` | Linguagem visual (borda grossa) |
| `--sombra` | `6px 6px 0 var(--tinta)` | Sombra sólida estilo cartaz |
| `--sombra-suave` | `0 24px 60px rgba(36,17,9,.16)` | *definida, sem uso atual* |
| `--container` | `1180px` | Largura máxima |
| `--pad-sec` | `clamp(64px,9vw,130px)` | Padding vertical das seções |

### Utilitários e componentes

- `.container` — `width:min(var(--container),92vw)` centralizado.
- `.btn`, `.btn.verde`, `.btn.sec`, `.btn.fantasma`, `.btn.header` — variantes de botão.
- `.rotulo` (sobretítulo), `.titulo` (`clamp(2.3rem,5vw,4rem)`), `.sub` (itálico), `.cab` (cabeçalho de seção).
- `.card`, `.tag`, `.preco`, `.regiao`, `.card-detalhes` — cards de pratos.
- `.timeline` / `.parada` / `.pin` — linha do tempo da Rota dos Sabores.
- `.modal-confirmacao`, `.modal-prato` — os dois modais.
- `.revelar` → `.revelar.visivel` — animação de entrada (opacity + translateY).

### Layout

- **Flexbox** em: `.nav` (`space-between`), `.grade` (**vitrine de pratos**: `display:flex`, `flex-wrap:wrap`, `gap:24px` e `flex:1 1 250px`), `.cab`, `.checks`, `.pills`, `.redes`, `.newsletter`, `.base`, `.faixa`, `.acoes`, `.tags`, `.ingredientes`.
- **CSS Grid** em: `.sobre-grid`, `.receita-grid`, `.programacao-grid`, `.numeros`, `.rodape-grid`, `.modal-prato-fatos`, `.inscricao`.
- **Hero com imagem de fundo**: `.hero` usa `background: linear-gradient(...) , url("../img/hero-festival.png") center/cover` — o gradiente à esquerda garante contraste do texto sobre a foto. Em `≤640px` o gradiente vira vertical e a foto é ancorada em `62%` (foco na Ponte Estaiada).
- **Sem** `table` de layout e sem `float`.
- Textura de fundo procedural via SVG inline em `body::before` (ruído `feTurbulence`).

> A vitrine usa `flex:1 1 250px` (valor do enunciado). Para manter 3 colunas iguais no
> desktop — 4 colunas deixariam a última linha desequilibrada — o `flex-basis` é recalculado
> em `@media(min-width:981px)` e limitado por `max-width`, de modo que a última linha nunca
> estica um card sozinho.

### Animações (`@keyframes`)

| Nome | Onde | Efeito |
|---|---|---|
| `mover` | `.trilho` (faixa) | Marquee infinito |
| `pisca` | `.selo .ponto` (hero) | Pulso de opacidade no ponto do selo |
| `flutua` | `.bloco-sol` | Flutuação — *regra órfã (ver §12)* |

Transições extras: `hover`/`focus` de botões e cards, `.menu` (drawer), modais (`.visivel`), sombra do header ao rolar (classe `.rolando`).

### Responsividade

| Breakpoint | Mudanças |
|---|---|
| **≥ 981px** | Vitrine de pratos em 3 colunas, footer em 4 colunas, formulário em 5 colunas (4 campos + botão) |
| **≤ 980px** | Menu vira *drawer* fixo à direita, botão hambúrguer aparece, vitrine em **2 colunas**, botão *Participar* escondido, footer em 2 colunas, formulário em 2 colunas (2×2) |
| **≤ 640px** | Tudo em 1 coluna (cards, números, programação, formulário, footer), logo reduzido, modal do prato ocupa a largura total, timeline com pin de 50px |

> Nota: `header{backdrop-filter:none}` existe porque o `backdrop-filter` criaria contexto de contenção e prenderia o `position:fixed` do menu mobile.

---

## 7. Documentação do JavaScript

`asset/js/main.js` — **sem dependências**, executado no fim do `<body>`.

### Módulos

| Trecho | Responsabilidade |
|---|---|
| Ano automático | `#ano` recebe o ano corrente |
| Header | adiciona/remove `.rolando` conforme `scrollY > 12` (listener `passive`) |
| Menu mobile | alterna `.aberto` no `#burger` e `#menu`; fecha ao clicar em um link |
| `dadosPratos` | objeto com **10 receitas de pesquisa** (ver abaixo) |
| Modal de pratos | `abrirModalPrato(chave, botao)` / `fecharModalPrato()` |
| Formulário | `fetch` + estados de carregamento/erro/sucesso |
| Modal de confirmação | `mostrarConfirmacao()` — visível por 3 s |
| Revelar ao rolar | `conferir()` / `agendar()` com `requestAnimationFrame` |

### Objeto `dadosPratos`

Cada chave corresponde a um `data-prato` no HTML:

```js
'maria-isabel': {
  titulo: 'Maria Isabel',
  regiao: 'Piauí · receita de raiz',
  resumo: '...',   // resumo curto exibido no topo do modal
  origem: '...',    // bloco "Origem e história"
  preparo: '...',   // bloco "Ingredientes e preparo"
  piaui: '...',     // bloco "Relação com o Piauí"
  fontes: [{ nome: '...', url: '...' }, ...]   // links externos com rel="noopener noreferrer"
}
```

Chaves existentes: `carne-sol-macaxeira`, `pirao-peixe`, `tapioca`, `maria-isabel`, `pacoca`, `panelada`, `mungunza`, `buriti`, `capote`, `cajuina`.

> Se um `data-prato` for adicionado ao HTML sem a entrada correspondente em `dadosPratos`, `abrirModalPrato` lança `Error("Não há pesquisa cadastrada para o prato ...")`.

### Comportamento do modal de pratos

- Abre a partir do clique em `[data-prato]` e copia `src`/`alt` da imagem do card.
- Fecha por: botão `×`, clique fora do conteúdo, tecla `Esc`.
- Guarda o foco anterior (`document.activeElement`) e devolve ao fechar.
- Trava a rolagem do body adicionando `body.modal-aberta` (`overflow:hidden`).
- Anima com `requestAnimationFrame` + classe `.visivel`, escondendo após 250 ms.

### Animação de revelação

- Conjunto `pendentes` com todos os elementos `.revelar`.
- Delay escalonado `(i % 4) * 90 ms` para efeito em cascata.
- `conferir()` compara `getBoundingClientRect().top < innerHeight - 60` e adiciona `.visivel`.
- Quando o conjunto esvazia, o listener de `scroll` é removido (nada fica pendurado).
- Dispara também em `load` e `resize`.

### Formulário (fluxo completo)

```text
submit → botão desabilitado + "Enviando..." + status "Registrando..."
       → fetch POST /api/participacoes (JSON)
       ├─ OK   → reset(), botão "Participação registrada!", status de sucesso,
       │         mostrarConfirmacao() (modal 3 s)
       └─ Erro → botão "Tentar novamente", status com classe .erro
       → finally: botão reabilitado
```

---

## 8. Documentação do servidor e API

`server.js` — usando **apenas módulos nativos** (`node:http`, `node:fs`, `node:fs/promises`, `node:path`, `node:crypto`). Nenhum `npm install`.

### Rotas estáticas

- Aceita apenas `GET` e `HEAD` (demais métodos → **405**).
- `/` resolve para `index.html`.
- Extensões mapeadas: `.css .html .js .json .pdf .png .svg .jpg .jpeg .webp` (demais → `application/octet-stream`).
- Caminho fora da raiz → **403**; arquivo inexistente → **404**; caminho com `%` inválido → **400**.

### Segurança

| Medida | Detalhe |
|---|---|
| *Path traversal* | `path.resolve` + verificação de prefixo com `rootPrefix` (testado: `/../../windows/win.ini` → 404) |
| Limite de corpo | **1 MB** (`MAX_BODY_BYTES`) → excede retorna **413** |
| Content-Type | POST exige `application/json` exato → senão **415** |
| Validação | `validateParticipation()` normaliza e valida os 4 campos |
| Escrita atômica | grava em `*.tmp` e faz `rename` — evita JSON truncado |
| Serialização | fila global `writeQueue` impede escritas concorrentes |
| Respostas de erro | 5xx não vaza detalhes internos ao cliente (mensagem genérica) |

### Endpoints

#### `GET /api/health`

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"status":"ok"}
```

#### `POST /api/participacoes`

```http
POST /api/participacoes
Content-Type: application/json
```

```json
{
  "nome": "Maria do Socorro",
  "email": "socorro@exemplo.com",
  "telefone": "(86) 99999-0000",
  "dia": "sabado"
}
```

**Sucesso (201):**

```json
{
  "message": "Participação registrada com sucesso.",
  "participacao": {
    "id": "8f1c6a5e-...-uuidv4",
    "nome": "Maria do Socorro",
    "email": "socorro@exemplo.com",
    "telefone": "(86) 99999-0000",
    "dia": "sabado",
    "createdAt": "2026-11-30T21:44:22.285Z"
  }
}
```

**Tabela de erros**

| Código | Causa |
|---|---|
| `400` | JSON inválido, corpo não é objeto, nome < 2 ou > 120 caracteres, e-mail fora do padrão, telefone com menos de 8 caracteres ou sem dígito, `dia` fora da lista permitida, caminho com percent-encoding inválido |
| `403` | Tentativa de acesso fora da raiz do projeto |
| `404` | Rota de API ou arquivo inexistente |
| `405` | Método não permitido em arquivo estático |
| `413` | Corpo maior que 1 MB |
| `415` | `Content-Type` diferente de `application/json` |
| `500` | Erro interno (logado no console do servidor) |

**Regras de validação (`validateParticipation`)**

| Campo | Regra |
|---|---|
| `nome` | `string` aparada, 2–120 caracteres |
| `email` | aparada e minúsculas, regex `^[^\s@]+@[^\s@]+\.[^\s@]+$` |
| `telefone` | aparada, 8–30 caracteres e pelo menos um dígito |
| `dia` | obrigatório, um de `sexta`, `sabado`, `domingo`, `todos` (constante `DIAS_PREFERIDOS`) |

### Testes manuais da API (executados)

```bash
curl http://127.0.0.1:3000/api/health                     # 200 {"status":"ok"}
curl -X POST http://127.0.0.1:3000/api/participacoes \
     -H "Content-Type: application/json" \
     -d '{"nome":"Teste","email":"t@e.com","telefone":"(86) 99999-0000","dia":"sabado"}'   # 201
curl -X POST http://127.0.0.1:3000/api/participacoes \
     -H "Content-Type: application/json" \
     -d '{"nome":"x","email":"bad","telefone":"","dia":"feriado"}'                          # 400
```

---

## 9. Persistência de dados

`data/participacoes.json` contém um **array JSON** de participações:

```json
[
  {
    "id": "uuid v4",
    "nome": "Nome completo",
    "email": "email@exemplo.com",
    "telefone": "(86) 99999-0000",
    "dia": "sabado",
    "createdAt": "2026-11-30T21:44:22.285Z"
  }
]
```

- Arquivo inexistente ou vazio é tratado como `[]`.
- Se o conteúdo não for um array válido, a gravação falha com erro interno (proteção contra corrupção).
- Para “zerar” as inscrições, substitua o conteúdo por `[]`.

> ⚠️ Os dados ficam em **texto plano** no repositório. Não use dados reais de pessoas em produção (LGPD).

---

## 10. Acessibilidade e SEO

**Presente:**

- HTML5 semântico: `header`, `nav`, `main`, `section` (9), `article` (13), `aside`, `footer`.
- **`<h1>` único** na hero section (título principal do site) e hierarquia `h2`/`h3` seguinte.
- `lang="pt-BR"`, `<title>` e `meta description` descritivos.
- `alt` descritivo em **todas** as 13 imagens (`<img>`); o banner do hero é imagem de fundo (CSS `background`) e fica atrás do texto, com gradiente de contraste — o texto do hero não depende dela.
- `aria-label` (10), `aria-labelledby`/`aria-describedby` nos modais, `aria-live="polite"` no status do formulário.
- `role="dialog"` + `aria-modal="true"` nos modais; foco é movido para o botão de fechar e devolvido ao fechar.
- Navegação por teclado: `Esc` fecha os modais; foco visível em `hover`/`focus`.
- Contraste alto (tinta `#241109` sobre creme/papel) e tipografia com `clamp()`/`rem`.
- Todo `target="_blank"` usa `rel="noopener noreferrer"`.
- Os `data-*`/decorativos (faixa marquee, riscos) usam `aria-hidden="true"`.

**Pontos a melhorar:** ver [§12](#12-problemas-conhecidos-e-pontos-de-atenção).

---

## 11. Testes executados

Bateria de verificações rodadas antes de escrever esta documentação:

| Verificação | Resultado |
|---|---|
| `node --check server.js` e `node --check asset/js/main.js` | ✅ sem erros de sintaxe |
| Referências `src`/`href` do HTML (15) | ✅ todas existem no disco |
| `data-prato` (10) × chaves de `dadosPratos` (10) | ✅ 100% correspondência |
| IDs exigidos pelo JS (16) | ✅ todos presentes no HTML |
| IDs duplicados | ✅ nenhum |
| Balanceamento de tags | ✅ balanceadas |
| Chaves `{}` do CSS | ✅ balanceadas |
| Classes usadas no HTML/JS sem regra no CSS | ✅ 0 |
| Variáveis CSS sem definição | ✅ 0 |
| Âncoras quebradas | ✅ 0 |
| Imagens sem `alt` | ✅ 0 |
| `@keyframes` usados sem definição | ✅ 0 |
| Servidor no ar (`GET /`) | ✅ 200, 28 KB, `text/html; charset=utf-8` |
| `GET /api/health` | ✅ 200 |
| `POST /api/participacoes` válido (4 campos, com `dia`) | ✅ 201 + gravação atômica |
| `POST` sem `dia` ou com `dia` inválido | ✅ 400 `Informe o dia de preferência.` |
| `POST` com dados inválidos | ✅ 400 `Informe um nome válido.` |
| Path traversal `/../../windows/win.ini` | ✅ 404 (bloqueado) |
| Rota inexistente | ✅ 404 JSON |
| **Chromium headless — erros de console** | ✅ **0 erros / 0 avisos** |
| **Requisições falhas** | ✅ **0** |
| `<h1>` presente | ✅ 1 (hero section) |
| Hero com chamada + 2 botões de ação | ✅ 2 botões |
| Vitrine em Flexbox (`display:flex`) | ✅ `flex: 1 1 calc(33.33% - 16px)` |
| Cards por linha (1440 / 1000 / 768 / 640 / 390 px) | ✅ 3 / 3 / 2 / 1 / 1 colunas, todos com a mesma largura |
| Footer e formulário no breakpoint 768px | ✅ 2 colunas (footer) e 2×2 (campos) |
| Paleta aplicada | ✅ `--creme=#FAF6F0`, `--terra=#D95D39`, `--sol=#F0A202`, `--verde=#2E5A36` |
| `<select>` do formulário | ✅ presente e enviado no POST |
| Modal de prato (abrir, fontes, fechar com Esc) | ✅ funcionando |
| Menu mobile (390×800) | ✅ drawer abre/fecha |
| Formulário completo no navegador | ✅ `Sua participação foi salva com sucesso.` + modal |
| Elementos `.revelar` | ✅ 54 de 54 visíveis |
| Imagens quebradas (`naturalWidth === 0`) | ✅ nenhuma |

> Os registros de teste foram removidos: `data/participacoes.json` volta a `[]`.

---

## 12. Problemas conhecidos e pontos de atenção

Erros e pendências encontrados na verificação — **nenhum impede o funcionamento do site**, mas devem ser corrigidos se houver tempo:

### ⚠️ Importantes

1. **Conteúdo fica invisível sem JavaScript** — `.revelar{opacity:0}` só é removido por script. Se o JS falhar ou estiver desabilitado, boa parte do site aparece em branco. Não há `<noscript>` nem regra de fallback. *Correção sugerida:* `html:not(.js) .revelar{opacity:1;transform:none}` combinado com `document.documentElement.classList.add('js')`.

2. **Endpoint sem limite de requisições (rate limiting)** — `POST /api/participacoes` aceita requisições ilimitadas, o que permite spam e crescimento descontrolado do JSON. Aceitável para trabalho acadêmico, não para produção.

### 🧹 Código morto no CSS

3. Regras órfãs de um layout antigo do hero, sem correspondência no HTML: `.hero-grid`, `.xilo`, `.hero-arte`, `.bloco-sol`, `.bloco-verde`, `.hero .dados`, `.dado`, `.serif`, `.hero h1 .linha2`, além das media queries que as referenciam.
4. Tokens sem uso: `--terra-esc` e `--sombra-suave`.
5. O `@keyframes flutua` só existe dentro dessas regras mortas — `mover` (marquee) e `pisca` (selo do hero) estão em uso real.

### 🔧 Menores

6. O botão hambúrguer (`index.html`) não tem `type="button"` — inócuo hoje porque está fora de `<form>`, mas é boa prática declarar.
7. **O servidor escuta apenas em `127.0.0.1`** — não é acessível de outros dispositivos da rede. Para demonstrar em outro aparelho, troque por `0.0.0.0` (e avalie os riscos).
8. Abrir via `file://` ou Apache faz o `fetch` falhar — a mensagem de erro exibida é a do navegador (em inglês), não um texto tratado em português.
9. O formulário de **newsletter** do rodapé usa `onsubmit` inline e **não persiste** nada.
10. Não há suporte a `prefers-reduced-motion` (o marquee e as animações continuam rodando para quem pediu menos movimento).
11. `pdf/Trabalho Final - …pdf` (enunciado) não é linkado em lugar nenhum do site.
12. O enunciado cita o breakpoint `@media (max-width:768px)` e os selos “Mais Pedido” / “Patrimônio Cultural”: o comportamento pedido existe (2 colunas, footer e formulário em 2 colunas em 768px) e a técnica de badge existe (`.card{position:relative}` + `.preco{position:absolute}`), mas os textos dos selos e o valor exato do breakpoint são diferentes — ver [§13](#13-conformidade-com-o-enunciado-da-atividade).

---

## 13. Conformidade com o enunciado da atividade

Comparação com o briefing *"1º Festival Sabores do Piauí — Aplicação integrada de HTML5
Semântico, CSS3, Flexbox e Boas Práticas de Código"*.

### Requisitos técnicos obrigatórios

| Requisito | Status | Onde está |
|---|---|---|
| Tags semânticas `header` `nav` `main` `section` `article` `footer` | ✅ | `index.html` (+ `aside`) |
| Variáveis no `:root` | ✅ | 17 tokens em `asset/css/estilo.css` |
| Reset `box-sizing: border-box` | ✅ | `*{margin:0;padding:0;box-sizing:border-box}` |
| Tipografia, paleta temática e estilização de formulários | ✅ | Google Fonts (Anton/Fraunces/Inter), tokens de cor, `.inscricao` |
| **Flexbox no cabeçalho** (`display:flex` + `justify-content:space-between`) | ✅ | `.nav` |
| **Flexbox na galeria de pratos** (`flex-wrap:wrap`, `gap:24px`, `flex:1 1 250px`) | ✅ | `.grade` e `.grade .card` |
| **Flexbox na seção “sobre”** | ✅ parcial | `.sobre-texto`/`.sobre-txt` flui em coluna; o par de colunas usa CSS Grid (técnica equivalente e mais simples de manter) |
| **Flexbox no rodapé** | ✅ parcial | `.base` (linha inferior) usa `flex + space-between`; as colunas do rodapé usam Grid |
| Código limpo, indentado, comentado e com classes semânticas | ✅ | Comentários de bloco (`<!-- ============ HERO ============ -->`, `/* ============ MODAL ============ */`) e nomes em português |

### Passo a passo

| Passo | Status | Observação |
|---|---|---|
| Estrutura de pastas (`index.html`, `asset/`, `data/`) | ✅ | `asset/css/estilo.css`, `asset/js/main.js`, `asset/img/` (nomes em português) + `data/` |
| `<head>` com UTF-8, viewport e Google Fonts | ✅ | Anton, Fraunces e Inter |
| `<header>` com logotipo e `<nav>` com âncoras | ✅ | `#sobre`, `#pratos`, `#receita`, `#rota`, `#programacao`, `#visite` |
| Hero section com chamada e botões de ação | ✅ | `<h1>`, `.lead`, selo de destaque e 2 botões (`Quero participar` / `Conhecer o cardápio`) |
| Vitrine com ≥ 4 `<article>` dos clássicos piauienses | ✅ | **10 cards**: Maria Isabel, Paçoca de carne de sol, Capote, Panelada, Cajuína e Doce de buriti (+ Pirão, Tapioca, Mungunzá e Tapioca) |
| Reset + variáveis com as cores pedidas | ✅ | `#D95D39` (`--terra`), `#F0A202` (`--sol`), `#2E5A36` (`--verde`), `#FAF6F0` (`--creme`) |
| `space-between` no cabeçalho, `gap`/`flex` nos cards, `hover` e transições | ✅ | `.nav`, `.grade`, `.btn:hover`, `.card:hover` |

### Desafios extras

| Desafio | Status | Observação |
|---|---|---|
| 1. `scroll-behavior:smooth` + header `position:sticky; top:0` | ✅ | Linhas `html{scroll-behavior:smooth}` e `header{position:sticky;top:0}` |
| 2. Selos com `position:relative` + `position:absolute` | ✅ parcial | `.card{position:relative}` + `.card .preco{position:absolute;top:22px;right:-6px}` nos 10 cards. Os textos são os preços e as `.tag` (não “Mais Pedido”/“Patrimônio Cultural”) |
| 3. Responsividade mobile com `@media` | ✅ | Breakpoints em **980px** e **640px** (comportamento igual ao pedido em 768px: cabeçalho/rodapé em coluna e títulos menores) |
| 4. Programação cultural com CSS Grid responsivo | ✅ | `.programacao-grid`: 3 → 2 → 1 colunas |

---

## 14. Requisitos do trabalho atendidos

- [x] HTML5 semântico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
- [x] `<h1>` único na hero section, com chamada e botões de ação
- [x] Atributos de acessibilidade (`alt`, `aria-*`, `role`, `lang`, foco visível)
- [x] Formulário HTML5 com validações nativas (`required`, `type="email"`, `type="tel"`, `select`)
- [x] Variáveis CSS em `:root` com a paleta pedida no enunciado
- [x] Layout com **CSS Grid** e **Flexbox** (sem tabelas nem `float`)
- [x] Vitrine de pratos em Flexbox (`flex-wrap`, `gap:24px`, `flex:1 1 250px`)
- [x] Media queries (`980px` e `640px`)
- [x] Estados `:hover` e `:focus-visible`
- [x] Animações CSS com `@keyframes`
- [x] Interatividade com JavaScript (menu, modais, animações, envio do formulário)
- [x] Organização dos arquivos por responsabilidade (`asset/css/`, `asset/js/`, `asset/img/`, `data/`)
- [x] Persistência de dados (API + `data/participacoes.json`)
- [x] Conteúdo com fontes consultadas nas fichas dos pratos

---

## 15. Navegadores suportados

| Navegador | Versão mínima |
|---|---|
| Google Chrome | 88+ |
| Microsoft Edge | 88+ |
| Mozilla Firefox | 85+ |
| Safari | 14+ |

Motivo: uso de `clamp()`, CSS Grid/Flexbox moderno, `fetch`, `requestAnimationFrame` no front e `crypto.randomUUID`/`fs.promises` no servidor (Node 18+).

---

*Feito com sabor, cultura e afeto · Teresina — PI*
