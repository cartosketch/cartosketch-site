import { previewGuard } from "./guard";
import { cpSync, existsSync, rmSync } from "node:fs";

// Never add executable code to the production directory.
rmSync(".preview", { recursive: true, force: true });
cpSync("dist", ".preview", { recursive: true });
if (!existsSync("dist/_worker.js")) await previewGuard(".preview");
