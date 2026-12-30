export const countdownTarget = "2027-01-01T00:00:00+09:00";

export type Greeting = {
  kind: "wave" | "bow";
  at: number;
};

export type CountdownPresence = {
  total: number;
  characters: { id: string; greeting?: Greeting }[];
};
