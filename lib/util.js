import { parse } from "csv-parse/sync";

export function parseCSV(rawContent) {
    return parse(rawContent, {
        columns: true,
        skipEmptyLines: true,
        skipRecordsWithEmptyValues: true
    });
}

export function calcPercentage(covered, missed) {
    const m = parseFloat(missed);
    const c = parseFloat(covered);
    if (m + c <= 0) {
        return "N/A";
    }
    return `${((c / (m + c)) * 100).toFixed(2).toString()}%`;
}
