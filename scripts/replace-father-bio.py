import subprocess, os, re

result = subprocess.run(['find', '/', '-name', 'family-tree.ts', '-type', 'f'], capture_output=True, text=True, timeout=10)
fpath = [p for p in result.stdout.strip().split('\n') if p and 'node_modules' not in p][0]
print("File:", fpath)

with open(fpath, 'r') as f:
    content = f.read()

# Find the father section marker
marker = "filho de Julio Cesar Pereira de Morais"
idx = content.find(marker)
if idx < 0:
    print("ERROR: marker not found")
    exit(1)

# Go back to find the start of this paragraph (the "É " before "filho de Julio")
# We need to find the "É " that starts this sentence
back_idx = content.rfind("É ", max(0, idx - 10), idx)
if back_idx < 0:
    back_idx = idx
print(f"Found father section starting at char {back_idx}")

# Now find where the bio string ends - find the closing quote
# The bio is a single-quoted string. Find the next unescaped single quote after the father section
# Actually, let's find everything from "É filho" to the end of the bio value (before the closing ')
# The bio ends with a single quote followed by comma: ',
# Let me find the closing of the bio string

# First, let's see what's around the father section
print("\n=== 200 chars before father section ===")
print(repr(content[max(0,back_idx-200):back_idx]))

print("\n=== Father section start (500 chars) ===")
print(repr(content[back_idx:back_idx+500]))

# Find the end of the bio string - look for the pattern "',\n" after the father section
# The bio is enclosed in single quotes
end_search_start = back_idx
# Search for the closing quote of the bio
pos = back_idx
while pos < len(content):
    sq = content.find("'", pos + 1)
    if sq < 0:
        break
    # Check if this quote is the end of the bio (followed by comma or similar)
    if sq + 1 < len(content) and content[sq+1] == ',':
        bio_end = sq
        print(f"\n=== Bio ends at char {bio_end} ===")
        print(f"Last 200 chars of bio: {repr(content[max(back_idx, bio_end-200):bio_end])}")
        break
    pos = sq

# Now do the replacement
new_father_text = "É filho de Julio Cesar Pereira de Morais, fundador da Art e Som, empresa de som e eventos pioneira no Mato Grosso do Sul, empresa essa que chegou a ter mais de 100 funcionários em sua gestão, prestou serviço para prefeitura e governo do estado por mais de 15 anos e é detentora dos contratos da prefeitura até hoje. Mandou nas licitações da cidade por 30 anos e geriu a campanha de praticamente todos os prefeitos da cidade, fez som para artistas famosos no começo de carreira como Michel Teló, Luan Santana e etc.\\n\\nÉ figura influente e conhecida na política da cidade, atualmente atua no ramo Agropecuario e de Terraplanagem."

old_text = content[back_idx:bio_end]
print(f"\n=== OLD TEXT LENGTH: {len(old_text)} ===")
print(f"=== NEW TEXT LENGTH: {len(new_father_text)} ===")

new_content = content[:back_idx] + new_father_text + content[bio_end:]

with open(fpath, 'w') as f:
    f.write(new_content)

print("\nDONE - File updated successfully")
