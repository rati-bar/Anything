import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { child_id, minutes } = await request.json();

    if (!child_id || !minutes) {
      return Response.json(
        { error: "Child ID and minutes are required" },
        { status: 400 },
      );
    }

    // Check if usage for today already exists, if so update, else insert
    const [existing] = await sql`
      SELECT id, minutes_used FROM screen_time_usage
      WHERE child_id = ${child_id} AND usage_date = CURRENT_DATE
    `;

    if (existing) {
      const [updated] = await sql`
        UPDATE screen_time_usage
        SET minutes_used = minutes_used + ${minutes}
        WHERE id = ${existing.id}
        RETURNING *
      `;
      return Response.json(updated);
    } else {
      const [inserted] = await sql`
        INSERT INTO screen_time_usage (child_id, minutes_used)
        VALUES (${child_id}, ${minutes})
        RETURNING *
      `;
      return Response.json(inserted);
    }
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to log usage" }, { status: 500 });
  }
}
