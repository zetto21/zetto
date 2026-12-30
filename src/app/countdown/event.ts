export const countdownTarget = "2027-01-01T00:00:00+09:00";
export const countdownTitle = "우리, 자정에 봐요";
export const countdownDescription = "먼저 온 사람에게 손인사를. 2027년이 시작되면 폭죽 아래에서 서로에게 세배를.";

export type Greeting = {
  kind: "wave" | "bow";
  at: number;
};

export type CountdownPresence = {
  total: number;
  characters: { id: string; greeting?: Greeting }[];
};
