import os

# Try multiple paths
paths_to_try = [
    'data/family-tree.ts',
    './data/family-tree.ts',
    os.path.join(os.getcwd(), 'data', 'family-tree.ts'),
]

cwd = os.getcwd()
print(f"CWD: {cwd}")

# List directories at CWD
try:
    entries = os.listdir(cwd)
    print(f"CWD entries: {entries[:20]}")
except:
    print("Cannot list CWD")

# Check if data dir exists
data_dir = os.path.join(cwd, 'data')
if os.path.isdir(data_dir):
    print(f"Data dir contents: {os.listdir(data_dir)}")
else:
    print("No data dir at CWD")

file_path = None
for p in paths_to_try:
    if os.path.isfile(p):
        file_path = p
        break

if not file_path:
    print("Trying to find file with os.walk...")
    for root, dirs, files in os.walk(cwd):
        if 'node_modules' in root:
            continue
        for f in files:
            if f == 'family-tree.ts':
                file_path = os.path.join(root, f)
                break
        if file_path:
            break

if not file_path:
    print("File not found!")
else:
    print(f"Using: {file_path}")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    print(f"File length: {len(content)} chars")
    
    # Find replacement characters
    count = content.count('\ufffd')
    print(f"\nFound {count} U+FFFD replacement characters")
    
    for i, ch in enumerate(content):
        if ch == '\ufffd':
            start = max(0, i-40)
            end = min(len(content), i+40)
            print(f"\nAt pos {i}:")
            print(f"  Context: ...{content[start:end]}...")
            print(f"  Before: {repr(content[max(0,i-15):i])}")
            print(f"  After:  {repr(content[i+1:i+16])}")
    
    # Find suspicious chars (non-standard unicode)
    suspicious = []
    for i, ch in enumerate(content):
        code = ord(ch)
        # Skip normal ASCII, common accented chars, newlines, etc.
        if code < 128:
            continue
        # Check for combining characters, zero-width chars, etc.
        if code in (0x200B, 0x200C, 0x200D, 0x200E, 0x200F, 0xFEFF, 0xFFFD):
            start = max(0, i-20)
            end = min(len(content), i+20)
            suspicious.append((i, ch, code, content[start:end]))
    
    if suspicious:
        print(f"\nFound {len(suspicious)} suspicious characters:")
        for pos, ch, code, ctx in suspicious:
            print(f"  Pos {pos}: U+{code:04X} ({repr(ch)}) context: ...{ctx}...")
    
    # Extract bio text and print a portion
    bio_start = content.find("bio: 'João Pedro")
    if bio_start >= 0:
        bio_end = content.find("',\n    location:", bio_start)
        bio = content[bio_start:bio_end]
        print(f"\nBio length: {len(bio)} chars")
        
        # Print in chunks to see all content
        chunk = 500
        for j in range(0, min(len(bio), 8000), chunk):
            print(f"\n--- Chunk {j}-{j+chunk} ---")
            print(bio[j:j+chunk])
