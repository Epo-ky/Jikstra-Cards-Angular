import { Card, TipoCarta } from '../models/card.model';

export interface ModificadoresCombate {
  /** Dobra o atributo da carta do jogador (só vale quando os dois tipos são iguais). */
  dobro: boolean;
  /** Corta pela metade o atributo da carta do oponente (só vale quando os tipos são iguais). */
  sabotagem: boolean;
}

export type Vencedor = 'jogador' | 'oponente' | 'empate';

export interface ResultadoCombate {
  vencedor: Vencedor;
  /** Como a rodada foi decidida: pelo triângulo de tipos ou pelo valor do atributo. */
  motivo: 'triangulo' | 'atributo';
  /** Valores comparados (só existem quando os tipos são iguais). */
  valorJogador?: number;
  valorOponente?: number;
  mensagem: string;
}

export const SEM_MODIFICADORES: ModificadoresCombate = { dobro: false, sabotagem: false };

/** Triângulo: Força > Velocidade > Magia > Força. */
export function tipoVence(atacante: TipoCarta, defensor: TipoCarta): boolean {
  return (
    (atacante === 'força' && defensor === 'velocidade') ||
    (atacante === 'velocidade' && defensor === 'magia') ||
    (atacante === 'magia' && defensor === 'força')
  );
}

/** Atributo que decide o combate entre cartas do mesmo tipo. */
export function valorDoAtributo(carta: Card, tipo: TipoCarta): number {
  switch (tipo) {
    case 'força':
      return carta.strong;
    case 'velocidade':
      return carta.speed;
    case 'magia':
      return carta.intelligence;
    default:
      return 0;
  }
}

/**
 * Resolve um combate. Função pura: não altera nada, não usa timers
 * e devolve sempre o mesmo resultado para as mesmas entradas.
 */
export function resolverCombate(
  cartaJogador: Card,
  cartaOponente: Card,
  modificadores: ModificadoresCombate = SEM_MODIFICADORES,
): ResultadoCombate {
  const tipoJ = cartaJogador.tipo;
  const tipoE = cartaOponente.tipo;

  if (tipoJ === tipoE) {
    let valorJogador = valorDoAtributo(cartaJogador, tipoJ);
    let valorOponente = valorDoAtributo(cartaOponente, tipoE);

    if (modificadores.dobro) valorJogador *= 2;
    if (modificadores.sabotagem) valorOponente = Math.floor(valorOponente / 2);

    if (valorJogador === valorOponente) {
      return { vencedor: 'empate', motivo: 'atributo', valorJogador, valorOponente, mensagem: '⚖️ EMPATE!' };
    }
    if (valorJogador > valorOponente) {
      return {
        vencedor: 'jogador', motivo: 'atributo', valorJogador, valorOponente,
        mensagem: `🏆 Vitória! ${tipoJ} (${valorJogador}) > (${valorOponente})`,
      };
    }
    return {
      vencedor: 'oponente', motivo: 'atributo', valorJogador, valorOponente,
      mensagem: `💀 Derrota! ${tipoE} (${valorOponente}) > (${valorJogador})`,
    };
  }

  if (tipoVence(tipoJ, tipoE)) {
    return { vencedor: 'jogador', motivo: 'triangulo', mensagem: `🏆 VENCEU! ${tipoJ} bate ${tipoE}` };
  }
  return { vencedor: 'oponente', motivo: 'triangulo', mensagem: `💀 PERDEU! ${tipoE} bate ${tipoJ}` };
}
