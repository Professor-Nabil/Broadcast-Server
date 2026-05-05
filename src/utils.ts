export interface BroadcastMessage {
  type: string;
  payload: string;
  timestamp: number;
}

export const createMessage = (
  type: string,
  payload: string,
): BroadcastMessage => ({
  type,
  payload,
  timestamp: Date.now(),
});

export const isValidMessage = (data: unknown): data is BroadcastMessage => {
  return (
    typeof data === "object" &&
    data !== null &&
    "type" in data &&
    "payload" in data &&
    "timestamp" in data
  );
};
