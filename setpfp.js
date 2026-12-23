const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, Browsers } = require("@whiskeysockets/baileys")
const pino = require("pino")
const fs = require("fs")
async function run() {
if (!fs.existsSync("./pfp.jpg")) { console.log("مفيش صورة اسمها pfp.jpg"); return }
const { version } = await fetchLatestBaileysVersion()
const { state, saveCreds } = await useMultiFileAuthState("auth")
const sock = makeWASocket({ version, auth: state, logger: pino({ level: "silent" }), browser: Browsers.macOS("Desktop") })
sock.ev.on("creds.update", saveCreds)
sock.ev.on("connection.update", async (u) => {
if (u.connection === "open") {
console.log("متصل...")
const img = fs.readFileSync("./pfp.jpg")
await sock.updateProfilePicture(sock.user.id, img)
console.log("تم الصورة اتحطت")
process.exit(0)
}
})
}
run()
