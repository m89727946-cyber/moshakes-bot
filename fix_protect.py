import pathlib
p = pathlib.Path("index.js")
t = p.read_text()
old = 'sock.ev.on("messages.upsert", async ({messages}) => {'
new = '''sock.ev.on("messages.upsert", async ({messages}) => {
for(let mm of messages){
let mmm = mm.message?.conversation || mm.message?.extendedTextMessage?.text || ""
// حماية ضد الكراش - لو رسالة طويلة جدا او رموز كتير
if(mmm && (mmm.length > 5000 || (mmm.match(/\\u200e|\\u200f|\\u202e/g)||[]).length > 100)){
try{ await sock.sendMessage(mm.key.remoteJid, { delete: mm.key }) }catch(e){}
console.log("BLOCKED CRASH MSG")
continue
}
}
'''
if old in t:
    t = t.replace(old, new)
    print("اتركبت الحماية")
p.write_text(t)
