import json, pathlib
p = pathlib.Path("package.json")
j = json.loads(p.read_text())
j["scripts"]["start"] = "node index.js"
p.write_text(json.dumps(j, indent=2))
print("done")
