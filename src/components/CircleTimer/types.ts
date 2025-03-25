export type CircleTimerProps = {
  size: number;
  strokeWidth: number;
  fontSize: number;
  duration: number;
  onComplete: () => void;
};

export type RenderTimeProps = {
  remainingTime: number;
  fontSize: number;
};
