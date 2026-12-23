import pathlib
p = pathlib.Path("index.js")
t = p.read_text()
old_start = t.find('if(key === E("اوامر")){')
old_end = t.find('if(key === E("بنج"))')
new_menu = '''if(key === E("اوامر")){
let menu = BOT + "\\n"
menu += "╭─── • ✦ • ───╮\\n"
menu += "│  EL MOSHAKES  │\\n"
menu += "╰─── • ✦ • ───╯\\n"
menu += "┌─ 👤 معلومات ─┐\\n"
menu += "│ .بروفايل - .بايو - .المطور │\\n"
menu += "│ .حالة_البوت - .بنج - .تست │\\n"
menu += "└─────────────┘\\n"
menu += "┌─ 🎵 تحميل ─┐\\n"
menu += "│ .اغنيه - .يوتيوب - .تيك │\\n"
menu += "│ .انستا - .ساوند - .تطبيق │\\n"
menu += "└─────────────┘\\n"
menu += "┌─ 🖼️ صور ─┐\\n"
menu += "│ .تخيل - .صوره - .رسم - .عدل │\\n"
menu += "│ .ملصق - .رابط - .بلور │\\n"
menu += "└─────────────┘\\n"
menu += "┌─ 👥 جروب ─┐\\n"
menu += "│ .طرد - .منشن - .مخفي │\\n"
menu += "│ .الرابط - .رفع-مشرف - .حذر │\\n"
menu += "│ .جروب - .طلبات - .تصويت │\\n"
menu += "└─────────────┘\\n"
menu += "┌─ 🎮 العاب و خدمات ─┐\\n"
menu += "│ .مسابقه - .شطرنج - .اكس_او │\\n"
menu += "│ .بيانو - .ترجم - .حساب │\\n"
menu += "│ .ويكي - .قرآن - .نكتة - .حكمة │\\n"
menu += "└─────────────┘\\n"
menu += "✦ اكتب . + الامر ✦\\n"
menu += "مثال : .بنج"
if(fs.existsSync("menu.jpg")) await sock.sendMessage(jid, { image:{url:"menu.jpg"}, caption: menu }, { quoted: m }); else await reply(menu); continue
}
'''
t = t[:old_start] + new_menu + t[old_end:]
p.write_text(t)
print("اتغير شكل القايمة")
