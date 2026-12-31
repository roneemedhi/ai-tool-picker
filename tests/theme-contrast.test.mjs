import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#1c2430", "#ffffff"],
  ["#1c2430", "#f1f5f9"],
  ["#475569", "#ffffff"],
  ["#475569", "#f1f5f9"],
  ["#ffffff", "#b63a14"],
  ["#b63a14", "#ffffff"],
  ["#eef2f7", "#12161d"],
  ["#eef2f7", "#171e28"],
  ["#c3cedb", "#12161d"],
  ["#c3cedb", "#171e28"],
  ["#2a0d03", "#ff7a52"],
  ["#ff7a52", "#12161d"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("ai-tool-picker theme contrast tests passed");
