import pathlib
p = pathlib.Path("index.js")
t = p.read_text()
# نفك تغليف الرسالة قبل ما نشوف الصورة
old = 'let imgCap2 = m.message?.imageMessage?.caption || ""'
new = '''let _msg = m.message?.ephemeralMessage?.message || m.message?.viewOnceMessage?.message || m.message?.viewOnceMessageV2?.message || m.message
let imgCap2 = _msg?.imageMessage?.caption || m.message?.imageMessage?.caption || ""
let _img = _msg?.imageMessage || m.message?.imageMessage'''
t = t.replace(old, new)
t = t.replace('if(m.message?.imageMessage && imgCap2.includes("حط"))', 'if(_img && imgCap2.includes("حط"))')
t = t.replace('downloadContentFromMessage(m.message.imageMessage', 'downloadContentFromMessage(_img')
# ونخلي باقي الكود يستخدم الرسالة المفكوكة للصور برضه
p.write_text(t)
print("اتفك التغليف")
