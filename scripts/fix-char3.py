import os
import glob

# Try to find the file
for root, dirs, files in os.walk('/vercel'):
    for f in files:
        if f == 'family-tree.ts':
            full = os.path.join(root, f)
            print(f"Found: {full}")

# Also check current dir
print(f"CWD: {os.getcwd()}")
print(f"Files in cwd: {os.listdir('.')}")

# Try relative
rel_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'family-tree.ts')
print(f"Relative path: {rel_path}")
print(f"Exists: {os.path.exists(rel_path)}")

if os.path.exists(rel_path):
    with open(rel_path, 'rb') as f:
        data = f.read()
    
    idx = data.find(b'ele j')
    if idx >= 0:
        end_idx = data.find(b' tinha', idx)
        if end_idx >= 0:
            broken = data[idx:end_idx]
            print(f"Broken bytes: {list(broken)}")
            print(f"Broken repr: {broken}")
            
            fixed = data[:idx] + b'ele ja' + data[end_idx:]
            
            with open(rel_path, 'wb') as f:
                f.write(fixed)
            print("FIXED successfully!")
        else:
            print("Could not find ' tinha'")
    else:
        print("Could not find 'ele j'")
