import pandas as pd
try:
    df = pd.read_excel('d:/Branch Predictor/Admission_2022_Category_Groups.xlsx', header=1)
    comp_rows = df[df.iloc[:, 0].astype(str).str.contains('Computer Engineering', na=False)]
    with open('d:/Branch Predictor/comp_eng_raw.txt', 'w', encoding='utf-8') as f:
        f.write(comp_rows.to_string())
except Exception as e:
    with open('d:/Branch Predictor/err_py.txt', 'w') as f:
        f.write(str(e))
