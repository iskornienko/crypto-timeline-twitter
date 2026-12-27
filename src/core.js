export function analyze(input) {
  if (
    !Array.isArray(input) ||
    input.length < 2 ||
    input.some(
      (r) =>
        !Number.isSafeInteger(r.time) ||
        !Number.isFinite(new Date(r.time).getTime()) ||
        !Number.isFinite(r.close) ||
        !Number.isInteger(r.posts) ||
        r.posts < 0,
    )
  )
    throw Error("Use at least two time / close / posts rows");
  const rows = [...input].sort((a, b) => a.time - b.time);
  if (rows.some((r, i) => i && r.time === rows[i - 1].time))
    throw Error("Duplicate time");
  return { rows, total: rows.reduce((n, r) => n + r.posts, 0) };
}
