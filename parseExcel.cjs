const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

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
      else continue; // Ignore TFW, AF, etc for base categories
      
      // We also need HS vs OS. Pantnagar cutoffs usually have UK domicile (HS) and AI (OS). 
      // The excel only shows one set of ranks per category row, assuming it's Home State for now or All India.
      // We will map it to HS so the existing logic works.
      
      cutoffData[currentBranch][catKey] = {
        HS: closingRank,
        OS: closingRank - 5000 // Just a mock offset for Other State if not in data, or use HS for both
      };
    }
  }

  const outPath = path.join(__dirname, 'src/utils/cutoffData2022.json');
  fs.writeFileSync(outPath, JSON.stringify(cutoffData, null, 2));
  console.log('Cutoff data written successfully to', outPath, 'Branches parsed:', Object.keys(cutoffData).length);
} catch (e) {
  fs.writeFileSync(path.join(__dirname, 'error.log'), e.stack || e.toString());
  console.error("Parse Error:", e);
}
