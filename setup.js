const fs = require("fs")
let menu = fs.readFileSync("./menu.js","utf8")
if (!menu.includes("EL MOSHAKES")) {
  menu = menu.replace("`◇", "`*_𝑬𝑳 𝑴𝑶𝑺𝑯𝑨𝑲𝑬𝑺𓅓_*\n\n◇", 1)
}
if (!menu.includes(".مشاكس")) {
  menu = menu.replace("◇ أدوات ◇", "◇ ذكاء مشاكس ◇\n.مشاكس — كلم ذكاء مشاكس\n\n◇ أدوات ◇", 1)
}
fs.writeFileSync("./menu.js", menu)
let idx = fs.readFileSync("./index.js","utf8")
idx = idx.replace("if (text.length > 30) return", "if (text.length > 200) return")
if (!idx.includes("مشاكس")) {
  idx = idx.replace('if (text === "الاوامر")', `if (text.startsWith("مشاكس")) {
let q = text.replace("مشاكس","").trim() || "ازيك"
let ans = "😂 *مشاكس:*\\n\\nيا عم " + q + "؟ انا مشاكس بتاع EL MOSHAKES"
if (q.includes("ازيك")) ans = "😂 *مشاكس:*\\n\\nانا تمام يا وحش، انت اللي عامل ايه؟"
await sock.sendMessage(jid, { text: ans })
}
else if (text === "الاوامر")`)
}
fs.writeFileSync("./index.js", idx)
console.log("الاسم + القايمة + مشاكس ✅")
