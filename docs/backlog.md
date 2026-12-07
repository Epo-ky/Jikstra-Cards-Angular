# Jikstra TCG — Backlog de melhorias (HUs)

Backlog para evoluir o Jikstra TCG de protótipo para jogo completo. Cada HU é pequena, termina com o jogo funcionando e pode ser entregue sozinha. A ordem importa: as primeiras arrumam a base para as próximas não virarem gambiarra.

**Como usar com o Claude Code:** mande uma HU por vez ("vamos fazer a HU-03"). Antes de codar, peça para ele explicar o plano. No fim, rode `ng serve` e teste na mão. Só depois passe para a próxima.

Estado atual (lido do código em 06/12/2026):
- A lógica toda fica em `src/app/game.service.ts` (434 linhas). As fases são encadeadas com `setTimeout` e a tela é atualizada com `cdr.detectChanges()` chamado na mão.
- ~~A interface `Card` existe em 3 lugares diferentes.~~ **Parcialmente resolvido:** `card.model.ts` e `models/card.model.ts` já foram apagados. Falta mover a interface de `card/card.ts` para `models/` (HU-01).
- A classe escolhida no login (Guerreiro/Mago/Ladino) é guardada, mas não afeta nada no jogo.
- A IA escolhe a carta com `Math.random()`.
- O oponente não recebe cartas mágicas (`gerarDeckOponente` filtra).
- Há um arquivo esquecido em `src/app/backups/app.component.ts.bak`.

**Já feito antes do backlog:** conflitos de merge nos specs resolvidos (`ng test` roda), HTML do `CardComponent` corrigido, `Lix.png` com o nome certo.

---

## Fase 1 — Arrumar a base

### HU-01 — Unificar o modelo de carta ✅ (feita, aguardando commit)
**Como** desenvolvedor, **quero** uma única definição de `Card` **para** não ter três versões divergentes.

Critérios de aceite:
- Existe um só arquivo de modelo (sugestão: `src/app/models/card.model.ts`) com a interface completa: `tipo`, `efeito` e `imagemUrl`.
- `card.ts`, `deck.service.ts` e `game.service.ts` importam desse arquivo.
- ~~`src/app/card.model.ts` é apagado~~ (feito), e a interface sai de dentro de `card/card.ts`.
- Os tipos viram `type` nomeados (`TipoCarta`, `EfeitoMagico`) em vez de strings soltas.
- A pasta `backups/` é removida (o histórico fica no Git).
- `ng build` e `ng test` passam.

O que aprender: organização de modelos em TypeScript, union types.

### HU-02 — Separar regras de jogo da tela ✅
**Como** desenvolvedor, **quero** que as regras de combate sejam funções puras, sem timers nem estado de tela, **para** conseguir testá-las.

Critérios de aceite:
- `resolverCombate` vira uma função pura em um arquivo próprio (ex.: `src/app/engine/combate.ts`). Ela recebe as duas cartas e os modificadores (dobro, sabotagem) e devolve o resultado: quem venceu, os valores comparados e a mensagem.
- O `GameService` só chama essa função e aplica o resultado.
- Há testes unitários (Vitest) cobrindo: os 3 casos do triângulo de tipos, empate no mesmo tipo, dobro e sabotagem.

O que aprender: função pura, separação de responsabilidades, testes unitários.

### HU-03 — Trocar `setTimeout` + `detectChanges` por signals
**Como** desenvolvedor, **quero** que o estado do jogo use signals do Angular **para** a tela atualizar sozinha e o fluxo de fases ficar legível.

Critérios de aceite:
- O estado principal (vida, mão, fase, carta selecionada, mensagem) vira `signal()`, e o que é derivado vira `computed()` (ex.: `cartasMagicasNaMao`).
- `setCdr`, `atualizar()` e o `ChangeDetectorRef` são removidos.
- As fases continuam com as mesmas durações e o mesmo comportamento visível.
- Os timers continuam sendo limpos ao reiniciar, render-se ou voltar ao login (sem timer "fantasma" rodando).
- Teste manual: uma partida inteira até a vitória e outra até a derrota, sem erro no console.

O que aprender: signals, `computed`, change detection no Angular moderno.

### HU-04 — Corrigir regras soltas
**Como** jogador, **quero** que o jogo termine na hora certa **para** não continuar jogando depois de ganhar.

Critérios de aceite:
- O `burn` checa o fim de jogo na hora (hoje ele pode deixar o oponente com 0 HP e a partida continua).
- Dano de qualquer fonte passa por um único método (ex.: `aplicarDano(alvo, valor)`), que já checa o fim de jogo.
- Ao terminar o jogo, nenhum timer continua disparando fases.

---

## Decisões em aberto
- **Jogar sozinho quando o jogador fica parado:** hoje, passados 30s, o jogo escolhe uma carta aleatória pelo jogador. Alternativas: manter, perder a rodada, ou pedir confirmação. Evandro vai decidir (relacionado à HU-03/HU-04).

## Fase 2 — Deixar o jogo mais interessante

### HU-05 — Classes com efeito real
**Como** jogador, **quero** que a classe que escolho mude a partida **para** a escolha no login fazer sentido.

Critérios de aceite (proposta, ajustar no balanceamento):
- **Guerreiro:** começa com +10 HP e recebe 2 de dano a menos quando perde com carta de Força.
- **Mago:** começa com 1 carta mágica garantida na mão e compra 1 carta mágica extra a cada 3 rodadas.
- **Ladino:** 20% de chance de crítico (dano dobrado) quando vence com carta de Velocidade.
- A classe vira um tipo (`ClasseJogador`), não `any`.
- O bônus da classe aparece na tela (ícone e texto curto perto da vida).
- As regras de classe ficam na camada de regras (HU-02) e têm teste.

### HU-06 — IA com estratégia e níveis de dificuldade
**Como** jogador, **quero** um oponente que pense **para** a vitória ter valor.

Critérios de aceite:
- **Fácil:** comportamento atual (aleatório).
- **Normal:** prefere a carta com o maior atributo do próprio tipo e evita jogar a carta mais forte quando está com vida alta.
- **Difícil:** lembra quais tipos o jogador jogou nas últimas rodadas e escolhe o tipo que vence o mais frequente.
- A dificuldade é escolhida na tela de login.
- A IA fica numa classe ou arquivo próprio (`engine/ia.ts`) e tem testes por nível.

### HU-07 — Oponente também usa cartas mágicas
**Como** jogador, **quero** que o oponente use magias **para** a partida ser equilibrada e menos previsível.

Critérios de aceite:
- O deck do oponente inclui cartas mágicas.
- A IA decide se usa uma magia na Magic Phase (ex.: cura quando está com pouca vida).
- A tela mostra qual magia o oponente usou.

### HU-08 — Balanceamento das cartas
**Como** jogador, **quero** cartas equilibradas **para** não existir uma carta que vence tudo.

Critérios de aceite:
- As cartas ficam num arquivo de dados (`src/app/data/cartas.ts` ou `public/cartas.json`), fora do `DeckService`.
- Regra de orçamento: a soma dos 3 atributos fica entre 14 e 18 (o Thigas, hoje com 10/10/10, vira uma carta lendária com custo ou limite de 1 por deck).
- Distribuição parecida entre os 3 tipos (hoje Magia e Velocidade têm mais cartas que Força).
- Um teste valida o orçamento de todas as cartas.

---

## Fase 3 — Virar jogo de verdade

### HU-09 — Montar o próprio deck
**Como** jogador, **quero** escolher as cartas do meu deck **para** criar minha estratégia.

Critérios de aceite:
- Nova tela "Deck" com a coleção de cartas e o deck atual (20 cartas, no máximo 2 cópias por carta e 1 por lendária).
- O deck é salvo no `localStorage` (com cuidado com o SSR: só acessar no navegador).
- Com rotas do Angular: `/login`, `/deck`, `/duelo`.

### HU-10 — Campanha com chefes
**Como** jogador, **quero** uma sequência de duelos com chefes **para** ter progressão e história.

Critérios de aceite:
- Mapa simples com 5 a 8 duelos em sequência, cada um com um oponente nomeado (usar personagens das cartas, ex.: Destor como chefe final).
- Cada oponente tem deck e dificuldade próprios.
- Vencer um duelo desbloqueia o próximo e dá uma carta nova para a coleção.
- O progresso é salvo no `localStorage`.

### HU-11 — Polimento
**Como** jogador, **quero** feedback visual e sonoro **para** o jogo ter sensação de jogo.

Critérios de aceite:
- Animação de carta indo para o campo e de dano na barra de vida.
- Sons curtos de jogar carta, vitória e derrota, com botão de mudo.
- Tela de fim de partida com resumo (rodadas, cartas usadas, dano causado).
- As cartas mágicas ganham imagem (hoje têm `imagemUrl: ''`).

---

## Definição de pronto (vale para todas)
- `ng build` sem erro e `ng test` passando.
- Testado na mão com `ng serve`: uma partida completa.
- Sem `any` novo e sem `console.log` esquecido.
- Commit pequeno, com mensagem no padrão `feat:`, `fix:`, `refactor:` ou `test:`.
- README atualizado quando a HU muda algo que o jogador vê.
