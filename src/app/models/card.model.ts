export type TipoCarta = 'força' | 'velocidade' | 'magia' | 'magica';

export type EfeitoMagico = 'cura' | 'cura maior' | 'espelho' | 'dobro' | 'burn' | 'sabotagem';

export interface Card {
  nome: string;
  descricao: string;
  strong: number;
  speed: number;
  intelligence: number;
  imagemUrl: string;
  tipo: TipoCarta;
  efeito?: EfeitoMagico;
}
