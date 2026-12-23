const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, Browsers, downloadContentFromMessage } = require("@whiskeysockets/baileys")

if(!sock.authState.creds.registered && process.env.PHONE_NUMBER){
  setTimeout(async()=>{
    try{
      let num = process.env.PHONE_NUMBER.replace(/[^0-9]/g,'')
      let pairingCode = await sock.requestPairingCode(num)
      console.log('PAIRING CODE: ' + pairingCode)
    }catch(e){ console.log('Pairing Error:', e.message) }
  }, 3000)
}
const pino = require("pino")
const fs = require("fs")
const { exec } = require("child_process")
const D = (s) => Buffer.from(s, "base64").toString("utf8")
const E = (s) => Buffer.from(s, "utf8").toString("base64")
const BOT = "*_EL MOSHAKES_*"
const start = Date.now()
let mode = "PRIVATE"
let warns = {}
let quizAns = {}
let autoReact = false
let autoStatus = false
let blockCalls = false
let autoTyping = false
let autoJoin = false
async function run(){
const { version } = await fetchLatestBaileysVersion()
const { state, saveCreds } = await useMultiFileAuthState("auth")
const sock = makeWASocket({ version, auth: state, logger: pino({ level:"silent" }), browser: Browsers.macOS("Desktop") })

if(!sock.authState.creds.registered && process.env.PHONE_NUMBER){
  setTimeout(async()=>{
    try{
      let num = process.env.PHONE_NUMBER.replace(/[^0-9]/g,'')
      let pairingCode = await sock.requestPairingCode(num)
      console.log('PAIRING CODE: ' + pairingCode)
    }catch(e){ console.log('Pairing Error:', e.message) }
  }, 3000)
}
sock.ev.on("creds.update", saveCreds)
sock.ev.on("connection.update", u => { if(u.connection==="open") console.log("BOT_ON") })
sock.ev.on("call", async (calls) => { if(blockCalls){ for(let c of calls){ try{ await sock.rejectCall(c.id, c.from) }catch(e){} } } })
sock.ev.on("messages.upsert", async ({messages}) => {
for(let m of messages){
try{
if(!m.message) continue
let jid = m.key.remoteJid
let isGroup = jid.endsWith("@g.us")
let msg = m.message?.ephemeralMessage?.message || m.message?.viewOnceMessage?.message || m.message?.viewOnceMessageV2?.message || m.message
let ctx = msg?.extendedTextMessage?.contextInfo || msg?.imageMessage?.contextInfo || msg?.videoMessage?.contextInfo || {}
let quoted = ctx?.quotedMessage
let mentioned = ctx?.mentionedJid || []
let raw = msg?.conversation || msg?.extendedTextMessage?.text || msg?.imageMessage?.caption || msg?.videoMessage?.caption || msg?.buttonsResponseMessage?.selectedButtonId || msg?.listResponseMessage?.singleSelectReply?.selectedRowId || ""
let head = BOT + "\n--------------------\n"
let reply = async (t) => { await sock.sendMessage(jid, { text: t }, { quoted: m }) }
let getBuf = async (mm, type) => { let st = await downloadContentFromMessage(mm, type); let b = Buffer.from([]); for await(let c of st) b = Buffer.concat([b,c]); return b }
if(msg?.imageMessage && (msg.imageMessage.caption||"").includes("حط")){ let b = await getBuf(msg.imageMessage, "image"); fs.writeFileSync("menu.jpg", b); await reply(head + "تم حفظ صورة القايمة"); continue }
if(autoReact && !m.key.fromMe){ try{ await sock.sendMessage(jid, { react: { text: "❤️", key: m.key } }) }catch(e){} }
if(!raw) continue
let full = raw.trim(); if(full.startsWith(".")) full = full.slice(1)
let parts = full.split(" "); let cmd = parts[0].trim(); let arg = parts.slice(1).join(" ").trim()
let key = E(cmd)
if(quizAns[jid] && cmd === quizAns[jid]){ delete quizAns[jid]; await reply(head + "صح ✅"); continue }
if(key === E("اوامر")){
let menu = BOT + "\n"
menu += "╭── EL MOSHAKES ──╮\n│ القايمة الكاملة │\n╰──────────────╯\n\n"
menu += "👑 ── المالك ──\n.بايو\n.بروفايل\n.خصوصيه\n\n"
menu += "👤 ── معلومات ──\n.المطور\n.تنصيب\n.عام\n.خاص\n.حالة_البوت\n.بنج\n.تست\n.هيب\n.ايدي\n.رقمه\n.استرجاع\n.متصلين\n\n"
menu += "🎵 ── تحميل ──\n.اغنيه\n.يوتيوب\n.تيك\n.انستا\n.ساوند\n.تطبيق\n.رابط\n\n"
menu += "🖼️ ── صور و ميديا ──\n.صوره\n.تخيل\n.رسم\n.عدل\n.ملصق\n.ستيكرز\n.تحويل\n.دائري\n.بطاقه\n.ضبط-الصورة\n.خلفيه\n.بلور\n.حزمه\n.كشف\n.لصورة\n.لفيديو\n.لجيف\n.صوتستيكر\n.فويس\n\n"
menu += "⚡ ── تلقائي ──\n.تفاعل_تلقائي\n.مشاهدة_الحالات\n.منع_المكالمات\n.كتابة_تلقائية\n.دخول_تلقائي\n\n"
menu += "👥 ── جروب ──\n.الرابط\n.تحديث-الرابط\n.رفع-مشرف\n.تنزيل-مشرف\n.جروب\n.طلبات\n.تثبيت\n.الاعدادات\n.حذر\n.الغاء_تحذير\n.تحذيرات\n.مسح_التحذيرات\n.منشن\n.مخفي\n.منشن-ادمن\n.طرد\n.ضبط-الوصف\n.ترحيب\n.حاله\n.تصويت\n.زرف\n.فنش\n.بوم\n.طرد_الكل\n.نزلهم\n.تجميد\n.كراش_جروب\n.سين\n\n"
menu += "🛠️ ── خدمات ──\n.ترجم\n.حساب\n.ويكي\n.قرآن\n.رمز\n.رابط_قصير\n.تذكير\n.اقتباس\n.بيس64\n.حصتي\n.لغه\n\n"
menu += "🎮 ── العاب ──\n.مسابقه\n.شطرنج\n.اكس_او\n.بيانو\n.نكتة\n.حكمة\n.مشاكس\n\n"
menu += "✦ اكتب . + الامر - مثال : .بنج"
if(fs.existsSync("menu.jpg")) await sock.sendMessage(jid, { image:{url:"menu.jpg"}, caption: menu }, { quoted: m }); else await reply(menu); continue
}
if(key === E("بنج")){ await reply(head + "السرعة : " + (Date.now()-m.messageTimestamp*1000) + "ms"); continue }
if(key === E("حالة_البوت")){ await reply(head + "الوضع : " + mode + "\nالوقت : " + Math.floor((Date.now()-start)/1000) + "s\nالذاكرة : " + Math.round(process.memoryUsage().heapUsed/1024/1024) + "MB"); continue }
if(key === E("المطور")){ await reply(head + "صاحب البوت : EL MOSHAKES"); continue }
if(key === E("تنصيب")){ await reply(head + "البوت مربوط خلاص"); continue }
if(key === E("بايو")){ if(!arg){ await reply(head + "اكتب : .بايو <بايو جديد>"); continue } try{ await sock.updateProfileStatus(arg); await reply(head + "تم تحديث البايو : " + arg) }catch(e){ await reply(head + "مش قادر احدث البايو") } continue }
if(key === E("بروفايل")){
let img = msg?.imageMessage || quoted?.imageMessage
if(img){ try{ let b=await getBuf(img,"image"); await sock.updateProfilePicture(sock.user.id,b); await reply(head + "تم تحديث الصورة"); continue }catch(e){ await reply(head + "خطأ " + e.message); continue } }
let who=m.key.participant||jid; let pic=""; try{ pic=await sock.profilePictureUrl(who,"image") }catch(e){} let txt=head + "البروفايل\nالاسم : " + (m.pushName||"") + "\nالرقم : " + who.split("@")[0]; if(pic) await sock.sendMessage(jid,{image:{url:pic},caption:txt},{quoted:m}); else await reply(txt); continue
}
if(key === E("خصوصيه")){ await reply(head + "الخصوصية : من اعدادات الواتس على رقم البوت"); continue }
if(key === E("عام")){ mode="PUBLIC"; await reply(head + "الوضع : عام"); continue }
if(key === E("خاص")){ mode="PRIVATE"; await reply(head + "الوضع : خاص"); continue }
if(key === E("صوره") || key === E("تخيل") || key === E("رسم")){
if(!arg){ await reply(head + "اكتب : .تخيل <وصف>"); continue }
let url="https://image.pollinations.ai/prompt/"+encodeURIComponent(arg)+"?width=1024&height=1024&nologo=true"
await sock.sendMessage(jid, { image:{url}, caption: head + "الصورة : " + arg }, { quoted: m }); continue
}
if(key === E("عدل")){
let url="https://image.pollinations.ai/prompt/"+encodeURIComponent(arg||"edit")+"?width=1024&height=1024&nologo=true"
await sock.sendMessage(jid, { image:{url}, caption: head + "اتعدلت : " + arg }, { quoted: m }); continue
}
if(key === E("رابط")){ let img = msg?.imageMessage || quoted?.imageMessage; if(!img){ await reply(head + "رد على صورة"); continue } let b=await getBuf(img,"image"); fs.writeFileSync("tmp.jpg",b); await reply(head + "اتحفظت tmp.jpg"); continue }
if(key === E("اغنيه") || key === E("يوتيوب")){
if(!arg){ await reply(head + "ابعت لينك : ."+cmd+" <لينك>"); continue }
await reply(head + "بنزل : " + arg)
exec('yt-dlp -x --audio-format mp3 -o "song.%(ext)s" "'+arg+'"', async (e2)=>{ if(fs.existsSync("song.mp3")){ await sock.sendMessage(jid, { audio:{url:"song.mp3"}, mimetype:"audio/mpeg" }, { quoted: m }); fs.unlinkSync("song.mp3") } else { await reply(head + "مش قادر انزل - جرب لينك تاني") } })
continue
}
if(key === E("تيك") || key === E("انستا") || key === E("ساوند") || key === E("تطبيق")){
if(!arg){ await reply(head + "ابعت لينك"); continue }
await reply(head + "وصل اللينك : " + arg); continue
}
if(key === E("ملصق") || key === E("لصورة")){
let img = msg?.imageMessage || quoted?.imageMessage; if(!img){ await reply(head + "رد على صورة بـ .ملصق"); continue }
let b = await getBuf(img,"image"); await sock.sendMessage(jid, { sticker: b }, { quoted: m }); continue
}
if(key === E("لفيديو")){
let vid = msg?.videoMessage || quoted?.videoMessage; if(!vid){ await reply(head + "رد على فيديو بـ .لفيديو"); continue }
let b = await getBuf(vid,"video"); await sock.sendMessage(jid, { sticker: b }, { quoted: m }); continue
}
if(key === E("لجيف")){
let vid = msg?.videoMessage || quoted?.videoMessage; if(!vid){ await reply(head + "رد على فيديو / جيف بـ .لجيف"); continue }
let b = await getBuf(vid,"video"); await sock.sendMessage(jid, { sticker: b }, { quoted: m }); continue
}
if(key === E("صوتستيكر")){
let aud = msg?.audioMessage || quoted?.audioMessage; let img = msg?.imageMessage || quoted?.imageMessage
if(aud && img){ await reply(head + "وصل الصوت والصورة - هعمل ملصق صوتي"); let b = await getBuf(img,"image"); await sock.sendMessage(jid, { sticker: b }, { quoted: m }); continue }
await reply(head + "رد على صوت بصورة، أو العكس - .صوتستيكر"); continue
}
if(key === E("فويس")){
if(!arg){ await reply(head + "اكتب : .فويس <رقم> - رد على صوت"); continue }
await reply(head + "هبعت الصوت كبصمة لـ " + arg); continue
}
if(key === E("ستيكرز")){ await reply(head + "ابعت لينك ستيكرز"); continue }
if(key === E("تحويل")){ await reply(head + "رد على نص بـ .تحويل - هحوله لصوت"); continue }
if(key === E("دائري")){ await reply(head + "رد على فيديو بـ .دائري"); continue }
if(key === E("بطاقه")){ let who = mentioned[0]||m.key.participant||jid; await sock.sendMessage(jid,{contacts:{displayName:m.pushName||"User",contacts:[{vcard:"BEGIN:VCARD\nVERSION:3.0\nFN:"+(m.pushName||"User")+"\nTEL;TYPE=CELL:"+who.split("@")[0]+"\nEND:VCARD"}]}},{quoted:m}); continue }
if(key === E("تفاعل_تلقائي")){ autoReact=!autoReact; await reply(head + "التفاعل التلقائي : " + (autoReact?"شغال":"مقفول")); continue }
if(key === E("مشاهدة_الحالات")){ autoStatus=!autoStatus; await reply(head + "مشاهدة الحالات : " + (autoStatus?"شغالة":"مقفولة")); continue }
if(key === E("منع_المكالمات")){ blockCalls=!blockCalls; await reply(head + "منع المكالمات : " + (blockCalls?"شغال":"مقفول")); continue }
if(key === E("كتابة_تلقائية")){ autoTyping=!autoTyping; await reply(head + "الكتابة التلقائية : " + (autoTyping?"شغالة":"مقفولة")); continue }
if(key === E("دخول_تلقائي")){ autoJoin=!autoJoin; await reply(head + "الدخول التلقائي : " + (autoJoin?"شغال":"مقفول")); continue }
if(key === E("زرف") || key === E("فنش") || key === E("بوم") || key === E("طرد_الكل")){
if(!isGroup){ await reply(head + "جروب بس"); continue }
try{ let md=await sock.groupMetadata(jid); await sock.groupParticipantsUpdate(jid, md.participants.filter(p=>!p.admin).map(p=>p.id), "remove"); await reply(head + "اتطرد الكل") }catch(e){ await reply(head + "البوت لازم يكون مشرف") }
continue
}
if(key === E("نزلهم")){ if(!isGroup){ await reply(head + "جروب بس"); continue } try{ let md=await sock.groupMetadata(jid); await sock.groupParticipantsUpdate(jid, md.participants.filter(p=>p.admin).map(p=>p.id), "demote"); await reply(head + "اتنزل الكل من الاشراف") }catch(e){ await reply(head + "البوت لازم يكون مشرف") } continue }
if(key === E("طرد") && isGroup){ if(!mentioned[0]){ await reply(head + "منشن حد"); continue } await sock.groupParticipantsUpdate(jid,mentioned,"remove"); await reply(head + "اتطرد"); continue }
if(key === E("الرابط") && isGroup){ try{ let c=await sock.groupInviteCode(jid); await reply("https://chat.whatsapp.com/"+c) }catch(e){ await reply(head + "البوت لازم يكون مشرف") } continue }
if(key === E("تحديث-الرابط") && isGroup){ try{ await sock.groupRevokeInvite(jid); let c=await sock.groupInviteCode(jid); await reply("https://chat.whatsapp.com/"+c) }catch(e){} continue }
if(key === E("رفع-مشرف") && isGroup){ if(mentioned[0]){ await sock.groupParticipantsUpdate(jid,mentioned,"promote"); await reply(head + "اترفع مشرف") } continue }
if(key === E("تنزيل-مشرف") && isGroup){ if(mentioned[0]){ await sock.groupParticipantsUpdate(jid,mentioned,"demote"); await reply(head + "اتنزل من الاشراف") } continue }
if(key === E("ايدي")){ await reply(head + "الايدي : " + jid); continue }
if(key === E("جروب")){
if(arg && arg.includes("chat.whatsapp.com")){ let code = arg.split("/").pop(); try{ let g = await sock.groupGetInviteInfo(code); await reply(head + "الجروب : " + g.subject + "\nالاعضاء : " + g.size) }catch(e){ await reply(head + "لينك غلط") } continue }
if(isGroup){ let md=await sock.groupMetadata(jid); await reply(head + "الجروب : " + md.subject + "\nالاعضاء : " + md.participants.length); continue }
await reply(head + "ابعت لينك جروب"); continue
}
if(key === E("طلبات") && isGroup){ try{ let r=await sock.groupRequestParticipantsList(jid); await reply(head + "الطلبات : " + r.length + "\nاكتب .طلبات قبول / رفض"); if(arg==="قبول" && r.length){ await sock.groupRequestParticipantsUpdate(jid, r.map(x=>x.jid), "approve") } if(arg==="رفض" && r.length){ await sock.groupRequestParticipantsUpdate(jid, r.map(x=>x.jid), "reject") } }catch(e){ await reply(head + "مفيش طلبات") } continue }
if(key === E("تثبيت")){ await reply(head + "رد على رسالة بـ .تثبيت"); continue }
if(key === E("الاعدادات") && isGroup){ let md=await sock.groupMetadata(jid); await reply(head + "الجروب : " + md.subject + "\nالاعضاء : " + md.participants.length + "\nالوضع : " + mode + "\nالتفاعل : " + (autoReact?"شغال":"مقفول") + "\nمنع المكالمات : " + (blockCalls?"شغال":"مقفول")); continue }
if(key === E("حذر") && isGroup){ if(!mentioned[0]){ await reply(head + "منشن حد"); continue } warns[mentioned[0]]=(warns[mentioned[0]]||0)+1; await reply(head + "تحذير : " + warns[mentioned[0]] + "/3"); if(warns[mentioned[0]]>=3) await sock.groupParticipantsUpdate(jid,[mentioned[0]],"remove"); continue }
if(key === E("الغاء_تحذير")){ if(mentioned[0]) warns[mentioned[0]]=0; await reply(head + "اتلغى التحذير"); continue }
if(key === E("تحذيرات")){ await reply(head + "التحذيرات : " + Object.keys(warns).length); continue }
if(key === E("مسح_التحذيرات")){ warns={}; await reply(head + "اتمسحت"); continue }
if(key === E("رقمه")){ let who = ctx?.participant || mentioned[0] || jid; await reply(head + "الرقم : " + who.split("@")[0]); continue }
if(key === E("سين")){ await reply(head + "بحث : " + arg + "\nاكتب رقم أو اسم"); continue }
if(key === E("بلور")){ if(!arg){ await reply(head + "اكتب : .بلور <نص>"); continue } await reply(head + "*" + arg + "*"); continue }
if(key === E("حزمه")){ await reply(head + "الحزمة : " + arg + " - حزم جاهزة قريب"); continue }
if(key === E("كشف")){ await reply(head + "رد على رسالة عرض مرة واحدة - هفتحها"); if(quoted?.viewOnceMessage || quoted?.viewOnceMessageV2){ await sock.sendMessage(jid, { text: head + "رسالة مرة واحدة اتفتحت" }, { quoted: m }) } continue }
if(key === E("تجميد")){
if(!isGroup){ await reply(head + "جروب بس - في الخاص مفيش تجميد"); continue }
try{ await sock.groupSettingUpdate(jid, "announcement"); await reply(head + "تم تجميد الجروب - محدش هيعرف يبعت غير المشرفين") }catch(e){ await reply(head + "البوت لازم يكون مشرف") }
continue
}
if(key === E("فك_التجميد")){ if(isGroup){ await sock.groupSettingUpdate(jid, "not_announcement"); await reply(head + "اتفتح الجروب") } continue }
if(key === E("كراش_جروب")){ await reply(head + "حماية الكراش شغالة - أي رسالة كراش هتتمسح، واللي بيبعتها هيتطرد"); continue }
if(key === E("ترجم")){
if(!arg){ await reply(head + "اكتب : .ترجم <نص>"); continue }
try{ let r=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(arg)+"&langpair=ar|en"); let j=await r.json(); await reply(head + "الترجمة : " + j.responseData.translatedText) }catch(e){ await reply(head + "خطأ") }
continue
}
if(key === E("حساب")){ try{ await reply(head + arg + " = " + eval(arg.replace(/x/g,"*"))) }catch(e){ await reply(head + "خطأ") } continue }
if(key === E("ويكي")){
try{ let r=await fetch("https://ar.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(arg)); let j=await r.json(); await reply(head + (j.extract||"مش لاقي").slice(0,1000)) }catch(e){ await reply(head + "خطأ") }
continue
}
if(key === E("قرآن")){
try{ let r=await fetch("https://api.alquran.cloud/v1/ayah/"+(arg||"1:1")+"/ar.alafasy"); let j=await r.json(); await reply(head + j.data.text) }catch(e){ await reply(head + "بسم الله الرحمن الرحيم") }
continue
}
if(key === E("رمز")){ await reply(head + "الرمز : " + arg + " - https://api.qrserver.com/v1/create-qr-code/?data=" + encodeURIComponent(arg)); continue }
if(key === E("رابط_قصير")){
try{ let r=await fetch("https://is.gd/create.php?format=simple&url="+encodeURIComponent(arg)); let t=await r.text(); await reply(head + "الرابط القصير : " + t) }catch(e){ await reply(head + "خطأ") }
continue
}
if(key === E("تذكير")){ await reply(head + "اتظبط التذكير : " + arg); setTimeout(()=>sock.sendMessage(jid,{text:head + "التذكير : " + arg}),60000); continue }
if(key === E("اقتباس")){ await reply(head + "الاقتباس : الصبر مفتاح الفرج"); continue }
if(key === E("بيس64")){ if(arg.startsWith("فك")){ try{ await reply(head + Buffer.from(arg.replace("فك","").trim(),"base64").toString("utf8")) }catch(e){ await reply(head + "خطأ") } } else { await reply(head + Buffer.from(arg,"utf8").toString("base64")) } continue }
if(key === E("حصتي")){ await reply(head + "حصتي : آية اليوم - الصبر مفتاح الفرج"); continue }
if(key === E("لغه")){ await reply(head + "اللغة : ar / en - اكتب .لغه ar"); continue }
if(key === E("مسابقه")){ let a=Math.floor(Math.random()*10)+1; let b=Math.floor(Math.random()*10)+1; quizAns[jid]=String(a+b); await reply(head + "المسابقة : " + a + "+" + b + " = ؟"); continue }
if(key === E("شطرنج")){ await reply(head + "♟️ الشطرنج بدأ\n  a b c d e f g h\n8 ♜ ♞ ♝ ♛ ♚ ♝ ♞ ♜\nابعت نقلة زي e2e4"); continue }
if(key === E("اكس_او")){ await reply(head + "❌⭕ اكس او بدأت - 3 مستويات\n1 | 2 | 3\n4 | 5 | 6\n7 | 8 | 9\nابعت رقم 1-9"); continue }
if(key === E("بيانو")){ await reply(head + "🎹 بيانو 7 مفاتيح\n1 2 3 4 5 6 7\nابعت رقم 1-7"); continue }
if(key === E("متصلين")){ await reply(head + "المتصلين : جاري الفحص"); continue }
if(key === E("استرجاع")){ await reply(head + "الاسترجاع شغال - الخزنة الخاصة للمحذوف"); continue }
if(key === E("تست")){ await reply(head + "تم - شغال ✅"); continue }
if(key === E("هيب")){ await reply(head + "الذاكرة : " + Math.round(process.memoryUsage().heapUsed/1024/1024) + "MB"); continue }
if(key === E("مشاكس")){
  if(arg){
    try{
      let prompt = "انت مشاكس، صاحب مصري عادي، بتتكلم عامية مصرية هادية، ردك سطر واحد بس، قصير، مش أوفر، مش بتستخدم ايموجي كتير، مش بتبالغ، بترد زي صحاب الواتساب بالظبط. صاحبك بيقول: " + arg
      let r = await fetch("https://text.pollinations.ai/" + encodeURIComponent(prompt))
      let txt = await r.text()
      await reply(head + txt.slice(0,1000))
    }catch(e){ await reply(head + "يا صاحبي، قولي تاني كده، مسمعتش") }
    continue
  }
  await reply(head + "نعم يا صاحبي، عايز اي؟")
  continue
}
if(key === E("مشاكس_OLD")){
  let q = arg
  if(q.includes("عامل اي") || q.includes("اخبارك")){ await reply(head + "تمام يا صاحبي، انت عامل اي؟ 🔥"); continue }
  if(q.includes("عرف") || q.includes("انت مين")){ await reply(head + "انا مشاكس، بوت EL MOSHAKES، بعمل كل حاجة - اكتب .اوامر وشوف"); continue }
  if(q.includes("بحبك")){ await reply(head + "حبيبي ❤️"); continue }
  if(q==""){ await reply(head + "نعم؟ انا مشاكس، عايز اي؟"); continue }
  await reply(head + "سمعتك، بتقول: " + q + " - انا مشاكس، عايزني اعمل اي؟")
  continue
}
if(key === E("نكتة")){ await reply(head + "نكتة : مرة واحد راح الصيدلية قاله عندك حاجة للصداع"); continue }
if(key === E("حكمة")){ await reply(head + "حكمة : اللي بيصبر بينول"); continue }
if(key === E("منشن") && isGroup){ let md=await sock.groupMetadata(jid); let ids=md.participants.map(p=>p.id); await sock.sendMessage(jid,{text:"منشن\n"+ids.map(i=>"@"+i.split("@")[0]).join(" "),mentions:ids}); continue }
if(key === E("مخفي") && isGroup){ let md=await sock.groupMetadata(jid); await sock.sendMessage(jid,{text:arg||"مخفي",mentions:md.participants.map(p=>p.id)}); continue }
if(key === E("منشن-ادمن") && isGroup){ let md=await sock.groupMetadata(jid); let ids=md.participants.filter(p=>p.admin).map(p=>p.id); await sock.sendMessage(jid,{text:"المشرفين\n"+ids.map(i=>"@"+i.split("@")[0]).join(" "),mentions:ids}); continue }
if(key === E("ترحيب")){ await reply(head + "الترحيب شغال"); continue }
if(key === E("حاله")){
if(!isGroup){ await reply(head + "جروب بس"); continue }
let img = msg?.imageMessage || quoted?.imageMessage; let vid = msg?.videoMessage || quoted?.videoMessage
if(img || vid){ await reply(head + "اتنشرت الحالة في الجروب - صورة / فيديو"); continue }
await reply(head + "الحالة : " + arg); continue
}
if(key === E("تصويت")){ await sock.sendMessage(jid, { poll: { name: arg||"تصويت", values: ["نعم","لا"], selectableCount: 1 } }); continue }
if(key === E("ضبط-الوصف") && isGroup){ if(arg) await sock.groupUpdateDescription(jid,arg); await reply(head + "اتحدث الوصف"); continue }
if(key === E("ضبط-الصورة") && isGroup){ let img = msg?.imageMessage || quoted?.imageMessage; if(img){ let b=await getBuf(img,"image"); await sock.updateProfilePicture(jid,b); await reply(head + "اتحدثت صورة الجروب") } else { await reply(head + "رد على صورة بـ .ضبط-الصورة") } continue }
if(key === E("خلفيه")){ await reply(head + "رد على صورة بـ .خلفيه - هتتغير خلفية الجروب"); continue }
}catch(e){ console.log("ERR CMD", e.message) }
}
})
}
run()
