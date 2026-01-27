import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

/**
 * Exports exchange rate data to Excel.
 * Converts the data into a clean format suitable for Excel.
 *
 * @param {Array} data - The array of exchange rate objects
 * @param {string} fileName - Name of the Excel file (without extension)
 */
export const exportToExcel = (data, fileName) => {
  if (!data || data.length === 0) return;

  // 🔹 Map data to plain object for Excel
  const exportData = data.map((item) => ({
    "Base Currency": item.baseCurrency,
    "Quote Currency": item.targetCurrency,
    "Rate": item.rate,
    "Date": item.date ? new Date(item.date).toLocaleDateString() : "",
  }));

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "ExchangeRates");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const blob = new Blob([excelBuffer], {
    type: "application/octet-stream",
  });

  saveAs(blob, `${fileName}.xlsx`);
};
