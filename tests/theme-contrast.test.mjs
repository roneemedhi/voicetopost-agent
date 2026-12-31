import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#211338", "#f5f0ff"], ["#211338", "#ffffff"],
  ["#4c3a75", "#f5f0ff"], ["#4c3a75", "#ffffff"],
  ["#5b21b6", "#f5f0ff"], ["#5b21b6", "#ffffff"], ["#ffffff", "#5b21b6"],
  ["#f3efff", "#150b26"], ["#f3efff", "#24143d"],
  ["#d6c8ff", "#150b26"], ["#d6c8ff", "#24143d"],
  ["#c4b5fd", "#150b26"], ["#c4b5fd", "#24143d"], ["#150b26", "#c4b5fd"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("voicetopost-agent theme contrast tests passed");
