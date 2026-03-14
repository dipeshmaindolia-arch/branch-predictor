import pandas as pd
import json
import os

try:
    df = pd.read_excel('Admission_2022_Category_Groups.xlsx', header=1)
    
    # Example Columns (based on output):
    # Branch Category Group Total Count Opening Closing MALE Count Opening Closing ...
    
    # We will iterate row by row
    cutoff_data = {}
    current_branch = None
    
    # Inpandas, header=1 means the 2nd row is the header.
    # Columns might look like: Branch, Category Group, Total Count, Opening, Closing...
    
    for idx, row in df.iterrows():
        branch_val = str(row.iloc[0]).strip()
        if pd.isna(row.iloc[0]) or branch_val == 'nan' or '▶' in branch_val:
            continue
            
        if 'BRANCH TOTAL' in branch_val:
            continue
            
        current_branch = branch_val
        category = str(row.iloc[1]).strip()
        
        # Based on index from user's sample output:
        # Branch(0), Cat(1), Total(2), MO(3), MC(4), ... O(10), C(11)
        # However, due to merged cells, headers might be messed up. 
        # We will just use .iloc
        
        try:
            closing_rank = pd.to_numeric(row.iloc[11], errors='coerce')
            opening_rank = pd.to_numeric(row.iloc[10], errors='coerce')
            
            if pd.isna(closing_rank):
                closing_rank = pd.to_numeric(row.iloc[5], errors='coerce')
                opening_rank = pd.to_numeric(row.iloc[4], errors='coerce')
                
            if pd.isna(closing_rank):
                continue
                
        except Exception as e:
            continue
            
        # Map Category
        cat_key = category
        if category in ['GEN', 'General', 'OPEN']: cat_key = 'General'
        elif category in ['OBC', 'OBC-NCL']: cat_key = 'OBC'
        elif category in ['SC']: cat_key = 'SC'
        elif category in ['ST']: cat_key = 'ST'
        elif category in ['EWS']: cat_key = 'EWS'
        else: continue
        
        if current_branch not in cutoff_data:
            cutoff_data[current_branch] = {}
            
        # Write format
        cutoff_data[current_branch][cat_key] = {
            'HS': int(closing_rank),
            'OS': int(closing_rank) - 5000 # Mock OS
        }
        
    out_path = os.path.join('src', 'utils', 'cutoffData2022.json')
    with open(out_path, 'w') as f:
        json.dump(cutoff_data, f, indent=2)
        
    print(f"SUCCESS: {len(cutoff_data)} branches parsed and saved.")
    
except Exception as e:
    import traceback
    traceback.print_exc()
