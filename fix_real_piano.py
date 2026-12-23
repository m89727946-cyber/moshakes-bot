import pathlib
p = pathlib.Path("index.js")
t = p.read_text()
# 1. نلقط دوسة الزرار
old1 = 'let raw = msg?.conversation || msg?.extendedTextMessage?.text || msg?.imageMessage?.caption || msg?.videoMessage?.caption || ""'
new1 = 'let raw = msg?.conversation || msg?.extendedTextMessage?.text || msg?.imageMessage?.caption || msg?.videoMessage?.caption || msg?.buttonsResponseMessage?.selectedButtonId || msg?.listResponseMessage?.singleSelectReply?.selectedRowId || ""'
t = t.replace(old1, new1)
# 2. لو داس على مفتاح بيانو - نشغله بصوت على طول
old2 = 'let num = raw.trim()'
new2 = '''let num = raw.trim()
if(raw.startsWith("piano_")){
  let idx = parseInt(raw.split("_")[1])
  let notes2 = ["دو","ري","مي","فا","صول","لا","سي"]
  let freqs2 = [261,293,329,349,392,440,493]
  let f2 = freqs2[idx]
  exec('ffmpeg -y -f lavfi -i "sine=frequency='+f2+':duration=1" -c:a libmp3lame piano.mp3', async (e2)=>{
    if(fs.existsSync("piano.mp3")){
      await sock.sendMessage(jid, { audio:{url:"piano.mp3"}, mimetype:"audio/mpeg", ptt:true }, { quoted: m })
      try{ fs.unlinkSync("piano.mp3") }catch(e){}
    }
  })
  continue
}'''
t = t.replace(old2, new2)
# 3. امر البيانو يبعت زراير حقيقية
old3 = 'if(key === E("بيانو")){ pianoOn[jid] = true;'
new3 = '''if(key === E("بيانو")){ pianoOn[jid] = true
  await sock.sendMessage(jid, { text: head + "🎹 دوس على أي مفتاح وهيعمل صوت على طول", buttons: [
    {buttonId:"piano_0", buttonText:{displayText:"دو 🎹"}, type:1},
    {buttonId:"piano_1", buttonText:{displayText:"ري 🎹"}, type:1},
    {buttonId:"piano_2", buttonText:{displayText:"مي 🎹"}, type:1},
    {buttonId:"piano_3", buttonText:{displayText:"فا 🎹"}, type:1},
    {buttonId:"piano_4", buttonText:{displayText:"صول 🎹"}, type:1},
    {buttonId:"piano_5", buttonText:{displayText:"لا 🎹"}, type:1},
    {buttonId:"piano_6", buttonText:{displayText:"سي 🎹"}, type:1},
  ], headerType: 1 }, { quoted: m })
  continue }
if(key === E("بيانو_OLD2")){ pianoOn[jid] = true;'''
t = t.replace(old3, new3)
p.write_text(t)
print("بيانو حقيقي اتعمل")
