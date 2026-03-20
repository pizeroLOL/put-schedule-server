import { existsSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { configV1, cses, cw1, ci2 } from "../src/validator";

const SCHEMA_DIR = ".schema";

if (existsSync(SCHEMA_DIR)) {
  rmSync(SCHEMA_DIR, {
    recursive: true,
    force: true,
  });
}

mkdirSync(SCHEMA_DIR);

Object.entries({
  configV1,
  cses,
  cw1,
  ci2,
}).forEach(([k, v]) =>
  writeFileSync(
    join(SCHEMA_DIR, `${k}.json`),
    JSON.stringify(v.toJSONSchema({ target: "draft-07" })),
  ),
);
