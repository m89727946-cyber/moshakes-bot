import pathlib, re
p = pathlib.Path("index.js")
t = p.read_text()
t = re.sub(r'const BOT = .*', 'const BOT = "\\u200E*_\\U0001D42C\\U0001D43F \\U0001D43C\\U0001D440\\U0001D44A\\U0001D43B\\U0001D434\\U0001D43A\\U0001D43C\\U0001D44A_*"', t)
p.write_text(t)
print("done")
