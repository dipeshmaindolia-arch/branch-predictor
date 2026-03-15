import * as xlsx from 'xlsx';
import fs from 'fs';
const filePath = 'd:\\Branch Predictor\\Admission_2022_Category_Groups.xlsx';
const workbook = xlsx.readFile(filePath);
const sheetName = workbook.SheetNames[0];
const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1 });
fs.writeFileSync('d:\\Branch Predictor\\excel_data_utf8.txt', JSON.stringify(data.slice(0, 100), null, 2), 'utf8');
console.log('Saved to excel_data_utf8.txt');
