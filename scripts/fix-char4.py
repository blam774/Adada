import os

filepath = '/vercel/share/v0-project/data/family-tree.ts'

with open(filepath, 'rb') as f:
    raw = f.read()

# Find the area around "ele j" to see what bytes are there
idx = raw.find(b'ele j')
if idx == -1:
    print("Could not find 'ele j' in file")
else:
    # Print 20 bytes around the match
    snippet = raw[idx:idx+30]
    print("Found at byte offset:", idx)
    print("Raw bytes:", snippet)
    print("Hex:", snippet.hex())
    for i, b in enumerate(snippet):
        print(f"  byte[{i}]: {b} (0x{b:02x}) = {chr(b) if 32 <= b < 127 else '?'}")
