import pathlib
p = pathlib.Path("index.js")
t = p.read_text()
print("فيه كلمة image قبل؟", "imageMessage" in t)
# نحط الكود في اول اللوب مهما كان شكل الكود
if "حط_صورة" not in t:
    # نضيف المكتبات لو مش موجودة
    if "downloadContentFromMessage" not in t:
        t = t.replace('const pino = require("pino")', 'const pino = require("pino")\nconst { downloadContentFromMessage } = require("@whiskeysockets/baileys")\nconst fs = require("fs")')
    # نلاقي بداية اللوب ونحط الكود بعدها
    marker = "for (let m of messages){"
    code = marker + '''
let imgCap2 = m.message?.imageMessage?.caption || ""
if(m.message?.imageMessage && imgCap2.includes("حط")){
  try{
    let stream = await downloadContentFromMessage(m.message.imageMessage, "image")
    let buf = Buffer.from([])
    for await (let c of stream) buf = Buffer.concat([buf, c])
    fs.writeFileSync("menu.jpg", buf)
    await sock.sendMessage(m.key.remoteJid, { text: BOT + "\\nتم حفظ صورة القايمة" }, { quoted: m })
  }catch(e){ await sock.sendMessage(m.key.remoteJid, { text: "مشكلة في الحفظ: " + e.message }, { quoted: m }) }
  continue
}'''
    if marker in t:
        t = t.replace(marker, code)
        print("اتحط")
    else:
        print("مش لاقي اللوب")
    # نبدل رد اوامر يبعت صورة
    t = t.replace('await reply(menu())', 'if(fs.existsSync("menu.jpg")){ await sock.sendMessage(jid, { image: { url: "menu.jpg" }, caption: menu() }, { quoted: m }) } else { await reply(menu()) }')
    p.write_text(t)
else:
    print("موجود اصلا")
