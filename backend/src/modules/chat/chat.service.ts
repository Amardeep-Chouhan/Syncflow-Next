import { query } from "../../db/db.js";

export async function listChatUsers(currentUserId: number) {
  try {
    const result = await query(
      `
            SELECT 
              id,
              display_name,
              handle,
              avatar_url
            FROM users
            WHERE id <> $1
            ORDER BY COALESCE(display_name, handle, 'User') ASC
            `,
      [currentUserId]
    );

    return result.rows.map((row) => ({
      id: row.id as number,
      displayName: (row.display_name as string) ?? null,
      handle: (row.handle as string) ?? null,
      avatarUrl: (row.avatar_url as string) ?? null,
    }));
  } catch (err) {
    throw err;
  }
}

export async function listDirectMessages(params: {
  userId: number;
  otherUserId: number;
  limit: number;
}) {
  try {
    const { userId, otherUserId, limit } = params;
    const setLimit = Math.min(Math.max(limit || 50, 1), 200);

    const result = await query(
      `
            SELECT
              dm.id,
              dm.sender_user_id,
              dm.recipient_user_id,
              dm.body,
        













