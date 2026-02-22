path = '/vercel/share/v0-project/data/family-tree.ts'

with open(path, 'rb') as f:
    data = f.read()

# Find "ele j" 
idx = data.find(b'ele j')
if idx >= 0:
    # Find " tinha" after that
    end_idx = data.find(b' tinha', idx)
    if end_idx >= 0:
        broken = data[idx:end_idx]
        print(f"Broken bytes: {list(broken)}")
        print(f"Broken hex: {broken.hex()}")
        print(f"Broken repr: {broken}")
        
        # Replace everything between "ele j" and " tinha" with "ele ja"
        fixed = data[:idx] + b'ele ja' + data[end_idx:]
        
        with open(path, 'wb') as f:
            f.write(fixed)
        print("FIXED successfully!")
    else:
        print("Could not find ' tinha'")
else:
    print("Could not find 'ele j'")
