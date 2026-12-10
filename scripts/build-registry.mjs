import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const registry = JSON.parse(readFileSync(join(root, "registry.json"), "utf8"))
const outDirs = process.argv.slice(2)
if (outDirs.length === 0) outDirs.push(join(root, "public/r"))

for (const item of registry.items) {
  const files = item.files.map((file) => ({
    path: file.target,
    type: file.type,
    target: file.target,
    content: readFileSync(join(root, file.path), "utf8"),
  }))
  const built = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    dependencies: item.dependencies,
    registryDependencies: item.registryDependencies,
    files,
  }
  const json = `${JSON.stringify(built, null, 2)}\n`
  for (const dir of outDirs) {
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, `${item.name}.json`), json)
  }
}

console.log(
  `wrote ${registry.items.length} registry items to ${outDirs.join(", ")}`,
)
