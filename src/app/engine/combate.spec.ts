import { Card, TipoCarta } from '../models/card.model';
import { resolverCombate, tipoVence } from './combate';

function carta(tipo: TipoCarta, strong = 5, speed = 5, intelligence = 5): Card {
  return { nome: `Teste ${tipo}`, descricao: '', strong, speed, intelligence, imagemUrl: '', tipo };
}

describe('resolverCombate', () => {
  describe('triângulo de tipos', () => {
    it('força vence velocidade', () => {
      const r = resolverCombate(carta('força'), carta('velocidade'));
      expect(r.vencedor).toBe('jogador');
      expect(r.motivo).toBe('triangulo');
    });

    it('velocidade vence magia', () => {
      expect(resolverCombate(carta('velocidade'), carta('magia')).vencedor).toBe('jogador');
    });

    it('magia vence força', () => {
      expect(resolverCombate(carta('magia'), carta('força')).vencedor).toBe('jogador');
    });

    it('perde nos 3 casos inversos', () => {
      expect(resolverCombate(carta('velocidade'), carta('força')).vencedor).toBe('oponente');
      expect(resolverCombate(carta('magia'), carta('velocidade')).vencedor).toBe('oponente');
      expect(resolverCombate(carta('força'), carta('magia')).vencedor).toBe('oponente');
    });

    it('tipoVence é falso para tipos iguais', () => {
      expect(tipoVence('força', 'força')).toBe(false);
    });
  });

  describe('mesmo tipo', () => {
    it('vence quem tem o maior atributo do tipo', () => {
      const r = resolverCombate(carta('força', 8), carta('força', 5));
      expect(r.vencedor).toBe('jogador');
      expect(r.motivo).toBe('atributo');
      expect(r.valorJogador).toBe(8);
      expect(r.valorOponente).toBe(5);
    });

    it('perde quando o atributo é menor', () => {
      expect(resolverCombate(carta('força', 3), carta('força', 5)).vencedor).toBe('oponente');
    });

    it('empata com atributos iguais', () => {
      expect(resolverCombate(carta('velocidade', 1, 7), carta('velocidade', 9, 7)).vencedor).toBe('empate');
    });

    it('compara o atributo certo de cada tipo', () => {
      expect(resolverCombate(carta('velocidade', 1, 9), carta('velocidade', 10, 4)).vencedor).toBe('jogador');
      expect(resolverCombate(carta('magia', 1, 1, 9), carta('magia', 10, 10, 4)).vencedor).toBe('jogador');
    });
  });

  describe('modificadores', () => {
    it('dobro transforma derrota em vitória', () => {
      const j = carta('força', 6);
      const e = carta('força', 9);
      expect(resolverCombate(j, e).vencedor).toBe('oponente');
      const r = resolverCombate(j, e, { dobro: true, sabotagem: false });
      expect(r.vencedor).toBe('jogador');
      expect(r.valorJogador).toBe(12);
    });

    it('sabotagem corta o atributo do oponente pela metade (arredonda para baixo)', () => {
      const r = resolverCombate(carta('magia', 0, 0, 5), carta('magia', 0, 0, 9), { dobro: false, sabotagem: true });
      expect(r.valorOponente).toBe(4);
      expect(r.vencedor).toBe('jogador');
    });

    it('dobro e sabotagem não mudam o resultado quando os tipos são diferentes', () => {
      const r = resolverCombate(carta('velocidade'), carta('força'), { dobro: true, sabotagem: true });
      expect(r.vencedor).toBe('oponente');
      expect(r.motivo).toBe('triangulo');
    });
  });

  it('não altera as cartas recebidas (função pura)', () => {
    const j = carta('força', 6);
    const e = carta('força', 9);
    resolverCombate(j, e, { dobro: true, sabotagem: true });
    expect(j.strong).toBe(6);
    expect(e.strong).toBe(9);
  });
});
