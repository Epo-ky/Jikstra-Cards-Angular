# CLAUDE.md — Jikstra TCG

## 1. Visão geral

Card game de duelo em turnos: o jogador enfrenta uma IA. Deploy: https://jikstra-cards-angular.vercel.app

- **Vida:** 60 HP para cada lado. Quem perde a rodada leva 10 de dano. Empate não causa dano.
- **Classes** (escolhidas no login): Guerreiro, Mago, Ladino. Hoje só aparecem na tela de login (veja "Problemas conhecidos").
- **Tipos de carta:** `força`, `velocidade`, `magia`, mais `magica` (carta de efeito).
- **Triângulo:** Força > Velocidade > Magia > Força.
  - Tipos diferentes: o triângulo decide quem vence.
  - Mesmo tipo: vence quem tiver o maior atributo daquele tipo (força → `strong`, velocidade → `speed`, magia → `intelligence`).
- **Fases do turno:**
  1. **Draw:** os dois compram 1 carta.
  2. **Magic:** só ocorre se o jogador tem carta mágica na mão. Ele tem 5s para usar uma ou pular.
  3. **Main:** o jogador escolhe uma carta de monstro em até 30s. Se o tempo acabar, o jogo escolhe uma ao acaso. A IA escolhe em 1s. Sem monstro na mão, o jogador perde 10 HP.
  4. **Battle:** resolve o combate.
  5. **End:** limpa o campo e começa a próxima rodada.
- **Cartas mágicas** (`efeito`): `cura` (+10 HP), `cura maior` (+20 HP), `espelho` (revela a carta do oponente), `dobro` (dobra o atributo na batalha, só em combate do mesmo tipo), `sabotagem` (corta pela metade o atributo do oponente, só em combate do mesmo tipo), `burn` (10 de dano direto). Só o jogador usa mágicas; o deck do oponente não tem.
- **Debug:** `Ctrl+D` abre o painel com o log da partida.

## 2. Stack e comandos

Angular 21 (standalone components + SSR com Express/`@angular/ssr`), TypeScript 5.9 (`strict`), SCSS, RxJS 7.8, Vitest + jsdom. Gerenciador: npm.

| Comando | O que faz |
|---|---|
| `npm install` | instala dependências |
| `npm start` (`ng serve`) | dev server em http://localhost:4200 |
| `npm run build` (`ng build`) | build de produção (saída em `dist/`) |
| `npm run watch` | build contínuo em modo development |
| `npm test` (`ng test`) | roda os testes com Vitest |
| `npm run serve:ssr:CardGameVisual` | sobe o servidor SSR do build |

## 3. Mapa do código

| Caminho | O que faz |
|---|---|
| `src/app/game.service.ts` | Coração do jogo: estado, fases, timers, IA, combate, efeitos mágicos, compra de cartas. |
| `src/app/deck.service.ts` | Lista das cartas (monstros e mágicas), deck do oponente (sem mágicas), embaralhar (Fisher-Yates), puxar do topo. |
| `src/app/app.component.ts/.html/.scss` | Tela: login, mesa, painel de debug. Só delega ações ao `GameService`. |
| `src/app/card/card.ts` | `CardComponent` (template e estilos inline) e a interface `Card` usada pelos serviços. |
| `src/app/card/card.html`, `card.scss` | Resto do scaffold do CLI. Não são usados pelo componente. |
| `src/app/app.config*.ts`, `app.routes*.ts`, `src/main*.ts`, `src/server.ts` | Configuração do Angular, rotas (vazias) e SSR. |
| `src/app/backups/app.component.ts.bak` | Versão antiga do componente, antes da separação em serviços. |
| `public/cards/*.png` | Imagens das cartas, servidas como `cards/<arquivo>.png`. |
| `src/assets/` | `background.png` e uma `bomb.png` solta. |
| `screenshots/` | Imagens do README. |
| `docs/backlog.md` | Backlog em HUs (ainda **não existe**; criar quando formos começar). |

## 4. Problemas conhecidos 

**Código**
- O fluxo de fases usa `setTimeout` encadeado, sem máquina de estados. O `GameService` recebe o `ChangeDetectorRef` do componente (`setCdr`) e chama `detectChanges()` manualmente em `atualizar()`. Nada usa signals. O estado é mutável e público, e o serviço depende da view.
- `classeSelecionada` e a lista de classes não têm efeito na jogabilidade. Além disso, `classeSelecionada` e `selecionarClasse(classe)` usam `any`.
- A IA escolhe carta aleatória: não olha o triângulo de tipos nem usa mágicas.
- Regras de jogo misturadas com mensagens de UI: `resolverCombate` escreve `mensagemBatalha` e altera a vida. Isso não é função pura, então é difícil de testar.
- `deckService.embaralhar(array: any[])` usa `any`.
- Em `gerarDeckBase`, o `while (deck.length < 18)` nunca roda (o deck tem 38 cartas) e o `% 32` está fixo. O deck do jogador tem 6 mágicas em 38 cartas.
- `dobro` e `sabotagem` só têm efeito quando os dois tipos são iguais; contra tipos diferentes a carta é gasta sem fazer nada.
- Ao se render (`surrender`), a vida vai direto a 0, sem passar pela mesma regra de fim de jogo.
- Os tempos (500ms, 900ms, 1500ms, 400ms, 5000ms) estão soltos no código, sem constantes.

- Cartas mágicas têm `imagemUrl: ''` (sem arte).

**Repositório**
- Existe um diretório vazio `Jikstra-Cards-Angular/` na raiz (sobra de clone; o git ignora).
- `card/card.html` e `card/card.scss` (scaffold, com `virada`) não são usados pelo componente, e `src/assets/cards/bomb.png` está solta.
- `alert()` é usado para validar o login.

**Já corrigido (dez/2026):** conflitos de merge nos specs (testes voltaram a rodar), HTML quebrado em `card.ts`, `Lix.png` com maiúscula errada, models `Card` duplicados removidos, README desatualizado.

## 5. Convenções

- Código, nomes e mensagens em **português**, como já está (`vidaJogador`, `comprarCarta`, `mensagemBatalha`). Termos de fase (`draw`, `battle`) ficam em inglês, como já estão.
- **Sem `any` novo.** Os existentes serão removidos em etapas.
- **Regras de jogo separadas da tela:** a lógica fica em services ou funções puras (sem `ChangeDetectorRef`, sem texto de UI). O componente só mostra e dispara ações.
- Formatação: Prettier (aspas simples, 100 colunas) e `.editorconfig`.
- **Commits pequenos**, em português, com prefixo `feat:`, `fix:`, `refactor:`, `test:` (ou `docs:`).
- Toda regra nova ou movida ganha teste unitário quando possível.

## 6. Como trabalhar comigo (IMPORTANTE)

Eu sou dev **Júnior** e quero **aprender** enquanto o código evolui.

1. **Antes de mudar qualquer coisa**, explique o plano em poucas linhas e **espere eu confirmar**.
2. **Uma etapa por vez.** Nada de várias mudanças de uma vez.
3. **Depois de cada mudança**, explique o que fez, por quê, e **qual conceito eu devo entender** (ex.: signals, função pura, teste unitário).
4. **Diga sempre como testar na mão:** o que clicar no `ng serve` e o que deve acontecer.
5. O backlog está em `docs/backlog.md`. Trabalhamos **uma HU por vez**.
6. Não corrija problemas da seção 4 por conta própria. Só quando a HU pedir ou eu aprovar.
7. Não faça commit sem eu pedir.
