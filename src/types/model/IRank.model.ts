export interface IRank {
  id: string;
  username: string;
  color?: string;
  currentScore: number;
  prevPosition: number;
  currentPosition: number;
  avatarEyes?: number;
  avatarMouth?: number;
}
