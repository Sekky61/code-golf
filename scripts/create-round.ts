import { constants } from "node:fs";
import { access, copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const rootDir = path.resolve(import.meta.dir, "..");
const templatePath = path.join(rootDir, "src", "round_1.ts");

main().catch((error) => {
  console.error(`Error: ${getErrorMessage(error)}`);
  process.exitCode = 1;
});

async function main() {
  const rawFileName = ask("New file name (inside src/, without .ts):");
  const rawFunctionName = ask("Function name:");

  const fileName = normalizeFileName(rawFileName);
  const functionName = normalizeFunctionName(rawFunctionName);
  const targetPath = path.join(rootDir, "src", `${fileName}.ts`);

  await access(templatePath, constants.F_OK);

  try {
    await access(targetPath, constants.F_OK);
    throw new Error(`Target file already exists: src/${fileName}.ts`);
  } catch (error) {
    if (getErrorCode(error) !== "ENOENT") {
      throw error;
    }
  }

  await mkdir(path.dirname(targetPath), { recursive: true });
  await copyFile(templatePath, targetPath);

  const content = await readFile(targetPath, "utf8");
  const updatedContent = content.replace(/\bfibonacci\b/g, functionName);
  await writeFile(targetPath, updatedContent, "utf8");

  console.log(`Created src/${fileName}.ts from src/round_1.ts`);
}

function ask(question: string): string {
  const value = prompt(`${question} `);

  if (value === null) {
    throw new Error("Prompt cancelled.");
  }

  return value;
}

function normalizeFileName(value: string): string {
  const trimmed = value.trim().replace(/\.ts$/i, "");

  if (!trimmed) {
    throw new Error("File name is required.");
  }

  if (path.isAbsolute(trimmed) || trimmed.includes("..")) {
    throw new Error("Use a relative file name inside src/.");
  }

  if (!/^[A-Za-z0-9_\-/]+$/.test(trimmed)) {
    throw new Error("File name can only include letters, numbers, _, -, and /.");
  }

  return trimmed;
}

function normalizeFunctionName(value: string): string {
  const trimmed = value.trim();

  if (!trimmed) {
    throw new Error("Function name is required.");
  }

  if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(trimmed)) {
    throw new Error("Function name must be a valid JavaScript identifier.");
  }

  return trimmed;
}

function getErrorCode(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null || !("code" in error)) {
    return undefined;
  }

  return String((error as { code: unknown }).code);
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return String(error);
}
