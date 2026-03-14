import pandas as pd
import json
import os
import sys

try:
    df = pd.read_excel('Admission_2022_Category_Groups.xlsx', header=1)
    res = {}
    for idx, row in df.iterrows():
        b = str(row.iloc[0]).strip()
        if pd.isna(row.iloc[0]) or '▶' in b or 'TOTAL' in b.upper() or len(b) < 3:
            continue
            
        c = str(row.iloc[1]).strip()
        c_map = {'GEN': 'General', 'OBC': 'OBC', 'SC': 'SC', 'ST': 'ST', 'EWS': 'EWS'}
        if c not in c_map:
            continue
            
        cat = c_map[c]
        try:
            cr = pd.to_numeric(row.iloc[11], errors='coerce')
            if pd.isna(cr):
                cr = pd.to_numeric(row.iloc[5], errors='coerce')
            if pd.isna(cr):
                continue
                
            if b not in res:
                res[b] = {}
            res[b][cat] = {'HS': int(cr), 'OS': int(cr) - 5000}
        except Exception as inner_e:
            continue

    out_path = os.path.join('src', 'utils', 'cutoffData2022.json')
    with open(out_path, 'w') as f:
        json.dump(res, f, indent=2)
    print(f"SUCCESS parsed {len(res)} branches")
except Exception as e:
    import traceback
    traceback.print_exc()
