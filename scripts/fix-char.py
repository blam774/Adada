import os, glob

# Find the file
for root, dirs, files in os.walk('/'):
    for f in files:
        if f == 'family-tree.ts':
            path = os.path.join(root, f)
            print(f"Found: {path}")

            with open(path, 'rb') as file:
                data = file.read()
            
            # Find "ele j" and show surrounding bytes
            idx = data.find(b'ele j')
            if idx >= 0:
                chunk = data[idx:idx+30]
                print(f"Raw bytes: {chunk}")
                print(f"Hex: {chunk.hex()}")
                
                # Try to decode and show
                try:
                    print(f"UTF-8 decode: {chunk.decode('utf-8')}")
                except:
                    print("UTF-8 decode failed, trying latin-1")
                    print(f"Latin-1 decode: {chunk.decode('latin-1')}")
                
                # Fix: replace broken sequence with "ja"
                # Common broken patterns for "já":
                # UTF-8 for á is c3 a1
                # Double encoded could be c3 83 c2 a1
                fixed = data.replace(b'ele j\xc3\xa1\xcc\x81 tinha', b'ele ja tinha')
                if fixed == data:
                    fixed = data.replace(b'ele j\xc3\xa1\xc3\xa1 tinha', b'ele ja tinha')
                if fixed == data:
                    fixed = data.replace(b'ele j\xc3\x83\xc2\xa1 tinha', b'ele ja tinha')
                if fixed == data:
                    # Just replace any variation around "ele j...tinha"
                    start = data.find(b'ele j')
                    end = data.find(b' tinha mais', start)
                    if start >= 0 and end >= 0:
                        broken = data[start:end]
                        print(f"Broken section hex: {broken.hex()}")
                        print(f"Broken section bytes: {broken}")
                        fixed = data[:start] + b'ele ja' + data[end:]
                
                if fixed != data:
                    with open(path, 'wb') as file:
                        file.write(fixed)
                    print("FIXED!")
                else:
                    print("Could not find pattern to fix")
