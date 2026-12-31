export async function previewGuard(directory: string) {
  const built = await Bun.build({
    entrypoints: ["pages/preview.ts"],
    target: "browser",
    format: "esm",
    minify: true,
  });
  if (!built.success || built.outputs.length !== 1)
    throw Error(built.logs.join("\n"));
  await Bun.write(directory + "/_worker.js", built.outputs[0]);
}
