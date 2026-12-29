const fs = require("fs"),
  babel = require("@babel/core"),
  { Resvg } = require("@resvg/resvg-js");
const read = (p) => fs.readFileSync(p, "utf8");
const copy = (from, to) =>
  fs.copyFileSync("node_modules/" + from, "assets/" + to);
for (let mod of ["react", "react-dom"]) {
  copy(mod + "/umd/" + mod + ".production.min.js", mod + ".js");
  copy(mod + "/LICENSE", mod + "-LICENSE.txt");
}
for (let [family, weights] of [
  ["lora", [500]],
  ["source-sans-3", [400, 600]],
]) {
  for (let w of weights)
    copy(
      "@fontsource/" +
        family +
        "/files/" +
        family +
        "-latin-" +
        w +
        "-normal.woff2",
      family + "-" + w + ".woff2",
    );
  copy("@fontsource/" + family + "/LICENSE", family + "-LICENSE.txt");
}
for (let width of [192, 512])
  fs.writeFileSync(
    "icon-" + width + ".png",
    new Resvg(read("assets/mark.svg"), {
      fitTo: { mode: "width", value: width },
    })
      .render()
      .asPng(),
  );
const sources = [
  "passages",
  "readings",
  "model",
  "prayer",
  "journal",
  "rule",
  "app",
]
  .map((name) => read("src/" + name + ".jsx"))
  .join("\n");
fs.writeFileSync(
  "app.js",
  babel.transformSync(sources, { filename: "src/app.jsx", comments: false })
    .code + "\n",
);
const files = [
  "index.html",
  "manifest.json",
  "app.js",
  "styles.css",
  "icon-192.png",
  "icon-512.png",
  ...fs
    .readdirSync("assets")
    .filter((x) => !x.endsWith(".txt"))
    .sort()
    .map((x) => "assets/" + x),
];
const hash = require("crypto").createHash("sha256");
files
  .concat("src/worker.js")
  .forEach((f) => hash.update(f).update(fs.readFileSync(f)));
fs.writeFileSync(
  "sw.js",
  'const release="' +
    hash.digest("hex").slice(0, 18) +
    '", files=' +
    JSON.stringify(files) +
    ";\n" +
    read("src/worker.js"),
);
