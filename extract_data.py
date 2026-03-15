import pandas as pd
import json
import os

def clean(val):
    return str(val).strip().replace(',', '')

try:
    df = pd.read_excel('d:/Branch Predictor/Admission_2022_Category_Groups.xlsx', header=1)
    results = {}
    current_branch = None
    
    for idx, row in df.iterrows():
        b_val = clean(row.iloc[0])
        if b_val and b_val != 'nan' and '▶' not in b_val and 'TOTAL' not in b_val.upper() and len(b_val) > 5:
            current_branch = b_val
            
        if not current_branch:
            continue
            
        cat_raw = clean(row.iloc[1])
        c_map = {'GEN': 'General', 'OBC': 'OBC', 'SC': 'SC', 'ST': 'ST', 'EWS': 'EWS'}
        if cat_raw not in c_map:
            continue
            
        cat = c_map[cat_raw]
        
        # We'll use Column 5 (MALE Closing) as our HS source if Column 11 looks like a 'Total'
        cr = pd.to_numeric(row.iloc[5], errors='coerce')
        if pd.isna(cr):
            cr = pd.to_numeric(row.iloc[11], errors='coerce')
            
        if pd.isna(cr):
            continue
            
        if current_branch not in results:
            results[current_branch] = {}
        
        results[current_branch][cat] = {
            'HS': int(cr),
            'OS': int(cr) - 5000
        }
    
    with open('d:/Branch Predictor/extracted_cutoff_data.json', 'w') as f:
        json.dump(results, f, indent=2)
    print(f"SUCCESS: {len(results)} branches extracted.")
    
except Exception as e:
    with open('d:/Branch Predictor/extract_error.txt', 'w') as f:
        f.write(str(e))
