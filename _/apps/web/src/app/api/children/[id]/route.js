import sql from "@/app/api/utils/sql";

export async function GET(request, { params }) {
  const { id } = params;
  try {
    const [child] = await sql`
      SELECT 
        c.*,
        COALESCE(
          (SELECT SUM(t.minutes_reward) 
           FROM task_completions tc 
           JOIN tasks t ON tc.task_id = t.id 
           WHERE tc.child_id = c.id 
           AND tc.status = 'approved' 
           AND tc.approved_at::date = (CURRENT_DATE - INTERVAL '1 day')::date),
          0
        ) as dynamic_limit,
        COALESCE(
          (SELECT SUM(minutes_used) 
           FROM screen_time_usage 
           WHERE child_id = c.id 
           AND usage_date = CURRENT_DATE),
          0
        ) as minutes_used_today
      FROM children c
      WHERE c.id = ${id}
    `;

    if (!child) {
      return Response.json({ error: "Child not found" }, { status: 404 });
    }

    const history = await sql`
      SELECT usage_date, minutes_used
      FROM screen_time_usage
      WHERE child_id = ${id}
      ORDER BY usage_date DESC
      LIMIT 7
    `;

    const processedChild = {
      ...child,
      daily_limit_minutes:
        child.dynamic_limit > 0
          ? child.dynamic_limit
          : child.daily_limit_minutes,
    };

    return Response.json({ ...processedChild, history });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to fetch child details" },
      { status: 500 },
    );
  }
}

export async function PATCH(request, { params }) {
  const { id } = params;
  try {
    const { daily_limit_minutes, name } = await request.json();

    const [updatedChild] = await sql`
      UPDATE children
      SET 
        daily_limit_minutes = COALESCE(${daily_limit_minutes}, daily_limit_minutes),
        name = COALESCE(${name}, name)
      WHERE id = ${id}
      RETURNING *
    `;

    return Response.json(updatedChild);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to update child" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const { id } = params;
  try {
    await sql`DELETE FROM children WHERE id = ${id}`;
    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to delete child" }, { status: 500 });
  }
}
