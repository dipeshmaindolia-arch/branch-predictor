import * as xlsx from 'xlsx';
import fs from 'fs';
try {
  const workbook = xlsx.readFile('d:/Branch Predictor/Admission_2022_Category_Groups.xlsx');
  const data = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { header: 1 });
  fs.writeFileSync('d:/Branch Predictor/excel_dump.txt', JSON.stringify(data.slice(0, 50), null, 2), 'utf8');
} catch (e) {
  fs.writeFileSync('d:/Branch Predictor/error.txt', e.stack, 'utf8');
}
