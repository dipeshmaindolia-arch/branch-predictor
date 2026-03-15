import * as xlsx from 'xlsx';
const filePath = 'd:\\Branch Predictor\\Admission_2022_Category_Groups.xlsx';
const workbook = xlsx.readFile(filePath);
const sheetName = workbook.SheetNames[0];
const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1 });
console.log(JSON.stringify(data.slice(0, 10), null, 2));
