// The World in One Day — make.fun news-image-20261203
// Copies the pre-drawn front-page image (entry.png) to the output
// directory as /output/entry.png, then verifies the copy byte for byte.
// Node 22 standard library only; no network, no dependencies.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");
  if (!existsSync(source)) {
    throw new Error(`entry.png not found next to main.ts: ${source}`);
  }

  const bytes = readFileSync(source);
  if (bytes.length > 1048576) {
    throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
  }
  if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error("entry.png does not start with the PNG signature");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
  }

  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "out");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.png");
  copyFileSync(source, target);

  const written = readFileSync(target);
  const onDisk = statSync(target);
  if (onDisk.size !== bytes.length) {
    throw new Error(
      `verification failed: output is ${onDisk.size} bytes, expected ${bytes.length}`,
    );
  }
  if (!written.equals(bytes)) {
    throw new Error("verification failed: output bytes differ from entry.png");
  }
  console.log(
    `wrote ${target} (${written.length} bytes, ${width}x${height}, sha256 ${sha256(written)})`,
  );
}

main();
