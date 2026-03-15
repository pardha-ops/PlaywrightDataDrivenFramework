import { parse } from "csv-parse/sync";
import * as fs from "fs";
import * as path from "path";

/**
 * Reads a CSV file from src/data/ and returns typed array of objects.
 * First row is treated as column headers.
 * cast:true auto-converts "true"→boolean, "123"→number.
 *
 * @param fileName - filename only e.g. "login.data.csv"
 */
export function readCsv<T>(fileName: string): T[] {
  const filePath = path.join(__dirname, "..", "data", fileName);
  const fileContent = fs.readFileSync(filePath, "utf-8");

  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    cast: true,
  });

  return records as T[];
}
