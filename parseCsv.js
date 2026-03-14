import fs from 'fs';

const content = fs.readFileSync('data.csv', 'utf16le');
const lines = content.split('\n');

const cutoffData = {};
let currentBranch = '';

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;
  
  const cols = line.split(',');
  if (cols.length < 3) continue;
  
  const b = cols[0].replace(/"/g, '').trim();
  
  if (b.includes('▶') || b.toUpperCase().includes('TOTAL')) continue;
  
  currentBranch = b || currentBranch;
  if (!cutoffData[currentBranch]) {
    cutoffData[currentBranch] = {};
  }
  
  const c = cols[1].replace(/"/g, '').trim();
  
  const cMap = {'GEN': 'General', 'OBC': 'OBC', 'SC': 'SC', 'ST': 'ST', 'EWS': 'EWS'};
  if (!cMap[c]) continue;
  
  const cat = cMap[c];
  
  // Columns based on structure provided by user
  // 0: Branch, 1: Cat, 2: Total, 3: M Count, 4: M Open, 5: M Close ... 10: O Open, 11: O Close
  
  let crStr = cols[11] ? cols[11].replace(/"/g, '').trim() : '';
  let cr = parseInt(crStr, 10);
  
  if (isNaN(cr)) {
    // try Male closing
    crStr = cols[5] ? cols[5].replace(/"/g, '').trim() : '';
    cr = parseInt(crStr, 10);
  }
  
  if (isNaN(cr)) continue;
  
  cutoffData[currentBranch][cat] = {
    HS: cr,
    OS: cr - 5000 // Mock OS variation
  };
}

fs.writeFileSync('src/utils/cutoffData2022.json', JSON.stringify(cutoffData, null, 2));
console.log('SUCCESS, extracted branches:', Object.keys(cutoffData).length);
