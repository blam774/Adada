import subprocess
result = subprocess.run(['find', '/', '-name', 'family-tree.ts', '-type', 'f'], capture_output=True, text=True, timeout=5)
print("Found files:", result.stdout.strip())
paths = result.stdout.strip().split('\n')
file_path = paths[0] if paths[0] else 'data/family-tree.ts'
print("Using:", file_path)

with open(file_path, 'rb') as f:
    raw = f.read()

text = raw.decode('utf-8')

# Known good Portuguese chars (accented)
good_chars = set('àáâãäéêëíîïóôõöúûüçÀÁÂÃÄÉÊËÍÎÏÓÔÕÖÚÛÜÇ')

# Find suspicious characters
print(f"File size: {len(raw)} bytes, {len(text)} chars")

suspicious = []
for i, ch in enumerate(text):
    code = ord(ch)
    # Look for replacement chars, zero-width chars, combining chars, or other oddities
    if code == 0xFFFD:  # replacement character
        suspicious.append((i, ch, hex(code), text[max(0,i-20):i+20]))
    elif 0x0080 <= code <= 0x00BF:  # C1 control / latin supplement oddities
        suspicious.append((i, ch, hex(code), text[max(0,i-20):i+20]))
    elif code in (0x200B, 0x200C, 0x200D, 0xFEFF, 0x00AD):  # zero-width, BOM, soft hyphen
        suspicious.append((i, ch, hex(code), text[max(0,i-20):i+20]))
    elif 0xD800 <= code <= 0xDFFF:  # surrogates
        suspicious.append((i, ch, hex(code), text[max(0,i-20):i+20]))

print(f"\nFound {len(suspicious)} suspicious characters:")
for pos, ch, code, context in suspicious:
    # Show bytes around this position
    byte_repr = repr(ch.encode('utf-8'))
    print(f"  Position {pos}: char={repr(ch)} code={code} bytes={byte_repr}")
    print(f"    Context: ...{repr(context)}...")
    print()

# Also look for common mojibake patterns
# e.g. Ã¡ = á, Ã£ = ã, etc. (double-encoded UTF-8)
mojibake_patterns = ['Ã¡', 'Ã£', 'Ã©', 'Ãª', 'Ã­', 'Ã³', 'Ãµ', 'Ã§', 'Ã¢', 'Ãº', 'Ã€', 'Ã‰']
print("\nChecking for mojibake patterns:")
for pat in mojibake_patterns:
    if pat in text:
        idx = text.index(pat)
        print(f"  Found '{pat}' at position {idx}: ...{repr(text[max(0,idx-10):idx+20])}...")

# Search for the specific text from the screenshot
# "ele já tinha" - the já appears broken
print("\nSearching for 'j' followed by unusual chars:")
for i, ch in enumerate(text):
    if ch == 'j' and i+1 < len(text):
        next_ch = text[i+1]
        code = ord(next_ch)
        if code > 127 and next_ch not in good_chars and next_ch != 'á':
            print(f"  Position {i}: j + {repr(next_ch)} (code={hex(code)})")
            print(f"    Context: ...{repr(text[max(0,i-15):i+25])}...")

# Also check for multi-byte sequences that might be problematic
print("\nAll non-ASCII chars used in file:")
non_ascii = {}
for ch in text:
    if ord(ch) > 127:
        if ch not in non_ascii:
            non_ascii[ch] = 0
        non_ascii[ch] += 1

for ch, count in sorted(non_ascii.items(), key=lambda x: ord(x[0])):
    print(f"  {repr(ch)} (U+{ord(ch):04X}) x{count}")
