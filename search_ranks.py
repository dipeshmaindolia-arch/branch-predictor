import pandas as pd
try:
    df = pd.read_excel('d:/Branch Predictor/Admission_2022_Category_Groups.xlsx', header=1)
    # Search for 65000 in the whole dataframe
    matches = df[df.apply(lambda row: row.astype(str).str.contains('65000', na=False).any(), axis=1)]
    with open('d:/Branch Predictor/search_65k.txt', 'w', encoding='utf-8') as f:
        f.write(matches.to_string())
    
    # Also search for 65037 precisely
    matches_exact = df[df.apply(lambda row: row.astype(str).str.contains('65037', na=False).any(), axis=1)]
    with open('d:/Branch Predictor/search_65037.txt', 'w', encoding='utf-8') as f:
        f.write(matches_exact.to_string())
except Exception as e:
    with open('d:/Branch Predictor/err_py_search.txt', 'w') as f:
        f.write(str(e))
