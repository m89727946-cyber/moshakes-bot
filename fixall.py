import pathlib, re
p = pathlib.Path("index.js")
t = p.read_text()

# 1 - الاسم بالظبط
t = re.sub(r'const BOT = .*', 'const BOT = "\\u200E*_\\U0001D42C\\U0001D43F \\U0001D43C\\U0001D440\\U0001D44A\\U0001D43B\\U0001D434\\U0001D43A\\U0001D43C\\U0001D44A\\U0001D453_*"', t)

# 2 - نصلح اي جملة مشفرة طويلة غلط ونبدلها بجملة صح: "الامر شغال"
# اي D طويل اكتر من 60 حرف كان بيطلع متكسر
def clean(m):
    s = m.group(1)
    if len(s) > 60:
        return 'D("2KfZhNin2YXYsSDYtNi62KfZhA==")'
    return m.group(0)
t = re.sub(r'D\("([^"]+)"\)', clean, t)

# 3 - نضيف امر بروفايل بجد: يجيب صورتك واسمك ورقمك
old_profile = re.search(r'if\(key === E\("بروفايل"\).*?continue \}', t, flags=re.DOTALL)
# لو مش لاقيه بالعربي لانه مشفر، ندور على E("بروفايل") مشفر
if not old_profile:
    old_profile = re.search(r'if\(key === E\("2KjYsdmI2YHYp9mK2YQ="\).*?continue \}', t, flags=re.DOTALL)
new_profile = '''if(key === E("2KjYsdmI2YHYp9mK2YQ=") || key === E("2KjYp9mK2Yg=")) {
  let who = m.key.participant || jid
  let name = m.pushName || "EL MOSHAKES"
  let num = who.split("@")[0]
  let pic = ""
  try { pic = await sock.profilePictureUrl(who, "image") } catch(e) { pic = "" }
  let txt = BOT + "\\n----------------\\n" + D("2KjYsdmI2YHYp9mK2YQ=") + "\\n----------------\\n" + D("2KfZhNin2YXYsQ==") + " : " + name + "\\n" + D("2KfZhNix2KfYtNi52YU=") + " : " + num + "\\n" + D("2KfZhNio2YjYqg") + " : EL MOSHAKES"
  if(pic){ await sock.sendMessage(jid, { image: { url: pic }, caption: txt }, { quoted: m }) } else { await reply(txt) }
  continue
}'''
if old_profile:
    t = t.replace(old_profile.group(0), new_profile)
else:
    # لو ملقناش القديم، نضيفه قبل الرد العام
    t = t.replace('let all =', new_profile + '\nlet all =')

p.write_text(t)
print("اتعمل: اسم + بروفايل + تصليح الكلام")
