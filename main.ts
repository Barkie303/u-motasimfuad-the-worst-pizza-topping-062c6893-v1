// The Worst Pizza Topping — make.fun entry v1.
// One line, one terrible topping, straight into entry.txt — no filler, no second draft.

const LINE =
  "Our new pizza is topped with melted candy corn — it's the only topping that makes the cheese file for divorce.";

const outDir = Deno.env.get("MAKEFUN_OUTPUT_DIR") ?? "/output";
await Deno.mkdir(outDir, { recursive: true });
await Deno.writeTextFile(`${outDir}/entry.txt`, LINE);
