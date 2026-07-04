import * as XLSX from 'xlsx';
import * as path from 'path';

export interface ExcelRow {
  [key: string]: string | number | boolean;
}

export class ExcelReader {

  private workbook: XLSX.WorkBook;

  constructor(filePath: string) {
    const absolutePath = path.resolve(filePath);
    this.workbook = XLSX.readFile(absolutePath);
  }

  /**
   * Reads all rows from the given sheet where Execute = 'Y'
   */
  getExecutableRows(sheetName: string): ExcelRow[] {
    const sheet = this.workbook.Sheets[sheetName];
    if (!sheet) {
      throw new Error(`Sheet "${sheetName}" not found in workbook.`);
    }
    const allRows: ExcelRow[] = XLSX.utils.sheet_to_json(sheet, { defval: '' });
    return allRows.filter((row) => String(row['Execute']).trim().toUpperCase() === 'Y');
  }

  /**
   * Get all sheet names
   */
  getSheetNames(): string[] {
    return this.workbook.SheetNames;
  }

  /**
   * Get all rows without filtering
   */
  getAllRows(sheetName: string): ExcelRow[] {
    const sheet = this.workbook.Sheets[sheetName];
    if (!sheet) {
      throw new Error(`Sheet "${sheetName}" not found in workbook.`);
    }
    return XLSX.utils.sheet_to_json(sheet, { defval: '' });
  }
}
