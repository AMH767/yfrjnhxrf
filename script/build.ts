import { build as viteBuild } from "vite";
import { rm } from "fs/promises";

async function buildAll() {
  console.log("Cleaning dist directory...");
  await rm("dist", { recursive: true, force: true });

  console.log("Building client...");
  await viteBuild();
  
  console.log("Build completed successfully.");
}

buildAll().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
