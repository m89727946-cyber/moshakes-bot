import pathlib
p = pathlib.Path("index.js")
t = p.read_text()
old = 'if(key === E("مشاكس")){ await reply(head + "انا مشاكس"); continue }'
new = '''if(key === E("مشاكس")){
  let q = arg
  if(q.includes("عامل اي") || q.includes("اخبارك")){ await reply(head + "تمام يا صاحبي، انت عامل اي؟ 🔥"); continue }
  if(q.includes("عرف") || q.includes("انت مين")){ await reply(head + "انا مشاكس، بوت EL MOSHAKES، بعمل كل حاجة - اكتب .اوامر وشوف"); continue }
  if(q.includes("بحبك")){ await reply(head + "حبيبي ❤️"); continue }
  if(q==""){ await reply(head + "نعم؟ انا مشاكس، عايز اي؟"); continue }
  await reply(head + "سمعتك، بتقول: " + q + " - انا مشاكس، عايزني اعمل اي؟")
  continue
}'''
t = t.replace(old, new)
p.write_text(t)
print("اتظبط")
