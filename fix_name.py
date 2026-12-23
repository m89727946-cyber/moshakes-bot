import pathlib
p = pathlib.Path("index.js")
t = p.read_text()
t = t.replace("غيب_الصورة", "غير_الصورة")
p.write_text(t)
print("اتصلح - بقى غير_الصورة")
