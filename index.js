const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, Browsers } = require("@whiskeysockets/baileys")
const pino = require("pino")
async function start(){
  const { state, saveCreds } = await useMultiFileAuthState("auth")
  const { version } = await fetchLatestBaileysVersion()
  const sock = makeWASocket({ version, auth: state, logger: pino({level:"silent"}), browser: Browsers.ubuntu("Chrome") })
  sock.ev.on("creds.update", saveCreds)
  if(!state.creds.registered && process.env.PHONE_NUMBER){
    setTimeout(async()=>{
      try{
        let num = process.env.PHONE_NUMBER.replace(/[^0-9]/g,'')
        let code = await sock.requestPairingCode(num)
        console.log("PAIRING CODE: " + code)
      }catch(e){ console.log("Pairing Error:", e.message) }
    }, 3000)
  }
  sock.ev.on("connection.update", (u)=>{
    if(u.connection==="open") console.log("CONNECTED ✅")
  })
}
start()
