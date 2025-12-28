import sql from "@/app/api/utils/sql";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const childId = searchParams.get("child_id");

  try {
    let tasks;
    if (childId) {
      tasks = await sql`
        SELECT t.*, 
               (SELECT status FROM task_completions tc 
                WHERE tc.task_id = t.id AND tc.child_id = ${childId} 
                AND tc.completed_at::date = CURRENT_DATE 
                ORDER BY tc.completed_at DESC LIMIT 1) as today_status,
               (SELECT id FROM task_completions tc 
                WHERE tc.task_id = t.id AND tc.child_id = ${childId} 
                AND tc.completed_at::date = CURRENT_DATE 
                ORDER BY tc.completed_at DESC LIMIT 1) as completion_id
        FROM tasks t
        WHERE t.child_id IS NULL OR t.child_id = ${childId}
        ORDER BY t.is_recurrent DESC, t.created_at DESC
      `;
    } else {
      tasks = await sql`SELECT * FROM tasks ORDER BY created_at DESC`;
    }
    return Response.json(tasks);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, minutes_reward, child_id, is_recurrent } =
      await request.json();
    const [task] = await sql`
      INSERT INTO tasks (title, minutes_reward, child_id, is_recurrent)
      VALUES (${title}, ${minutes_reward}, ${child_id}, ${is_recurrent || false})
      RETURNING *
    `;
    return Response.json(task);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to create task" }, { status: 500 });
  }
}
