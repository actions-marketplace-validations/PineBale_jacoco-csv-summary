import { parse } from "csv-parse/sync";

export function parseCSV(rawContent) {
    return parse(rawContent, {
        columns: true,
        skipEmptyLines: true,
        skipRecordsWithEmptyValues: true
    });
}
