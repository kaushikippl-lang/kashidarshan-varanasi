const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const zlib = require("zlib");
const { DatabaseSync } = require("node:sqlite");

const PORT = process.env.PORT || 3000;
const ROOT_DIR = __dirname;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Mahadev@#$321";
const TOKEN_TTL_MS = 4 * 60 * 60 * 1000; // 4 Hours

// Optional Cloud Backup & Telegram Alert Env Vars (Set in Render Dashboard)
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || "";
const GITHUB_GIST_TOKEN = process.env.GITHUB_GIST_TOKEN || "";
const GITHUB_GIST_ID = process.env.GITHUB_GIST_ID || "";

// In-memory stores
const activeTokens = new Map();
const rateLimitMap = new Map();
const staticCache = new Map();
const sseClients = new Set();

const metrics = {
  startedAt: Date.now(),
  totalRequests: 0,
  cacheHits: 0,
  apiCalls: 0,
};

// --- DATABASE SETUP (node:sqlite + WAL Mode) ---
const db = new DatabaseSync(path.join(ROOT_DIR, "kashi.db"));

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = NORMAL;

  CREATE TABLE IF NOT EXISTS vlogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    creator TEXT NOT NULL,
    location TEXT NOT NULL,
    link TEXT,
    note TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS qa_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    text TEXT NOT NULL,
    likes INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS site_stats (
    key TEXT PRIMARY KEY,
    value INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    action TEXT NOT NULL,
    detail TEXT,
    ip TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  INSERT OR IGNORE INTO site_stats (key, value) VALUES ('visitors', 108);
`);

try {
  db.exec("ALTER TABLE qa_posts ADD COLUMN likes INTEGER DEFAULT 1;");
} catch {}

// --- PLACE METADATA FOR DYNAMIC WHATSAPP / SOCIAL LINK PREVIEWS ---
const PLACE_PREVIEWS = {
  "kashi-vishwanath": { title: "Shri Kashi Vishwanath Temple — Varanasi Jyotirlinga Guide", desc: "Darshan timings (4 AM – 11 PM), Gate 4 locker rules & Kashi Vishwanath Dham Corridor info." },
  "maa-annapurna": { title: "Maa Annapurna Temple — Kashi Vishwanath Gali, Varanasi", desc: "Darshan timings, Kanchan Darshan & free Annakshetra prasad guide in Varanasi." },
  "maa-vishalakshi": { title: "Maa Vishalakshi Temple (Shakti Peeth) — Near Meer Ghat", desc: "One of the 51 Shakti Peethas located near Meer Ghat & Vishwanath Gali, Varanasi." },
  "kaal-bhairav": { title: "Kaal Bhairav Temple (Kotwal of Kashi) — Varanasi", desc: "Guardian deity of Varanasi. Check darshan timings, Kala Dhaga ritual & rules." },
  "sankat-mochan": { title: "Sankat Mochan Hanuman Temple — Lanka, Varanasi", desc: "Historic Hanuman temple founded by Goswami Tulsidas. Timings & locker info." },
  "durga-kund": { title: "Durga Kund Temple — Historic Red Temple of Varanasi", desc: "18th-century Nagara-style Maa Durga shrine and sacred pond near Bhelupur." },
  "tulsi-manas": { title: "Tulsi Manas Mandir — Durgakund, Varanasi", desc: "White marble temple where Goswami Tulsidas composed Shri Ramcharitmanas." },
  "new-vishwanath-bhu": { title: "New Vishwanath Temple (Birla Temple) — BHU Campus", desc: "250-ft soaring white marble Shiva temple inside Banaras Hindu University." },
  "nepali-temple": { title: "Nepali Temple (Kathwala Mandir) — Lalita Ghat, Varanasi", desc: "Mini Pashupatinath pagoda temple with intricate Kathmandu wood & terracotta carvings." },
  "gauri-kedareshwar": { title: "Gauri Kedareshwar Temple — Kedar Ghat, Varanasi", desc: "Ancient Shiva shrine representing Kedarnath Jyotirlinga at Kedar Ghat." },
  "bharat-mata": { title: "Bharat Mata Temple — Mahatma Gandhi Kashi Vidyapith", desc: "Unique temple housing an undivided relief map of India carved in Makrana marble." },
  "mahamrityunjay": { title: "Mahamrityunjay Mahadev Temple — Daranagar, Varanasi", desc: "Ancient Shiva shrine with sacred healing well (Koop) near Kaal Bhairav." },
  "sankatha-devi": { title: "Maa Sankatha Devi Temple — Scindia Ghat, Varanasi", desc: "Historic shrine dedicated to Maa Sankatha & Navagraha near Sankatha Ghat." },
  "trilochan-mahadev": { title: "Trilochan Mahadev Temple — Machhodari, Varanasi", desc: "Ancient Swayambhu Shiva lingam mentioned in Skanda Purana near Trilochan Ghat." },
  "bindu-madhav": { title: "Bindu Madhav Temple — Panchganga Ghat, Varanasi", desc: "Principal Vaishnava temple of Kashi overlooking Panchganga Ghat." },
  "swarved-mahamandir": { title: "Swarved Mahamandir Dham — Umaraha, Varanasi", desc: "World's largest meditation center with 7-floor lotus dome & 4,000+ marble verses." },
  "markandey-mahadev": { title: "Markandey Mahadev Temple — Kaithi (Ganga-Gomti Sangam)", desc: "Sacred Shiva shrine at the confluence of Ganga & Gomti rivers (~28 km from Varanasi)." },
  "maa-shailputri": { title: "Maa Shailputri Temple — Varuna Bank, Varanasi", desc: "Ancient Navdurga first-form Shakti shrine famous for Navratri Pratipada darshan." },
  "maa-lalita-gauri": { title: "Maa Lalita Gauri Temple — Lalita Ghat, Varanasi", desc: "Sacred Navgauri shrine right beside Lalita Ghat & Kashi Vishwanath Corridor." },
  "maa-rajrajeshwari": { title: "Maa Rajarajeshwari Temple — Lalita Ghat Zone, Varanasi", desc: "Sacred Tripura Sundari / Srividya Shakti shrine near Kashi Vishwanath." },
  "maa-kali-kaalbhairav": { title: "Maa Kali Temple — Kaal Bhairav Zone, Varanasi", desc: "Historic Shakti shrine located beside Kaal Bhairav Temple in Ghasi Tola." },
  "ramnagar-durga-mandir": { title: "Ramnagar Durga Temple — Ramnagar, Varanasi", desc: "Intricately carved stone Durga temple and grand tank near Ramnagar Fort." },
  "maa-kalratri-temple": { title: "Maa Kalratri Temple — Kalika Gali, Varanasi", desc: "Navdurga seventh-form shrine famous for rose floral shringar near Vishwanath." },
  "maa-sheetla-temple": { title: "Maa Sheetla Temple — Dashashwamedh / Sheetla Ghat", desc: "Ancient goddess shrine beside Dashashwamedh Ghat in Varanasi." },
  "dashashwamedh": { title: "Dashashwamedh Ghat — Evening Ganga Aarti Guide", desc: "Main ghat of Varanasi famous for the grand 6:45 PM Sandhya Ganga Aarti." },
  "assi": { title: "Assi Ghat — Subah-e-Banaras Morning Aarti & Yoga", desc: "Southernmost main ghat famous for 5:30 AM Subah-e-Banaras, yoga & kulhad chai." },
  "manikarnika": { title: "Manikarnika Ghat — Sacred Moksha Ghat of Kashi", desc: "Ancient ghat of Varanasi; photography strictly prohibited out of respect." },
  "harishchandra": { title: "Harishchandra Ghat — Ancient Ghat of Varanasi", desc: "Historic ghat associated with Raja Harishchandra near Kedar Ghat." },
  "panchganga": { title: "Panchganga Ghat — Confluence of Five Sacred Rivers", desc: "Historic ghat below Bindu Madhav Temple, famous for Kartik Hazara Deepstambh." },
  "kedar-ghat": { title: "Kedar Ghat — Red & White Striped Ghat of Varanasi", desc: "Clean, serene ghat housing ancient Gauri Kedareshwar Temple." },
  "tulsi-ghat": { title: "Tulsi Ghat — Karmasthali of Goswami Tulsidas", desc: "Historic ghat where Tulsidas composed Ramcharitmanas & started Ramlila." },
  "chet-singh-ghat": { title: "Chet Singh Ghat & Fort — Shivala, Varanasi", desc: "Riverside fortress ghat witnessing the 1781 battle of Maharaja Chet Singh." },
  "darbhanga-ghat": { title: "Darbhanga Ghat — Royal Sandstone Palace Ghat", desc: "Iconic architectural ghat built by the royal family of Darbhanga." },
  "man-mandir-ghat": { title: "Man Mandir Ghat & Jantar Mantar Observatory", desc: "17th-century Rajput palace and rooftop astronomical observatory by Sawai Jai Singh." },
  "scindia-ghat": { title: "Scindia Ghat & Leaning Ratneshwar Mahadev Temple", desc: "Famous for the 9-degree leaning submerged Shiva temple beside Manikarnika." },
  "lalita-ghat": { title: "Lalita Ghat — Kashi Vishwanath Corridor Riverfront Gate", desc: "Direct riverfront entrance to Kashi Vishwanath Dham & Nepali Temple." },
  "namo-ghat": { title: "Namo Ghat — Modern Waterfront & Namaste Sculptures", desc: "Varanasi's newest model ghat with giant Surya Namaskar sculptures & parking." },
  "raj-ghat": { title: "Raj Ghat — Northern Historic Riverfront, Varanasi", desc: "Historic northern ghat near Malviya Bridge & Sant Ravidas Smarak." },
  "prayag-ghat": { title: "Prayag Ghat — Beside Dashashwamedh Ghat, Varanasi", desc: "Sacred bathing ghat symbolizing the confluence of Prayagraj in Kashi." },
  "rana-mahal-ghat": { title: "Rana Mahal Ghat — Udaipur Palace Ghat, Varanasi", desc: "17th-century Rajasthani architecture ghat built by the Maharana of Mewar." },
  "munshi-ghat": { title: "Munshi Ghat — Heritage Sandstone Ghat, Varanasi", desc: "Artistic 1812 riverside building adjacent to Darbhanga Ghat." },
  "ahilyabai-ghat": { title: "Ahilyabai Ghat — Built by Rani Ahilyabai Holkar", desc: "Historic ghat named after Maharani Ahilyabai Holkar near Dashashwamedh." },
  "narad-ghat": { title: "Narad Ghat — Ancient Ghat of Varanasi", desc: "Serene ghat housing Naradeshwar Mahadev between Chausathi & Pandey Ghat." },
  "chausathi-ghat": { title: "Chausathi Ghat — Chausath Yogini Temple, Varanasi", desc: "Ancient ghat famous for Chausath Yogini shrine & Chaitra Gulal Holi." },
  "janki-ghat": { title: "Janki Ghat — Peaceful Spiritual Ghat, Varanasi", desc: "Clean, serene ghat built in 1870 near Tulsi Ghat." },
  "jain-ghat": { title: "Jain Ghat — Bhadaini (Birthplace of Suparshvanatha)", desc: "Sacred ghat below historic Jain temples in Bhadaini, Varanasi." },
  "anandmayi-ghat": { title: "Anandmayi Ghat — Meditation & Ganga View, Varanasi", desc: "Peaceful ghat near Sri Anandamayi Ma Ashram in Bhadaini." },
  "trilochan-ghat": { title: "Trilochan Ghat — Pilpila Tirtha, Varanasi", desc: "Ancient northern ghat described in Skanda Purana's Kashi Khanda." },
  "adi-keshav-ghat": { title: "Adi Keshav Ghat — Ganga-Varuna Sangam (Adi Tirtha)", desc: "Oldest mythological ghat of Kashi at the confluence of Ganga & Varuna." },
  "bhadaini-ghat": { title: "Bhadaini Ghat — Sunrise & Calm Riverfront Walk", desc: "Quiet ancient ghat near Assi & Lolark Kund in southern Varanasi." },
  "prabhu-ghat": { title: "Prabhu Ghat — Serene Southern Ghat, Varanasi", desc: "Peaceful ghat ideal for sunrise meditation between Assi & Kedar Ghat." },
  "sarnath": { title: "Sarnath & Dhamek Stupa — Buddhist Heritage Guide", desc: "Where Lord Buddha delivered his first sermon (~10 km from Varanasi). Timings & fees." },
  "ramnagar": { title: "Ramnagar Fort & Royal Museum — Eastern Ganga Bank", desc: "18th-century Kashi Naresh sandstone fort, vintage cars & famous Ramnagar Lassi." },
  "chaukhandi-stupa": { title: "Chaukhandi Stupa — Sarnath, Varanasi", desc: "Gupta-period Buddhist stupa crowned with an octagonal Mughal tower." },
  "man-mahal-observatory": { title: "Man Mahal & Jantar Mantar — Varanasi Observatory", desc: "Historic Rajput palace with 1737 masonry astronomical instruments." },
  "bharat-kala-bhavan": { title: "Bharat Kala Bhavan Museum — BHU Campus, Varanasi", desc: "Premier museum of miniature paintings, Buddhist sculptures & Banarasi textiles." },
  "chunar-fort": { title: "Chunar Fort (चुनार का किला) — Ganga Riverbend Fortress", desc: "Historic Vindhya-spur fortress ~38 km from Varanasi overlooking the Ganga." },
};

// --- SECURITY, TELEGRAM ALERTS & AUTO CLOUD BACKUP ---
function getClientIP(req) {
  return (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown")
    .split(",")[0]
    .trim();
}

function logAudit(action, detail, req) {
  try {
    db.prepare("INSERT INTO audit_logs (action, detail, ip) VALUES (?, ?, ?)").run(
      action,
      detail || "",
      req ? getClientIP(req) : "system"
    );
    db.exec("DELETE FROM audit_logs WHERE id NOT IN (SELECT id FROM audit_logs ORDER BY id DESC LIMIT 100)");
  } catch {}
}

function verifyAdminPassword(input) {
  if (typeof input !== "string") return false;
  const hashA = crypto.createHash("sha256").update(input).digest();
  const hashB = crypto.createHash("sha256").update(ADMIN_PASSWORD).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function isAdmin(req) {
  const token = req.headers["x-admin-token"];
  if (!token || !activeTokens.has(token)) return false;
  if (Date.now() > activeTokens.get(token)) {
    activeTokens.delete(token);
    return false;
  }
  return true;
}

function cleanText(str, maxLen = 500) {
  if (typeof str !== "string") return "";
  return str
    .trim()
    .slice(0, maxLen)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isRateLimited(req, maxPerMin = 10) {
  const ip = getClientIP(req);
  const now = Date.now();
  const entry = rateLimitMap.get(ip) || { count: 0, start: now };

  if (now - entry.start > 60 * 1000) {
    rateLimitMap.set(ip, { count: 1, start: now });
    return false;
  }
  if (entry.count >= maxPerMin) return true;
  entry.count++;
  rateLimitMap.set(ip, entry);
  return false;
}

function getBackupPayload() {
  return {
    exportedAt: new Date().toISOString(),
    vlogs: db.prepare("SELECT * FROM vlogs ORDER BY id DESC").all(),
    qa_posts: db.prepare("SELECT * FROM qa_posts ORDER BY id DESC").all(),
    stats: db.prepare("SELECT * FROM site_stats").all(),
  };
}

// Send instant text alert via Telegram Bot API
async function sendTelegramAlert(text) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return false;
  try {
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Send JSON backup file directly to Telegram Chat (Zero-dependency multipart)
async function sendTelegramBackupFile(backupObj) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return false;
  try {
    const boundary = "----KashiBackupBoundary" + crypto.randomBytes(8).toString("hex");
    const jsonBuffer = Buffer.from(JSON.stringify(backupObj, null, 2), "utf8");
    const filename = `kashidarshan-backup-${new Date().toISOString().slice(0, 10)}.json`;

    const part1 = Buffer.from(
      `--${boundary}\r\nContent-Disposition: form-data; name="chat_id"\r\n\r\n${TELEGRAM_CHAT_ID}\r\n` +
      `--${boundary}\r\nContent-Disposition: form-data; name="caption"\r\n\r\n💾 Auto Cloud Backup (${backupObj.vlogs.length} Vlogs, ${backupObj.qa_posts.length} Q&A)\r\n` +
      `--${boundary}\r\nContent-Disposition: form-data; name="document"; filename="${filename}"\r\nContent-Type: application/json\r\n\r\n`,
      "utf8"
    );
    const part3 = Buffer.from(`\r\n--${boundary}--\r\n`, "utf8");
    const body = Buffer.concat([part1, jsonBuffer, part3]);

    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendDocument`, {
      method: "POST",
      headers: { "Content-Type": `multipart/form-data; boundary=${boundary}` },
      body,
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Sync backup to GitHub Gist (Used for automatic restore on Render redeploy)
async function syncBackupToGist(backupObj) {
  if (!GITHUB_GIST_TOKEN || !GITHUB_GIST_ID) return false;
  try {
    const res = await fetch(`https://api.github.com/gists/${GITHUB_GIST_ID}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${GITHUB_GIST_TOKEN}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "KashiDarshan-Server",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        files: {
          "kashidarshan-backup.json": {
            content: JSON.stringify(backupObj, null, 2),
          },
        },
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Debounced Cloud Backup Trigger (Runs 3s after any DB change)
let backupTimer = null;
function scheduleCloudBackup(reason = "update") {
  if (backupTimer) clearTimeout(backupTimer);
  backupTimer = setTimeout(async () => {
    const payload = getBackupPayload();
    const [gistOk, tgOk] = await Promise.all([
      syncBackupToGist(payload),
      sendTelegramBackupFile(payload),
    ]);
    if (gistOk || tgOk) {
      logAudit("AUTO_CLOUD_BACKUP", `Reason: ${reason} | Gist:${gistOk} TG:${tgOk}`);
    }
  }, 3000);
}

// Auto-Restore from GitHub Gist if Render wiped local kashi.db on deploy
async function autoRestoreFromCloud() {
  if (!GITHUB_GIST_TOKEN || !GITHUB_GIST_ID) return;
  try {
    const vlogCount = db.prepare("SELECT COUNT(*) as c FROM vlogs").get()?.c || 0;
    const qaCount = db.prepare("SELECT COUNT(*) as c FROM qa_posts").get()?.c || 0;
    if (vlogCount > 0 || qaCount > 0) return;

    const res = await fetch(`https://api.github.com/gists/${GITHUB_GIST_ID}`, {
      headers: {
        Authorization: `Bearer ${GITHUB_GIST_TOKEN}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "KashiDarshan-Server",
      },
    });
    if (!res.ok) return;
    const gist = await res.json();
    const rawContent = gist.files?.["kashidarshan-backup.json"]?.content;
    if (!rawContent) return;

    const data = JSON.parse(rawContent);
    let rVlogs = 0;
    let rQA = 0;

    if (Array.isArray(data.vlogs)) {
      const stmt = db.prepare("INSERT INTO vlogs (title, creator, location, link, note) VALUES (?, ?, ?, ?, ?)");
      for (const v of [...data.vlogs].reverse()) {
        if (v.title && v.creator && v.location && v.note) {
          stmt.run(v.title, v.creator, v.location, v.link || "", v.note);
          rVlogs++;
        }
      }
    }
    if (Array.isArray(data.qa_posts)) {
      const stmt = db.prepare("INSERT INTO qa_posts (name, text, likes) VALUES (?, ?, ?)");
      for (const q of [...data.qa_posts].reverse()) {
        if (q.name && q.text) {
          stmt.run(q.name, q.text, Number(q.likes) || 1);
          rQA++;
        }
      }
    }
    if (Array.isArray(data.stats)) {
      const vis = data.stats.find((s) => s.key === "visitors")?.value;
      if (vis && vis > 108) {
        db.prepare("UPDATE site_stats SET value = ? WHERE key = 'visitors'").run(vis);
      }
    }

    if (rVlogs > 0 || rQA > 0) {
      logAudit("AUTO_CLOUD_RESTORE", `Restored ${rVlogs} vlogs & ${rQA} Q&A posts from GitHub Gist`);
      sendTelegramAlert(`♻️ <b>KashiDarshan Auto-Restored</b> after server restart:\n• ${rVlogs} Vlogs\n• ${rQA} Q&A Tips`);
    }
  } catch {}
}

// Auto-cleanup expired tokens & rate-limit entries every 5 mins
setInterval(() => {
  const now = Date.now();
  for (const [token, exp] of activeTokens.entries()) {
    if (now > exp) activeTokens.delete(token);
  }
  for (const [ip, entry] of rateLimitMap.entries()) {
    if (now - entry.start > 60 * 1000) rateLimitMap.delete(ip);
  }
}, 5 * 60 * 1000).unref();

// Broadcast SSE events
function broadcastLiveEvent(event, payload) {
  const frame = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(frame);
    } catch {
      sseClients.delete(client);
    }
  }
}

setInterval(() => {
  for (const client of sseClients) {
    try {
      client.write(": ping\n\n");
    } catch {
      sseClients.delete(client);
    }
  }
}, 25000).unref();

// --- ASTRONOMICAL KASHI PANCHANG & TITHI CALCULATOR (IST) ---
function getKashiPanchang() {
  const now = new Date();
  const nowIST = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

  const vaarNames = ["रविवार (Sunday)", "सोमवार (Monday)", "मंगलवार (Tuesday)", "बुधवार (Wednesday)", "गुरुवार (Thursday)", "शुक्रवार (Friday)", "शनिवार (Saturday)"];
  const vaar = vaarNames[nowIST.getDay()];

  const jd = now.getTime() / 86400000 + 2440587.5;
  const d = jd - 2451545.0;

  const sunMean = (280.460 + 0.9856474 * d) % 360;
  const sunAnom = ((357.528 + 0.9856003 * d) * Math.PI) / 180;
  const sunLon = (sunMean + 1.915 * Math.sin(sunAnom) + 0.020 * Math.sin(2 * sunAnom) + 360) % 360;

  const moonMean = (218.316 + 13.176396 * d) % 360;
  const moonAnom = ((134.963 + 13.064993 * d) * Math.PI) / 180;
  const moonLon = (moonMean + 6.289 * Math.sin(moonAnom) + 360) % 360;

  const phaseAngle = (moonLon - sunLon + 360) % 360;
  const tithiNum = Math.floor(phaseAngle / 12) + 1;
  const isShukla = tithiNum <= 15;
  const paksha = isShukla ? "शुक्ल पक्ष (Shukla Paksha)" : "कृष्ण पक्ष (Krishna Paksha)";
  const dayInPaksha = isShukla ? tithiNum : tithiNum - 15;

  const tithiList = [
    "प्रतिपदा (Pratipada)", "द्वितीया (Dwitiya)", "तृतीया (Tritiya)", "चतुर्थी (Chaturthi)",
    "पंचमी (Panchami)", "षष्ठी (Shashthi)", "सप्तमी (Saptami)", "अष्टमी (Ashtami)",
    "नवमी (Navami)", "दशमी (Dashami)", "एकादशी (Ekadashi)", "द्वादशी (Dwadashi)",
    "त्रयोदशी (Trayodashi)", "चतुर्दशी (Chaturdashi)",
    isShukla ? "पूर्णिमा (Purnima)" : "अमावस्या (Amavasya)"
  ];

  const tithiName = tithiList[dayInPaksha - 1] || "प्रतिपदा";

  let specialNote = "🙏 Auspicious day for Kashi Darshan & Ganga Aarti.";
  if (dayInPaksha === 11) specialNote = "✨ Ekadashi Vrat — Special Vishnu & Kashi Vishwanath worship.";
  else if (dayInPaksha === 13) specialNote = "🔱 Pradosh Vrat — Evening Shiva Pooja at Kashi Vishwanath is highly auspicious.";
  else if (tithiNum === 15) specialNote = "🌕 Purnima — Sacred Ganga Snan & evening Dev Deepawali/Aarti vibes at ghats!";
  else if (tithiNum === 30) specialNote = "🌑 Amavasya — Sacred Ganga Snan & Pitru Tarpan at Dashashwamedh / Panchganga Ghat.";
  else if (dayInPaksha === 4) specialNote = "🐘 Chaturthi — Auspicious day for Bada Ganesh & Sankat Mochan darshan.";
  else if (dayInPaksha === 8) specialNote = "🌺 Ashtami — Special Devi Darshan at Maa Vishalakshi, Durga Kund & Annapurna.";

  return {
    vaar,
    paksha,
    tithi: tithiName,
    shortLabel: `🪔 ${tithiName.split(" ")[0]} (${isShukla ? "शुक्ल" : "कृष्ण"})`,
    specialNote,
  };
}

// --- HTTP & SECURITY CONFIG ---
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(self)",
};

function parseBody(req, maxBytes = 60 * 1024) {
  return new Promise((resolve, reject) => {
    let body = "";
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        req.destroy();
        reject(new Error("Payload too large"));
        return;
      }
      body += chunk;
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

function sendJSON(res, status, data, startTime, extraHeaders = {}) {
  const duration = (performance.now() - startTime).toFixed(2);
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    ...extraHeaders,
    "X-Response-Time": `${duration}ms`,
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(data));
}

// --- LIVE WEATHER, SUNRISE/SUNSET, CROWD & HERO THEME ENGINE ---
let cachedWeather = null;
let lastWeatherFetch = 0;

function formatISTTime(isoStr) {
  if (!isoStr || !isoStr.includes("T")) return "--";
  const [hStr, mStr] = isoStr.split("T")[1].split(":");
  let h = parseInt(hStr, 10);
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${mStr} ${ampm}`;
}

async function getVaranasiWeather() {
  const now = Date.now();
  if (cachedWeather && now - lastWeatherFetch < 15 * 60 * 1000) {
    return cachedWeather;
  }
  try {
    const fetchOpts = typeof AbortSignal !== "undefined" && AbortSignal.timeout
      ? { signal: AbortSignal.timeout(3500) }
      : {};
    const r = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=25.3176&longitude=82.9739&current_weather=true&daily=sunrise,sunset&timezone=Asia%2FKolkata",
      fetchOpts
    );
    const data = await r.json();
    cachedWeather = {
      temp: Math.round(data.current_weather.temperature),
      wind: Math.round(data.current_weather.windspeed),
      sunrise: formatISTTime(data.daily?.sunrise?.[0]),
      sunset: formatISTTime(data.daily?.sunset?.[0]),
    };
    lastWeatherFetch = now;
    return cachedWeather;
  } catch {
    return cachedWeather || { temp: "--", wind: "--", sunrise: "06:30 AM", sunset: "05:15 PM" };
  }
}

function getKashiAartiAndCrowd() {
  const nowIST = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const day = nowIST.getDay();
  const hour = nowIST.getHours();
  const minsOfDay = hour * 60 + nowIST.getMinutes();

  let crowdAlert = "✅ Smooth Darshan Window across Kashi temples & ghats.";
  if (day === 1) {
    crowdAlert = "🕉️ Somwar Rush: Heavy crowd at Kashi Vishwanath — prefer early morning or Sugam Darshan.";
  } else if (day === 2 || day === 6) {
    crowdAlert = "🐒 Mangal/Shani Peak: Expect long queues at Sankat Mochan & Kaal Bhairav Temple.";
  } else if (hour >= 5 && hour <= 8) {
    crowdAlert = "🌅 Golden Morning Window: Best time for Ganga boat ride & Subah-e-Banaras.";
  } else if (hour >= 17 && hour <= 20) {
    crowdAlert = "🪔 Evening Aarti Rush: Reach Dashashwamedh Ghat by 5:30 PM for good seating.";
  }

  if (minsOfDay >= 330 && minsOfDay <= 375) {
    return { isLive: true, label: "🔴 Subah-e-Banaras Aarti LIVE Now!", crowdAlert };
  }
  if (minsOfDay >= 1125 && minsOfDay <= 1170) {
    return { isLive: true, label: "🔴 Dashashwamedh Ganga Aarti LIVE Now!", crowdAlert };
  }

  let diffMins = 0;
  let nextName = "🪔 Sandhya Aarti in";
  if (minsOfDay < 330) {
    nextName = "🌅 Subah-e-Banaras in";
    diffMins = 330 - minsOfDay;
  } else if (minsOfDay < 1125) {
    nextName = "🪔 Sandhya Aarti in";
    diffMins = 1125 - minsOfDay;
  } else {
    nextName = "🌅 Subah-e-Banaras in";
    diffMins = 1440 - minsOfDay + 330;
  }

  const h = Math.floor(diffMins / 60);
  const m = diffMins % 60;
  return { isLive: false, label: `${nextName} ${h}h ${m}m`, crowdAlert };
}

// Dynamic IST Hero Theme Engine (Powers Homepage Hero Banner)
function getKashiHeroTheme() {
  const nowIST = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const hour = nowIST.getHours();
  const timeStr = nowIST.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  if (hour >= 4 && hour < 10) {
    return {
      phase: "morning",
      badge: `🌅 Subah-e-Banaras • ${timeStr} IST`,
      subtitleNote: "Golden sunrise boat rides & morning Aarti at Assi Ghat",
      overlay: "radial-gradient(circle at 78% 25%, rgba(251, 191, 36, 0.28), rgba(124, 45, 18, 0.12) 55%, rgba(15, 23, 42, 0.35))",
      accent: "#fbbf24",
    };
  }
  if (hour >= 10 && hour < 16) {
    return {
      phase: "day",
      badge: `☀️ Har Har Mahadev • Live from Kashi (${timeStr} IST)`,
      subtitleNote: "Ideal window for Kashi Vishwanath Dham, Sarnath & Heritage Walk",
      overlay: "radial-gradient(circle at 75% 20%, rgba(245, 158, 11, 0.22), rgba(120, 53, 15, 0.1) 55%, rgba(15, 23, 42, 0.3))",
      accent: "#f59e0b",
    };
  }
  if (hour >= 16 && hour < 20) {
    return {
      phase: "aarti",
      badge: `🪔 Sandhya Ganga Aarti Hour • ${timeStr} IST`,
      subtitleNote: "Head to Dashashwamedh Ghat for the sacred evening Maha Aarti",
      overlay: "radial-gradient(circle at 75% 30%, rgba(234, 88, 12, 0.34), rgba(154, 52, 18, 0.16) 55%, rgba(15, 23, 42, 0.4))",
      accent: "#fb923c",
    };
  }
  return {
    phase: "night",
    badge: `✨ Divya Kashi Ratri • ${timeStr} IST`,
    subtitleNote: "Experience illuminated Ganga Ghats, Vishwanath Corridor & Banarasi street food",
    overlay: "radial-gradient(circle at 75% 20%, rgba(99, 102, 241, 0.24), rgba(30, 27, 75, 0.25) 55%, rgba(2, 6, 23, 0.55))",
    accent: "#fcd34d",
  };
}

// --- MAIN HTTP SERVER ---
const server = http.createServer(async (req, res) => {
  const startTime = performance.now();
  metrics.totalRequests++;

  const host = req.headers.host || `localhost:${PORT}`;
  const proto = (req.headers["x-forwarded-proto"] || "http").split(",")[0].trim();
  let urlObj;
  try {
    urlObj = new URL(req.url, `${proto}://${host}`);
  } catch {
    urlObj = new URL(req.url, `http://localhost:${PORT}`);
  }
  const urlPath = urlObj.pathname;

  if (urlPath.startsWith("/api/")) metrics.apiCalls++;

  // 1. Node.js Server-Side Hero Injection + Dynamic WhatsApp/OpenGraph Previews for /
  if ((urlPath === "/" || urlPath === "/index.html") && req.method === "GET") {
    try {
      let html = fs.readFileSync(path.join(ROOT_DIR, "index.html"), "utf8");
      const placeId = urlObj.searchParams.get("place");
      const preview = placeId && PLACE_PREVIEWS[placeId];

      // Dynamic WhatsApp / OpenGraph tags when ?place=<id> is shared
      if (preview) {
        const safeTitle = cleanText(`${preview.title} | KashiDarshan`, 140);
        const safeDesc = cleanText(preview.desc, 260);
        const pageUrl = cleanText(`${proto}://${host}/?place=${placeId}`, 260);

        html = html
          .replace(/<title>[\s\S]*?<\/title>/i, "")
          .replace(/<meta[^>]+property=["']og:(title|description|url)["'][^>]*>/gi, "")
          .replace(/<meta[^>]+name=["'](description|twitter:title|twitter:description)["'][^>]*>/gi, "");

        const ogTags = `
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDesc}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="KashiDarshan — Varanasi Guide">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDesc}">
  <meta property="og:url" content="${pageUrl}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${safeTitle}">
  <meta name="twitter:description" content="${safeDesc}">
</head>`;
        html = html.replace(/<\/head>/i, ogTags);
      }

      // Live Node.js Hero Data (Injected Directly — Zero Wait, Zero Cache Bug)
      const [weather, aarti, panchang, hero] = await Promise.all([
        getVaranasiWeather(),
        Promise.resolve(getKashiAartiAndCrowd()),
        Promise.resolve(getKashiPanchang()),
        Promise.resolve(getKashiHeroTheme()),
      ]);
      const visitors = db.prepare("SELECT value FROM site_stats WHERE key = 'visitors'").get()?.value || 108;
      const heroPayload = JSON.stringify({
        weather,
        aarti,
        panchang,
        hero,
        visitors,
        onlineNow: Math.max(1, sseClients.size),
      }).replace(/</g, "\\u003c");

      const nodeHeroInject = `
<style id="kashiNodeHeroStyle">
  @keyframes kashiNodePulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.45); opacity: 0.55; }
  }
  .kashi-node-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: rgba(15, 23, 42, 0.72) !important;
    border: 1px solid rgba(251, 191, 36, 0.55) !important;
    color: #fef3c7 !important;
    padding: 6px 14px !important;
    border-radius: 999px !important;
    font-weight: 600 !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3) !important;
  }
  .kashi-node-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 8px #22c55e;
    animation: kashiNodePulse 1.8s infinite ease-in-out;
    display: inline-block;
    flex-shrink: 0;
  }
  .kashi-node-dot.is-live {
    background: #ef4444;
    box-shadow: 0 0 10px #ef4444;
  }
  #kashiNodeLiveBar {
    width: 100% !important;
    flex-basis: 100% !important;
    max-width: 1060px !important;
    margin: 26px auto 0 auto !important;
    padding: 0 16px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-wrap: wrap !important;
    justify-content: center !important;
    align-items: center !important;
    text-align: center !important;
    gap: 10px !important;
    position: relative !important;
    z-index: 10 !important;
  }
  .kashi-node-chip {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    padding: 8px 15px !important;
    border-radius: 999px !important;
    background: rgba(15, 23, 42, 0.8) !important;
    border: 1px solid rgba(251, 191, 36, 0.52) !important;
    backdrop-filter: blur(8px) !important;
    color: #fffbeb !important;
    font-size: 12.5px !important;
    font-weight: 600 !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28) !important;
    cursor: default;
    transition: transform 0.2s ease, border-color 0.2s ease;
  }
  .kashi-node-chip:hover {
    transform: translateY(-2px);
    border-color: #fbbf24 !important;
  }
  .kashi-node-chip strong {
    color: #fcd34d !important;
  }
  .kashi-node-advisory {
    flex-basis: 100% !important;
    width: 100% !important;
    margin-top: 4px !important;
    font-size: 12.5px !important;
    font-weight: 600 !important;
    color: #fef3c7 !important;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.75) !important;
    text-align: center !important;
  }
</style>
<script id="kashiNodeHeroScript">
(function () {
  var data = ${heroPayload};

  function cleanupOldStrips() {
    var old = document.getElementById("kashiHeroLiveStrip");
    if (old) old.remove();
  }

  function applyNodeHero() {
    cleanupOldStrips();

    var heroSection =
      document.querySelector(".hero, .hero-section") ||
      (document.querySelector(".hero-content") && document.querySelector(".hero-content").parentElement);
    if (!heroSection || document.getElementById("kashiNodeLiveBar")) return;

    if (getComputedStyle(heroSection).position === "static") {
      heroSection.style.position = "relative";
    }
    if (getComputedStyle(heroSection).display.indexOf("flex") !== -1) {
      heroSection.style.flexWrap = "wrap";
    }
    heroSection.style.overflow = "hidden";
    heroSection.style.height = "auto";
    heroSection.style.paddingBottom = "30px";

    // Dynamic IST Atmospheric Lighting Overlay
    if (data.hero && data.hero.overlay) {
      var moodLayer = document.createElement("div");
      moodLayer.style.cssText =
        "position:absolute;inset:0;pointer-events:none;z-index:0;background:" + data.hero.overlay + ";";
      heroSection.prepend(moodLayer);
    }

    // 1. Upgrade Top Badge (.hero-tag)
    var tagEl = heroSection.querySelector(".hero-tag");
    if (tagEl) {
      tagEl.classList.add("kashi-node-pill");
      tagEl.innerHTML =
        '<span class="kashi-node-dot ' + (data.aarti && data.aarti.isLive ? "is-live" : "") + '"></span>' +
        '<span>' + (data.hero ? data.hero.badge : "Live from Kashi") + '</span>' +
        '<span style="opacity:0.45">•</span>' +
        '<span id="kashiNodeOnlineCount">' + (data.onlineNow || 1) + ' Online</span>';
    }

    // 2. Subtle Floating Golden Diya Sparks inside Hero
    var canvas = document.createElement("canvas");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0.7;";
    heroSection.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    function fitCanvas() {
      canvas.width = heroSection.clientWidth || 900;
      canvas.height = heroSection.clientHeight || 380;
    }
    fitCanvas();
    window.addEventListener("resize", fitCanvas);

    var sparks = [];
    for (var s = 0; s < 26; s++) {
      sparks.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.8,
        vy: Math.random() * 0.45 + 0.2,
        vx: (Math.random() - 0.5) * 0.25,
        a: Math.random() * 0.65 + 0.25
      });
    }
    function tickSparks() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var k = 0; k < sparks.length; k++) {
        var p = sparks[k];
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(253, 224, 71, " + p.a + ")";
        ctx.fill();
      }
      requestAnimationFrame(tickSparks);
    }
    tickSparks();

    // 3. Centered Live Kashi Telemetry Bar inside Bottom of Hero Banner
    var tempChip = (data.weather && data.weather.temp !== "--")
      ? '<div class="kashi-node-chip">🌡️ <strong>' + data.weather.temp + '°C</strong> Varanasi</div>'
      : '<div class="kashi-node-chip">🌊 <strong>Kashi</strong> Live Guide</div>';

    var bar = document.createElement("div");
    bar.id = "kashiNodeLiveBar";
    bar.innerHTML =
      '<div class="kashi-node-chip">' + (data.aarti ? data.aarti.label : "🪔 Sandhya Aarti") + '</div>' +
      '<div class="kashi-node-chip" id="kashiPanchangChip" style="cursor:pointer;" title="Click for today Panchang">' + (data.panchang ? data.panchang.shortLabel : "🪔 Kashi Panchang") + '</div>' +
      tempChip +
      '<div class="kashi-node-chip">🌅 ' + (data.weather ? data.weather.sunrise : "06:30 AM") + ' • 🌇 ' + (data.weather ? data.weather.sunset : "05:15 PM") + '</div>' +
      '<div class="kashi-node-chip">🙏 <strong>' + (data.visitors || 108) + '</strong> Yatris</div>' +
      '<div class="kashi-node-advisory">' + (data.aarti ? data.aarti.crowdAlert : "") + '</div>';

    heroSection.appendChild(bar);

    var pChip = document.getElementById("kashiPanchangChip");
    if (pChip && data.panchang) {
      pChip.onclick = function () {
        var msg = data.panchang.vaar + " • " + data.panchang.paksha + " • " + data.panchang.tithi + " — " + data.panchang.specialNote;
        if (window.showKashiToast) window.showKashiToast(msg);
        else alert(msg);
      };
    }

    // 4. Live Online Counter via SSE
    if (typeof EventSource !== "undefined") {
      window.__kashiSSE = window.__kashiSSE || new EventSource("/api/live-stream");
      window.__kashiSSE.addEventListener("presence", function (e) {
        try {
          var payload = JSON.parse(e.data);
          var el = document.getElementById("kashiNodeOnlineCount");
          if (el && payload.online) el.textContent = payload.online + " Online";
        } catch (err) {}
      });
    }

    // Clean any old script.js strip if it arrives late
    setTimeout(cleanupOldStrips, 700);
    setTimeout(cleanupOldStrips, 1800);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyNodeHero);
  } else {
    applyNodeHero();
  }
})();
</script>
</body>`;

      html = html.replace(/<\/body>/i, nodeHeroInject);

      const duration = (performance.now() - startTime).toFixed(2);
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        "X-Response-Time": `${duration}ms`,
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate",
      });
      return res.end(html);
    } catch {}
  }

  // 2. Dynamic PWA Manifest & Offline Service Worker (v2 Auto-Clears Old Cache)
  if (urlPath === "/manifest.json" && req.method === "GET") {
    const svgIcon =
      "data:image/svg+xml," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="40" fill="#ea580c"/><text x="96" y="128" font-size="105" text-anchor="middle" fill="#fff">🕉️</text></svg>`
      );
    return sendJSON(
      res,
      200,
      {
        name: "KashiDarshan — Varanasi Travel & Temple Guide",
        short_name: "KashiDarshan",
        description: "Complete offline-ready guide to 24 Varanasi Temples, 27 Ghats, 30 Banarasi Foods & Interactive Map.",
        start_url: "/",
        display: "standalone",
        background_color: "#fffbeb",
        theme_color: "#ea580c",
        icons: [{ src: svgIcon, sizes: "192x192", type: "image/svg+xml" }],
      },
      startTime,
      { "Content-Type": "application/manifest+json; charset=utf-8" }
    );
  }

  if (urlPath === "/sw.js" && req.method === "GET") {
    const swCode = `
      const CACHE_NAME = "kashidarshan-pwa-v2";
      self.addEventListener("install", () => self.skipWaiting());
      self.addEventListener("activate", (e) => {
        e.waitUntil(
          caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
          ).then(() => self.clients.claim())
        );
      });
      self.addEventListener("fetch", (e) => {
        if (e.request.method !== "GET") return;
        const url = new URL(e.request.url);
        if (url.pathname === "/" || url.pathname === "/index.html" || url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin")) return;
        e.respondWith(
          fetch(e.request)
            .then((res) => {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
              return res;
            })
            .catch(() => caches.match(e.request))
        );
      });
    `;
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-store, no-cache",
    });
    return res.end(swCode);
  }

  // 3. SEO: Dynamic robots.txt & sitemap.xml
  if (urlPath === "/robots.txt" && req.method === "GET") {
    const robots = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin.html\nSitemap: ${proto}://${host}/sitemap.xml\n`;
    res.writeHead(200, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
    return res.end(robots);
  }

  if (urlPath === "/sitemap.xml" && req.method === "GET") {
    const base = `${proto}://${host}`;
    const today = new Date().toISOString().split("T")[0];
    const placeUrls = Object.keys(PLACE_PREVIEWS)
      .map((id) => `  <url><loc>${base}/?place=${id}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`)
      .join("\n");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>
${placeUrls}
</urlset>`;
    res.writeHead(200, { ...SECURITY_HEADERS, "Content-Type": "application/xml; charset=utf-8" });
    return res.end(xml);
  }

  // 4. Health Check
  if (urlPath === "/healthz" && req.method === "GET") {
    return sendJSON(res, 200, { status: "ok", uptimeSec: Math.round(process.uptime()) }, startTime);
  }

  // 5. Real-Time SSE Stream
  if (urlPath === "/api/live-stream" && req.method === "GET") {
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    });
    sseClients.add(res);
    broadcastLiveEvent("presence", { online: sseClients.size });

    req.on("close", () => {
      sseClients.delete(res);
      broadcastLiveEvent("presence", { online: sseClients.size });
    });
    return;
  }

  // 6. Unified Live Kashi Feed (/api/kashi-live) + Standalone Panchang
  if (urlPath === "/api/panchang" && req.method === "GET") {
    return sendJSON(res, 200, getKashiPanchang(), startTime);
  }

  if (urlPath === "/api/kashi-live" && req.method === "GET") {
    if (urlObj.searchParams.get("hit") === "1") {
      db.prepare("UPDATE site_stats SET value = value + 1 WHERE key = 'visitors'").run();
    }
    const weather = await getVaranasiWeather();
    const aarti = getKashiAartiAndCrowd();
    const panchang = getKashiPanchang();
    const hero = getKashiHeroTheme();
    const visitors = db.prepare("SELECT value FROM site_stats WHERE key = 'visitors'").get()?.value || 108;
    return sendJSON(
      res,
      200,
      { weather, aarti, panchang, hero, visitors, onlineNow: Math.max(1, sseClients.size) },
      startTime
    );
  }

  if (urlPath === "/api/weather" && req.method === "GET") {
    return sendJSON(res, 200, await getVaranasiWeather(), startTime);
  }

  if (urlPath === "/api/stats" && req.method === "GET") {
    if (urlObj.searchParams.get("hit") === "1") {
      db.prepare("UPDATE site_stats SET value = value + 1 WHERE key = 'visitors'").run();
    }
    const visitors = db.prepare("SELECT value FROM site_stats WHERE key = 'visitors'").get()?.value || 108;
    const totalVlogs = db.prepare("SELECT COUNT(*) as c FROM vlogs").get()?.c || 0;
    const totalQA = db.prepare("SELECT COUNT(*) as c FROM qa_posts").get()?.c || 0;
    return sendJSON(res, 200, { visitors, totalVlogs, totalQA, onlineNow: sseClients.size }, startTime);
  }

  // 7. Admin Auth, Logs, Metrics, Cloud Sync & Telegram Test
  if (urlPath === "/api/admin/login" && req.method === "POST") {
    if (isRateLimited(req, 6)) {
      return sendJSON(res, 429, { error: "Too many login attempts. Wait 1 minute." }, startTime);
    }
    try {
      const { password } = await parseBody(req);
      if (verifyAdminPassword(password)) {
        const token = crypto.randomBytes(24).toString("hex");
        activeTokens.set(token, Date.now() + TOKEN_TTL_MS);
        logAudit("ADMIN_LOGIN", "Successful admin login", req);
        return sendJSON(res, 200, { token, expiresInMinutes: 240 }, startTime);
      }
      logAudit("FAILED_LOGIN", "Invalid admin password attempt", req);
      sendTelegramAlert(`🚨 <b>KashiDarshan Security Alert</b>\nFailed admin login attempt from IP: <code>${getClientIP(req)}</code>`);
      return sendJSON(res, 401, { error: "Wrong password" }, startTime);
    } catch {
      return sendJSON(res, 400, { error: "Invalid request" }, startTime);
    }
  }

  if (urlPath === "/api/admin/logout" && req.method === "POST") {
    activeTokens.delete(req.headers["x-admin-token"]);
    logAudit("ADMIN_LOGOUT", "Admin logged out", req);
    return sendJSON(res, 200, { message: "Logged out" }, startTime);
  }

  if (urlPath === "/api/admin/logs" && req.method === "GET") {
    if (!isAdmin(req)) return sendJSON(res, 401, { error: "Unauthorized" }, startTime);
    const logs = db.prepare("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 50").all();
    return sendJSON(res, 200, logs, startTime);
  }

  if (urlPath === "/api/admin/metrics" && req.method === "GET") {
    if (!isAdmin(req)) return sendJSON(res, 401, { error: "Unauthorized" }, startTime);
    const mem = process.memoryUsage();
    return sendJSON(
      res,
      200,
      {
        uptimeSeconds: Math.round(process.uptime()),
        totalRequests: metrics.totalRequests,
        apiCalls: metrics.apiCalls,
        ramCacheHitRate:
          metrics.totalRequests > 0
            ? `${Math.round((metrics.cacheHits / metrics.totalRequests) * 100)}%`
            : "0%",
        activeOnlineVisitors: sseClients.size,
        cloudBackupConfigured: Boolean(TELEGRAM_BOT_TOKEN || GITHUB_GIST_TOKEN),
        memoryMB: {
          rss: Math.round(mem.rss / 1024 / 1024),
          heapUsed: Math.round(mem.heapUsed / 1024 / 1024),
        },
      },
      startTime
    );
  }

  if (urlPath === "/api/admin/backup-now" && req.method === "POST") {
    if (!isAdmin(req)) return sendJSON(res, 401, { error: "Unauthorized" }, startTime);
    const payload = getBackupPayload();
    const [gistOk, tgOk] = await Promise.all([
      syncBackupToGist(payload),
      sendTelegramBackupFile(payload),
    ]);
    return sendJSON(res, 200, { message: "Cloud backup triggered", githubGist: gistOk, telegram: tgOk }, startTime);
  }

  if (urlPath === "/api/admin/export" && req.method === "GET") {
    if (!isAdmin(req)) return sendJSON(res, 401, { error: "Unauthorized" }, startTime);
    logAudit("DB_BACKUP", "Exported kashi.db JSON backup", req);
    return sendJSON(res, 200, getBackupPayload(), startTime, {
      "Content-Disposition": 'attachment; filename="kashidarshan-backup.json"',
    });
  }

  if (urlPath === "/api/admin/restore" && req.method === "POST") {
    if (!isAdmin(req)) return sendJSON(res, 401, { error: "Unauthorized" }, startTime);
    try {
      const data = await parseBody(req, 512 * 1024);
      let restoredVlogs = 0;
      let restoredQA = 0;

      if (Array.isArray(data.vlogs)) {
        const stmt = db.prepare("INSERT INTO vlogs (title, creator, location, link, note) VALUES (?, ?, ?, ?, ?)");
        for (const v of data.vlogs) {
          if (v.title && v.creator && v.location && v.note) {
            stmt.run(cleanText(v.title, 120), cleanText(v.creator, 60), cleanText(v.location, 80), v.link || "", cleanText(v.note, 400));
            restoredVlogs++;
          }
        }
      }

      if (Array.isArray(data.qa_posts)) {
        const stmt = db.prepare("INSERT INTO qa_posts (name, text, likes) VALUES (?, ?, ?)");
        for (const q of data.qa_posts) {
          if (q.name && q.text) {
            stmt.run(cleanText(q.name, 60), cleanText(q.text, 500), Number(q.likes) || 1);
            restoredQA++;
          }
        }
      }

      logAudit("DB_RESTORE", `Restored ${restoredVlogs} vlogs & ${restoredQA} Q&A posts`, req);
      scheduleCloudBackup("manual-restore");
      return sendJSON(res, 200, { message: "Restore complete", restoredVlogs, restoredQA }, startTime);
    } catch {
      return sendJSON(res, 400, { error: "Invalid backup JSON" }, startTime);
    }
  }

  // 8. Vlogs API
  if (urlPath === "/api/vlogs" && req.method === "GET") {
    const vlogs = db.prepare("SELECT * FROM vlogs ORDER BY id DESC").all();
    return sendJSON(res, 200, vlogs, startTime);
  }

  if (urlPath === "/api/vlogs" && req.method === "POST") {
    if (isRateLimited(req)) {
      return sendJSON(res, 429, { error: "Too many posts. Try again in a minute." }, startTime);
    }
    try {
      const body = await parseBody(req);
      const title = cleanText(body.title, 120);
      const creator = cleanText(body.creator, 60);
      const location = cleanText(body.location, 80);
      const note = cleanText(body.note, 400);
      const rawLink = typeof body.link === "string" ? body.link.trim().slice(0, 300) : "";
      const link = /^https?:\/\//i.test(rawLink) ? rawLink : "";

      if (!title || !creator || !location || !note) {
        return sendJSON(res, 400, { error: "Missing required fields" }, startTime);
      }
      const result = db
        .prepare("INSERT INTO vlogs (title, creator, location, link, note) VALUES (?, ?, ?, ?, ?)")
        .run(title, creator, location, link, note);

      const newId = Number(result.lastInsertRowid);
      broadcastLiveEvent("new_vlog", { id: newId, title, creator, location });
      sendTelegramAlert(`🎥 <b>New Vlog on KashiDarshan</b>\n<b>Title:</b> ${title}\n<b>By:</b> ${creator}\n<b>Location:</b> ${location}\n<b>Note:</b> ${note}`);
      scheduleCloudBackup("new-vlog");
      return sendJSON(res, 201, { id: newId, message: "Vlog saved" }, startTime);
    } catch {
      return sendJSON(res, 400, { error: "Invalid JSON data" }, startTime);
    }
  }

  if (urlPath === "/api/vlogs" && req.method === "DELETE") {
    if (!isAdmin(req)) return sendJSON(res, 401, { error: "Unauthorized" }, startTime);
    const id = urlObj.searchParams.get("id");
    if (!id) return sendJSON(res, 400, { error: "ID required" }, startTime);
    db.prepare("DELETE FROM vlogs WHERE id = ?").run(id);
    logAudit("DELETE_VLOG", `Deleted vlog ID #${id}`, req);
    scheduleCloudBackup("delete-vlog");
    return sendJSON(res, 200, { message: "Vlog deleted" }, startTime);
  }

  // 9. Q&A Wall API
  if (urlPath === "/api/qa" && req.method === "GET") {
    const posts = db.prepare("SELECT * FROM qa_posts ORDER BY id DESC").all();
    return sendJSON(res, 200, posts, startTime);
  }

  if (urlPath === "/api/qa" && req.method === "POST") {
    if (isRateLimited(req)) {
      return sendJSON(res, 429, { error: "Too many posts. Try again in a minute." }, startTime);
    }
    try {
      const body = await parseBody(req);
      const name = cleanText(body.name, 60);
      const text = cleanText(body.text, 500);
      if (!name || !text) {
        return sendJSON(res, 400, { error: "Name and text are required" }, startTime);
      }
      const result = db.prepare("INSERT INTO qa_posts (name, text, likes) VALUES (?, ?, 1)").run(name, text);
      const newId = Number(result.lastInsertRowid);
      broadcastLiveEvent("new_qa", { id: newId, name });
      sendTelegramAlert(`💬 <b>New Yatri Tip on KashiDarshan</b>\n<b>From:</b> ${name}\n<b>Tip:</b> ${text}`);
      scheduleCloudBackup("new-qa");
      return sendJSON(res, 201, { id: newId, message: "Post saved" }, startTime);
    } catch {
      return sendJSON(res, 400, { error: "Invalid JSON data" }, startTime);
    }
  }

  if (urlPath === "/api/qa/like" && req.method === "POST") {
    try {
      const { id } = await parseBody(req);
      if (!id) return sendJSON(res, 400, { error: "ID required" }, startTime);
      db.prepare("UPDATE qa_posts SET likes = COALESCE(likes, 1) + 1 WHERE id = ?").run(id);
      const updated = db.prepare("SELECT likes FROM qa_posts WHERE id = ?").get(id);
      scheduleCloudBackup("qa-like");
      return sendJSON(res, 200, { likes: updated?.likes || 1 }, startTime);
    } catch {
      return sendJSON(res, 400, { error: "Invalid request" }, startTime);
    }
  }

  if (urlPath === "/api/qa" && req.method === "DELETE") {
    if (!isAdmin(req)) return sendJSON(res, 401, { error: "Unauthorized" }, startTime);
    const id = urlObj.searchParams.get("id");
    if (!id) return sendJSON(res, 400, { error: "ID required" }, startTime);
    db.prepare("DELETE FROM qa_posts WHERE id = ?").run(id);
    logAudit("DELETE_QA", `Deleted Q&A ID #${id}`, req);
    scheduleCloudBackup("delete-qa");
    return sendJSON(res, 200, { message: "Post deleted" }, startTime);
  }

  // 10. Static File Server (Brotli + Gzip + RAM Cache + ETag 304)
  let requestedFile = urlPath === "/" ? "/index.html" : urlPath;
  if (requestedFile === "/admin") requestedFile = "/admin.html";

  const safePath = path.normalize(requestedFile).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(ROOT_DIR, safePath);
  const baseName = path.basename(filePath).toLowerCase();

  if (
    !filePath.startsWith(ROOT_DIR) ||
    baseName.startsWith(".") ||
    baseName.endsWith(".db") ||
    baseName.endsWith(".sqlite") ||
    baseName.endsWith(".db-wal") ||
    baseName.endsWith(".db-shm") ||
    ["server.js", "package.json", "package-lock.json"].includes(baseName)
  ) {
    res.writeHead(403, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
    return res.end("403 - Access Denied");
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.writeHead(404, { ...SECURITY_HEADERS, "Content-Type": "text/html; charset=utf-8" });
      return res.end(`
        <!doctype html><html><head><title>404 - KashiDarshan</title></head>
        <body style="font-family:sans-serif;text-align:center;padding:60px;background:#fffbeb;color:#1e293b;">
          <h1>🕉️ 404 — Page Not Found</h1>
          <p>The page you are looking for does not exist on KashiDarshan.</p>
          <a href="/" style="display:inline-block;margin-top:16px;padding:10px 20px;background:#ea580c;color:#fff;text-decoration:none;border-radius:8px;font-weight:bold;">Return to KashiDarshan Home</a>
        </body></html>
      `);
    }

    let cached = staticCache.get(filePath);
    if (!cached || cached.mtimeMs !== stats.mtimeMs) {
      const content = fs.readFileSync(filePath);
      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || "application/octet-stream";
      const isCompressible = [".html", ".css", ".js", ".json", ".svg", ".xml"].includes(ext);
      const gzipped = isCompressible && content.length > 1024 ? zlib.gzipSync(content) : null;
      const brotli =
        isCompressible && content.length > 1024 && typeof zlib.brotliCompressSync === "function"
          ? zlib.brotliCompressSync(content)
          : null;
      const etag = `"${crypto.createHash("md5").update(content).digest("hex")}"`;
      const cacheControl = [".html", ".js", ".css"].includes(ext) ? "no-cache" : "public, max-age=604800";

      cached = { mtimeMs: stats.mtimeMs, content, gzipped, brotli, etag, contentType, cacheControl };
      staticCache.set(filePath, cached);
    } else {
      metrics.cacheHits++;
    }

    const duration = (performance.now() - startTime).toFixed(2);

    if (req.headers["if-none-match"] === cached.etag) {
      res.writeHead(304, {
        ...SECURITY_HEADERS,
        "X-Response-Time": `${duration}ms`,
        ETag: cached.etag,
        "Cache-Control": cached.cacheControl,
      });
      return res.end();
    }

    const acceptEncoding = req.headers["accept-encoding"] || "";
    if (cached.brotli && acceptEncoding.includes("br")) {
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        "X-Response-Time": `${duration}ms`,
        "Content-Type": cached.contentType,
        "Content-Encoding": "br",
        "Cache-Control": cached.cacheControl,
        ETag: cached.etag,
      });
      return res.end(cached.brotli);
    }

    if (cached.gzipped && acceptEncoding.includes("gzip")) {
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        "X-Response-Time": `${duration}ms`,
        "Content-Type": cached.contentType,
        "Content-Encoding": "gzip",
        "Cache-Control": cached.cacheControl,
        ETag: cached.etag,
      });
      return res.end(cached.gzipped);
    }

    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "X-Response-Time": `${duration}ms`,
      "Content-Type": cached.contentType,
      "Cache-Control": cached.cacheControl,
      ETag: cached.etag,
    });
    res.end(cached.content);
  });
});

// Graceful Shutdown
function shutdown(signal) {
  console.log(`\n${signal} received. Closing KashiDarshan server & SQLite safely...`);
  for (const client of sseClients) {
    try { client.end(); } catch {}
  }
  server.close(() => {
    try { db.close(); } catch {}
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

server.listen(PORT, async () => {
  console.log(`🕉️ KashiDarshan Production Server active on port ${PORT}`);
  await autoRestoreFromCloud();
});
