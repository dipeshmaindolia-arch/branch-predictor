import * as xlsx from 'xlsx';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

try {
  const filePath = path.join(__dirname, 'Admission_2022_Category_Groups.xlsx');
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { raw: false, header: 1 });

  const cutoffData = {};
  let currentBranch = '';

  for (let i = 2; i < data.length; i++) {
    const row = data[i];
    if (!row || row.length < 3) continue;
    
    const branchRaw = row[0];
    if (branchRaw && typeof branchRaw === 'string' && branchRaw.includes('▶')) {
      continue;
    }
    
    if (branchRaw && typeof branchRaw === 'string' && branchRaw.trim() !== '') {
      const branchName = branchRaw.trim();
      if (branchName.includes('BRANCH TOTAL')) continue;
      
      currentBranch = branchName;
      const category = row[1] ? String(row[1]).trim() : 'GEN';
      
      let closingRank = parseInt(row[11]);
      let openingRank = parseInt(row[10]);
      
      if (isNaN(closingRank)) {
         closingRank = parseInt(row[5]);
         openingRank = parseInt(row[4]);
      }
      
      if (isNaN(closingRank)) continue;
      
      if (!cutoffData[currentBranch]) {
        cutoffData[currentBranch] = {};
      }
      
      let catKey = category;
      if (category === 'GEN' || category === 'General' || category === 'OPEN') catKey = 'General';
      else if (category === 'OBC') catKey = 'OBC';
      else if (category === 'SC') catKey = 'SC';
      else if (category === 'ST') catKey = 'ST';
      else if (category === 'EWS') catKey = 'EWS';
      else continue; 
      
      cutoffData[currentBranch][catKey] = {
        HS: closingRank,
        OS: closingRank - 5000 
      };
    }
  }

  const outPath = path.join(__dirname, 'src/utils/cutoffData2022.json');
  fs.writeFileSync(outPath, JSON.stringify(cutoffData, null, 2));
  console.log('SUCCESS:', Object.keys(cutoffData).length);
} catch (e) {
  console.error("Parse Error:", e);
}
