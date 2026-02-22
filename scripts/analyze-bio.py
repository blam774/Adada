import os, sys

# The script execution env may have a different CWD
# Try to find the file
file_path = None
for base in [os.getcwd(), '/vercel/share/v0-project', '/home/user/project', '.', '/app', '/workspace', '/opt', '/vercel/path0', '/vercel/path1']:
    candidate = os.path.join(base, 'data', 'family-tree.ts')
    if os.path.isfile(candidate):
        file_path = candidate
        break

if not file_path:
    # Walk from multiple roots
    for search_root in [os.getcwd(), '/vercel', '/home', '/app', '/workspace', '/opt', '/tmp']:
        if not os.path.isdir(search_root):
            continue
        for root, dirs, files in os.walk(search_root):
            dirs[:] = [d for d in dirs if d != 'node_modules']
            for f in files:
                if f == 'family-tree.ts':
                    file_path = os.path.join(root, f)
                    break
            if file_path:
                break
        if file_path:
            break

if not file_path:
    print(f"CWD: {os.getcwd()}")
    print(f"CWD contents: {os.listdir(os.getcwd())}")
    print("ERROR: family-tree.ts not found!")
    sys.exit(1)

print(f"File: {file_path}")

with open(file_path, 'rb') as f:
    raw = f.read()

print(f"File size: {len(raw)} bytes")

# Decode as UTF-8 with errors='replace' to see replacement chars
text = raw.decode('utf-8', errors='replace')

# Count replacement characters
fffd_count = text.count('\ufffd')
print(f"U+FFFD count: {fffd_count}")

# Find all positions of replacement char
positions = [i for i, c in enumerate(text) if c == '\ufffd']
for pos in positions:
    start = max(0, pos - 30)
    end = min(len(text), pos + 30)
    print(f"\nU+FFFD at byte-decoded pos {pos}:")
    print(f"  Context: {repr(text[start:end])}")
    # Show raw bytes around this position
    # Find approximate byte position
    byte_pos = len(text[:pos].encode('utf-8', errors='replace'))
    bstart = max(0, byte_pos - 5)
    bend = min(len(raw), byte_pos + 5)
    print(f"  Raw bytes around pos: {raw[bstart:bend].hex(' ')}")

# Now search for specific text patterns from the screenshot
# Looking for text around "ele já tinha" and "mês" and "frente" and "emocional"
search_terms = ['ele j', 'frente', 'emocional', 'primeiro dep', 'R$ 1.000.000', 'R$ 300.000']
for term in search_terms:
    idx = text.find(term)
    if idx >= 0:
        start = max(0, idx - 20)
        end = min(len(text), idx + len(term) + 20)
        print(f"\nFound '{term}' at pos {idx}:")
        print(f"  Context: {repr(text[start:end])}")

# Find the paragraph about depression
dep_idx = text.find('depress')
if dep_idx >= 0:
    # Show 500 chars from this point
    print(f"\n=== Depression paragraph (pos {dep_idx}) ===")
    print(text[dep_idx:dep_idx+600])

# Find text around "Aegea" to see where to insert new sentence
aegea_idx = text.find('A Aegea Saneamento')
if aegea_idx >= 0:
    print(f"\n=== Around Aegea (pos {aegea_idx}) ===")
    print(repr(text[max(0,aegea_idx-200):aegea_idx+100]))

# Find "primeiros cargos" in bio
pc_idx = text.find('primeiros cargos')
if pc_idx >= 0:
    print(f"\n=== Around 'primeiros cargos' (pos {pc_idx}) ===")
    print(repr(text[pc_idx:pc_idx+200]))
