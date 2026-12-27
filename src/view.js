export function controls(el, run) {
  el.innerHTML =
    "<label>Inspect <input type=range min=0 value=99999 max=99999></label><b></b>";
  el.oninput = run;
}
export function display(main, tools, { rows, total }) {
  const slider = tools.querySelector("input");
  slider.max = rows.length - 1;
  const index = slider.valueAsNumber,
    row = rows[index];
  tools.querySelector("b").textContent =
    new Date(row.time).toISOString().slice(0, 16).replace("T", " ") +
    " UTC  /  " +
    row.close.toFixed(2) +
    "  /  " +
    row.posts +
    " posts";
  const c = document.createElement("canvas");
  c.width = 1500;
  c.height = 475;
  main.replaceChildren(c);
  const ctx = c.getContext("2d");
  const max = rows.reduce((m, r) => Math.max(r.close, m), -Infinity),
    min = rows.reduce((m, r) => Math.min(m, r.close), Infinity);
  const x = (t) =>
    10 + (1480 * (t - rows[0].time)) / (rows.at(-1).time - rows[0].time);
  ctx.strokeStyle = getComputedStyle(main).color;
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let n = 0; n <= 4; n++) {
    const y = 25 + (235 * n) / 4;
    ctx.moveTo(10, y);
    ctx.lineTo(1490, y);
  }
  ctx.stroke();
  ctx.restore();
  ctx.beginPath();
  ctx.lineWidth = 4;
  rows.forEach((r) =>
    ctx.lineTo(x(r.time), 260 - (235 * (r.close - min)) / (max - min || 1)),
  );
  ctx.stroke();
  ctx.fillStyle = getComputedStyle(main).getPropertyValue("--accent");
  const peak = rows.reduce((m, r) => Math.max(m, r.posts), 1);
  for (const r of rows)
    ctx.fillRect(
      x(r.time),
      425,
      Math.max(1, 950 / rows.length),
      (-145 * r.posts) / peak,
    );
  ctx.fillRect(x(row.time), 0, 2, 430);
  ctx.save();
  ctx.fillStyle = getComputedStyle(main).color;
  ctx.font = "22px monospace";
  for (let n = 0; n <= 4; n++) {
    const row = rows[Math.round((n * (rows.length - 1)) / 4)];
    ctx.textAlign = n === 0 ? "left" : n === 4 ? "right" : "center";
    ctx.fillText(
      new Date(row.time).toISOString().slice(5, 10),
      x(row.time),
      460,
    );
  }
  ctx.restore();
  c.onpointerdown = (e) => {
    slider.value = Math.round((e.offsetX / c.clientWidth) * (rows.length - 1));
    slider.dispatchEvent(new Event("input", { bubbles: true }));
  };
  return (
    "Line · close " +
    min.toFixed(2) +
    " – " +
    max.toFixed(2) +
    "   /   Bars · " +
    total +
    " archived posts, peak " +
    peak +
    " per interval"
  );
}
