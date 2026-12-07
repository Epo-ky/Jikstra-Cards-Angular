# Referências de TCG online — base para o Jikstra

Objetivo: usar o que os grandes jogos já resolveram para decidir as próximas HUs.
**Legenda:** 🔎 = veio de busca na web (fontes no fim) · 🧠 = conhecimento geral, **conferir antes de citar como fato**.

## 1. Yu-Gi-Oh! Master Duel (a referência principal)

- 🔎 Lançado em 19/01/2022, free-to-play. Em relação ao Duel Links, o campo é maior e os pontos de vida dobram. Cada lado tem 5 zonas de monstro.
- 🔎 **Corrente (chain):** efeitos de várias cartas podem ser ativados em sequência e resolvidos na ordem inversa. O Master Duel mostra a corrente visualmente, o que ajuda o jogador a entender a ordem. Existem 3 velocidades de efeito (Spell Speed 1, 2 e 3).
- 🔎 Só dá para invocar ou baixar **um monstro por turno** (Normal Summon). Há métodos extras de invocação (Synchro, Xyz, Pendulum, Link) que usam o Extra Deck.
- 🧠 Vida inicial 8000 LP. Turno com fases: Draw, Standby, Main 1, Battle, Main 2, End. Deck principal de 40 a 60 cartas, no máximo 3 cópias por carta, e uma lista de banidas/limitadas.
- 🧠 O jogo pausa para o oponente **responder** a efeitos (cartas de armadilha e magias rápidas). Isso gera turnos interativos, e não só "eu jogo, você assiste".

**Lição para o Jikstra:** hoje o oponente nunca interage durante o seu turno. Uma "janela de resposta" simples (ex.: o oponente pode ativar uma carta antes da Battle) seria um salto de profundidade. Exibir o que aconteceu (log de corrente) já ajuda muito.

## 2. Outros jogos

| Jogo | O que ensina | Fonte |
|---|---|---|
| Hearthstone | 🧠 Mana que cresce por turno (1 a 10), deck de 30 cartas, heróis com poder próprio, limites de cópias. 🔎 Tem economia de "pó" para criar as cartas que faltam. | [1](https://www.gaming.net/best-strategy-card-games-like-hearthstone/) |
| Legends of Runeterra | 🔎 Pega o núcleo do Hearthstone e acrescenta elementos do Magic. Vitória por reduzir a vida do Nexus (20 PV). Progressão por "regiões" (parecido com classes), pacotes sem cartas de enchimento. | [2](https://www.gamedeveloper.com/business/legends-of-runeterra-1-a-dive-into-the-ccg-market) |
| Marvel Snap | 🔎 Disputa por **locais**, não por vida; turnos simultâneos; partidas curtas; regras simples. Tutorial ensina só o essencial e esconde o avançado. 🧠 12 cartas, 6 turnos, 3 locais. | [3](https://www.highgroundgaming.com/best-games-like-marvel-snap/) |
| Magic Arena | 🔎 Mais complexo: partidas longas, jogadores alternam turnos. 🧠 Deck de 60 cartas, até 4 cópias, recurso de terrenos. | [4](https://mtg.cardsrealm.com/articles/magic-arena-hearthstone-or-runeterra-which-one-is-better) |

## 3. UX e onboarding

- 🔎 Ensine só o **loop principal** primeiro. O que não é essencial entra depois que o jogador entende o básico. A primeira recompensa pode ser cosmética. (Marvel Snap, guia da Apple)
- 🔎 Tutoriais muito "educativos" entediam. Dá para ensinar com a própria partida (tutorial contextual: aparece na primeira vez que o jogador usa algo). 
- 🔎 Arte e animação das cartas, IA desafiadora e vários formatos de jogo são fatores de engajamento.
- Fontes: [Apple — Onboarding for Games](https://developer.apple.com/app-store/onboarding-for-games/), [Hearthstone onboarding](https://medium.com/@Derrick_L_Grant/onboarding-hearthstone-9fe6c96ef1b3), [Roblox — onboarding](https://create.roblox.com/docs/production/game-design/onboarding-techniques).

**Não encontrei** fontes sobre drag-and-drop, log de jogo, curva de mana e ranking. Se formos mexer nisso, pesquisamos de novo no momento da HU.

## 4. O que isso muda no backlog do Jikstra

1. **Camada de regras testável (HU-02) vem antes de tudo.** Jogos com corrente, respostas e IA só ficam corretos se as regras forem funções puras.
2. **Recurso por turno** (tipo mana/energia) daria decisão ao jogador. Hoje ele só escolhe uma carta. Candidata a nova HU na Fase 2.
3. **Janela de resposta** do oponente (inspirada no Master Duel) é um possível diferencial.
4. **Deck builder com limites** (HU-09) segue o padrão de todos os jogos: tamanho fixo + máximo de cópias + lendárias únicas.
5. **Tutorial contextual** em vez de uma tela de regras longa, e **log de partida** visível (já existe um debug com `Ctrl+D`; vale promover a feature de jogador).
6. **Progressão** (campanha, HU-10) com recompensas de carta é o padrão de retenção dos jogos citados.

## Fontes
- [Yugipedia — Master Duel](https://yugipedia.com/wiki/Yu-Gi-Oh!_Master_Duel) · [Master Duel Meta — rule book](https://masterduelmeta.com/articles/guides/expanded-rule-book) · [Guia BlueStacks](https://www.bluestacks.com/blog/game-guides/yu-gi-oh-master-duel/ygomd-beginner-guide-en.html)
- [Game Developer — Legends of Runeterra](https://www.gamedeveloper.com/business/legends-of-runeterra-1-a-dive-into-the-ccg-market) · [Marvel Snap e similares](https://www.highgroundgaming.com/best-games-like-marvel-snap/) · [Arena × Hearthstone × Runeterra](https://mtg.cardsrealm.com/articles/magic-arena-hearthstone-or-runeterra-which-one-is-better)
