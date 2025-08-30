export type Player = { id: number; name: string };
export type HistoryEntry = {
    text: string;
    meaning?: string;
    playerIdx: number;
    playerName: string;
};
