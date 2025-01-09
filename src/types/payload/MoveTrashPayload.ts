export interface MoveTrashPayload {
  id: string;
  body: { deleted: boolean };
}
