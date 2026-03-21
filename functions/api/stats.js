export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const type = url.searchParams.get('type');

  try {
    switch (type) {
      case 'total':
        return await getTotalCount(env.DB);
      case 'city_counts':
        return await getCityCounts(env.DB);
      case 'top_tools':
        return await getTopTools(env.DB, url.searchParams);
      case 'city_detail':
        return await getCityDetail(env.DB, url.searchParams);
      default:
        return Response.json({ error: 'Invalid type parameter' }, { status: 400 });
    }
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const type = url.searchParams.get('type');

  if (type === 'twins') {
    try {
      const { tools, occupation } = await request.json();
      return await getTwinCount(env.DB, tools, occupation);
    } catch (err) {
      return Response.json({ error: err.message }, { status: 500 });
    }
  }

  return Response.json({ error: 'Invalid type' }, { status: 400 });
}

async function getTotalCount(db) {
  const result = await db
    .prepare('SELECT COUNT(*) as count FROM submissions')
    .first();
  return Response.json({ count: result.count });
}

async function getCityCounts(db) {
  const { results } = await db
    .prepare('SELECT city, COUNT(*) as count FROM submissions GROUP BY city')
    .all();

  const counts = {};
  for (const row of results) {
    counts[row.city] = row.count;
  }
  return Response.json(counts);
}

async function getTopTools(db, params) {
  const occupation = params.get('occupation');
  const limit = parseInt(params.get('limit') || '5', 10);

  let query = `
    SELECT tool.value as tool_name, COUNT(*) as count
    FROM submissions, json_each(submissions.ai_tools) as tool
  `;
  const bindings = [];

  if (occupation) {
    query += ' WHERE occupation = ?';
    bindings.push(occupation);
  }

  query += ' GROUP BY tool.value ORDER BY count DESC LIMIT ?';
  bindings.push(limit);

  const { results } = await db.prepare(query).bind(...bindings).all();

  // Calculate percentage
  let totalQuery = 'SELECT COUNT(*) as total FROM submissions';
  if (occupation) {
    totalQuery += ' WHERE occupation = ?';
    const totalResult = await db.prepare(totalQuery).bind(occupation).first();
    results.forEach((r) => {
      r.percentage = Math.round((r.count / totalResult.total) * 100);
    });
  } else {
    const totalResult = await db.prepare(totalQuery).first();
    results.forEach((r) => {
      r.percentage = Math.round((r.count / totalResult.total) * 100);
    });
  }

  return Response.json(results);
}

async function getTwinCount(db, tools, occupation) {
  if (!tools || !Array.isArray(tools) || tools.length === 0) {
    return Response.json({ count: 0 });
  }

  // Normalize tool set for comparison: sorted JSON string
  const toolsSorted = JSON.stringify([...tools].sort());

  const result = await db
    .prepare(
      `SELECT COUNT(*) as count FROM submissions
       WHERE occupation = ? AND ai_tools = ?`,
    )
    .bind(occupation, toolsSorted)
    .first();

  // Exclude self (the person who just submitted)
  return Response.json({ count: Math.max(0, result.count - 1) });
}

async function getCityDetail(db, params) {
  const city = params.get('city');
  const occupation = params.get('occupation');
  const ageRange = params.get('age_range');

  if (!city) {
    return Response.json({ error: 'city is required' }, { status: 400 });
  }

  let whereClause = 'WHERE city = ?';
  const bindings = [city];

  if (occupation) {
    whereClause += ' AND occupation = ?';
    bindings.push(occupation);
  }

  if (ageRange) {
    whereClause += ' AND age_range = ?';
    bindings.push(ageRange);
  }

  // Count
  const countResult = await db
    .prepare(`SELECT COUNT(*) as count FROM submissions ${whereClause}`)
    .bind(...bindings)
    .first();

  // Top tools
  const { results: topTools } = await db
    .prepare(
      `SELECT tool.value as tool_name, COUNT(*) as count
       FROM submissions, json_each(submissions.ai_tools) as tool
       ${whereClause}
       GROUP BY tool.value ORDER BY count DESC LIMIT 5`,
    )
    .bind(...bindings)
    .all();

  // Average daily usage
  const { results: usageRows } = await db
    .prepare(
      `SELECT daily_usage, COUNT(*) as count FROM submissions ${whereClause} GROUP BY daily_usage ORDER BY count DESC`,
    )
    .bind(...bindings)
    .all();

  const avgDailyUsage = usageRows.length > 0 ? usageRows[0].daily_usage : null;

  return Response.json({
    count: countResult.count,
    topTools,
    avgDailyUsage,
  });
}
