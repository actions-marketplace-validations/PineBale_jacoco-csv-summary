export function percentage(covered, missed) {
    const m = parseFloat(missed);
    const c = parseFloat(covered);
    if (m + c <= 0) {
        return "N/A";
    }
    return `${((c / (m + c)) * 100).toFixed(2).toString()}%`;
}
