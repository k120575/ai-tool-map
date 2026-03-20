export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const { city, age_range, occupation, ai_tools, daily_usage } = body;

    // Validate
    if (!city || !age_range || !occupation || !ai_tools || !daily_usage) {
      return Response.json({ error: '所有欄位皆為必填' }, { status: 400 });
    }

    if (!Array.isArray(ai_tools) || ai_tools.length === 0) {
      return Response.json({ error: '請至少選擇一個 AI 工具' }, { status: 400 });
    }

    const id = crypto.randomUUID();
    const toolsJson = JSON.stringify([...ai_tools].sort());

    await env.DB.prepare(
      `INSERT INTO submissions (id, city, age_range, occupation, ai_tools, daily_usage)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
      .bind(id, city, age_range, occupation, toolsJson, daily_usage)
      .run();

    return Response.json({ success: true, id });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
