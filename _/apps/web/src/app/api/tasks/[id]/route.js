import sql from "@/app/api/utils/sql";

export async function PATCH(request, { params: { id } }) {
  try {
    const body = await request.json();
    const { title, minutes_reward, is_active } = body;

    const [updatedTask] = await sql`
      UPDATE tasks 
      SET 
        title = COALESCE(${title}, title),
        minutes_reward = COALESCE(${minutes_reward}, minutes_reward),
        is_active = COALESCE(${is_active}, is_active)
      WHERE id = ${id}
      RETURNING *
    `;

    if (!updatedTask) {
      return Response.json({ error: "Task not found" }, { status: 404 });
    }

    return Response.json(updatedTask);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to update task" }, { status: 500 });
  }
}

export async function DELETE(request, { params: { id } }) {
  try {
    await sql`DELETE FROM tasks WHERE id = ${id}`;
    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to delete task" }, { status: 500 });
  }
}
