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
















