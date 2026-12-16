export type SingaporeRoom = "double" | "single";
export type SingaporeLine = "line-1" | "line-2";

export const campaign: {
  deadline: string;
  soldOut: boolean;
  lines: Record<SingaporeLine, { number: string; display: string }>;
  prices: Record<SingaporeRoom, { early: number; normal: number; label: string }>;
};
export const earlyBirdEndsAt: Date;
export const formatNaira: (value: number) => string;
export const isEarlyBird: (now: Date) => boolean;
export const priceFor: (room: SingaporeRoom, now: Date) => number;
export const resolveLine: (storedLine: string | null, randomValue?: number) => SingaporeLine;
export const shouldShowMobileBar: (hasPassedHero: boolean, isFinalVisible: boolean) => boolean;
export const whatsappUrl: (options: { line: SingaporeLine; code: string; room?: SingaporeRoom; now: Date; soldOut?: boolean }) => string;
