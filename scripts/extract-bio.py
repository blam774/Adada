import os
import subprocess

# Find the file
result = subprocess.run(['find', '/', '-name', 'family-tree.ts', '-type', 'f'], capture_output=True, text=True, timeout=10)
print("Found files:", result.stdout.strip())

for fpath in result.stdout.strip().split('\n'):
    if fpath and os.path.exists(fpath):
        with open(fpath, 'r') as f:
            content = f.read()
        
        idx = content.find("Fez e ensinou o mercado")
        if idx >= 0:
            start = max(0, idx - 200)
            end = min(len(content), idx + 800)
            print("\n=== CONTEXT (repr) ===")
            print(repr(content[start:end]))
        else:
            print("Text 'Fez e ensinou o mercado' not found in", fpath)
