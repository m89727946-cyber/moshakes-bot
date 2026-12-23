import pathlib
p = pathlib.Path("index.js")
t = p.read_text()
old = 'if(key === E("مشاكس")){'
new = '''if(key === E("مشاكس")){
  if(arg){
    try{
      let prompt = "انت مشاكس، واحد صاحبي مصري من كفر الشيخ، بتتكلم عامية مصرية، دمك خفيف، بترد باختصار زي صحاب الواتساب، مش بتقول انك ذكاء اصطناعي، مش بتكرر كلام اللي قدامك. صاحبك بيقول: " + arg
      let r = await fetch("https://text.pollinations.ai/" + encodeURIComponent(prompt))
      let txt = await r.text()
      await reply(head + txt.slice(0,1000))
    }catch(e){ await reply(head + "يا صاحبي، قولي تاني كده، مسمعتش") }
    continue
  }
  await reply(head + "نعم يا صاحبي، عايز اي؟")
  continue
}
if(key === E("مشاكس_OLD")){'''
t = t.replace(old, new)
p.write_text(t)
print("اتوصـل بالذكاء")
