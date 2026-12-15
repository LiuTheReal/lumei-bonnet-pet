const sheet = {"version":2,"source":"assets/spritesheet-extended.png","sha256":"4c3f4c23a2c58321a4113da551047329a6f1b192f357684f68d0f6ceac01386c","columns":8,"rows":11,"cellWidth":192,"cellHeight":208,"motions":[{"id":"idle","label":"待机","row":0,"frames":6},{"id":"running-right","label":"向右跑","row":1,"frames":8},{"id":"running-left","label":"向左跑","row":2,"frames":8},{"id":"waving","label":"挥手","row":3,"frames":4},{"id":"jumping","label":"跳跃","row":4,"frames":5},{"id":"failed","label":"受阻","row":5,"frames":8},{"id":"waiting","label":"等待","row":6,"frames":6},{"id":"running","label":"工作中","row":7,"frames":6},{"id":"review","label":"回顾","row":8,"frames":6}],"neutralLookFrame":{"row":0,"column":0},"lookDirections":[{"degrees":0.0,"row":9,"column":0},{"degrees":22.5,"row":9,"column":1},{"degrees":45.0,"row":9,"column":2},{"degrees":67.5,"row":9,"column":3},{"degrees":90.0,"row":9,"column":4},{"degrees":112.5,"row":9,"column":5},{"degrees":135.0,"row":9,"column":6},{"degrees":157.5,"row":9,"column":7},{"degrees":180.0,"row":10,"column":0},{"degrees":202.5,"row":10,"column":1},{"degrees":225.0,"row":10,"column":2},{"degrees":247.5,"row":10,"column":3},{"degrees":270.0,"row":10,"column":4},{"degrees":292.5,"row":10,"column":5},{"degrees":315.0,"row":10,"column":6},{"degrees":337.5,"row":10,"column":7}]};
const sprite = document.querySelector("#sprite");
const mode = document.querySelector("#mode");
const look = document.querySelector("#look");
const play = document.querySelector("#play");
sheet.motions.forEach((m, i) => mode.add(new Option(m.label, String(i))));
look.add(new Option("播放动作", ""));
sheet.lookDirections.forEach((d, i) => look.add(new Option(d.degrees + "°", String(i))));

let frame = 0;
let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
function render() {
  const m = sheet.motions[Number(mode.value)];
  const d = look.value === "" ? null : sheet.lookDirections[Number(look.value)];
  const row = d ? d.row : m.row;
  const col = d ? d.column : frame % m.frames;
  sprite.style.backgroundPosition = `${-col * sheet.cellWidth}px ${-row * sheet.cellHeight}px`;
  play.textContent = playing ? "暂停" : "播放";
  play.disabled = d !== null;
}
mode.addEventListener("change", () => { frame = 0; look.value = ""; render(); });
look.addEventListener("change", render);
play.addEventListener("click", () => { playing = !playing; render(); });
setInterval(() => {
  if (playing && look.value === "") {
    frame = (frame + 1) % sheet.motions[Number(mode.value)].frames;
    render();
  }
}, 125);
render();
