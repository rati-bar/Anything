import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    const children = await sql`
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
      ORDER BY c.created_at DESC
    `;

    const processedChildren = children.map((child) => ({
      ...child,
      daily_limit_minutes:
        child.dynamic_limit > 0
          ? child.dynamic_limit
          : child.daily_limit_minutes,
    }));

    return Response.json(processedChildren);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to fetch children" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const { name, daily_limit_minutes, recurrentTasks } = await request.json();

    if (!name) {
      return Response.json({ error: "Name is required" }, { status: 400 });
    }

    const colors = ["#8E6FFF", "#FF6F61", "#4CAF50", "#FFB300", "#00BCD4"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const [newChild] = await sql`
      INSERT INTO children (name, daily_limit_minutes, avatar_color)
      VALUES (${name}, ${daily_limit_minutes || 0}, ${randomColor})
      RETURNING *
    `;

    // If there are recurrent tasks, insert them
    if (recurrentTasks && recurrentTasks.length > 0) {
      for (const task of recurrentTasks) {
        await sql`
          INSERT INTO tasks (child_id, title, minutes_reward, is_recurrent)
          VALUES (${newChild.id}, ${task.title}, ${task.minutes_reward}, true)
        `;
      }
    }

    return Response.json(newChild);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to create child" }, { status: 500 });
  }
}
