// Builds a public page for every live teacher (teacher/<name>-<id>/index.html), a teachers list and sitemap.xml,
// so Google can find Darsak teachers. Run by .github/workflows/teacher-pages.yml (or: node scripts/build-teacher-pages.mjs).
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITE = (process.env.SITE_URL || "https://youssefpoulis.github.io/darsak/").replace(/\/?$/, "/");
const cfgTxt = fs.readFileSync(path.join(ROOT, "config.js"), "utf8");
const URL_ = process.env.SUPA_URL || (cfgTxt.match(/SUPABASE_URL:\s*"([^"]+)"/) || [])[1];
const KEY = (cfgTxt.match(/SUPABASE_ANON_KEY:\s*"([^"]+)"/) || [])[1];
const SUBJ = [["math","Mathematics","رياضيات"],["physics","Physics","فيزياء"],["chem","Chemistry","كيمياء"],["bio","Biology","أحياء"],["english","English","الإنجليزية"],["arabic","Arabic","العربية"],["french","French","الفرنسية"],["german","German","الألمانية"],["prog","Programming","برمجة"],["igcse","IGCSE","IGCSE"],["thanaweya","Thanaweya Amma","الثانوية العامة"],["uni","University engineering","هندسة جامعية"]];
const LANGS = [["ar","Arabic","العربية"],["en","English","الإنجليزية"],["fr","French","الفرنسية"],["de","German","الألمانية"]];
const CTRY = [["Egypt","eg","مصر"],["Saudi Arabia","sa","السعودية"],["UAE","ae","الإمارات"],["Kuwait","kw","الكويت"],["Qatar","qa","قطر"],["Bahrain","bh","البحرين"],["Oman","om","عُمان"],["Jordan","jo","الأردن"],["Lebanon","lb","لبنان"],["Palestine","ps","فلسطين"],["Syria","sy","سوريا"],["Iraq","iq","العراق"],["Yemen","ye","اليمن"],["Sudan","sd","السودان"],["Libya","ly","ليبيا"],["Tunisia","tn","تونس"],["Algeria","dz","الجزائر"],["Morocco","ma","المغرب"],["Mauritania","mr","موريتانيا"],["Somalia","so","الصومال"],["Turkey","tr","تركيا"],["United Kingdom","gb","المملكة المتحدة"],["United States","us","الولايات المتحدة"],["Canada","ca","كندا"],["Ireland","ie","أيرلندا"],["Australia","au","أستراليا"],["New Zealand","nz","نيوزيلندا"],["South Africa","za","جنوب أفريقيا"],["Germany","de","ألمانيا"],["France","fr","فرنسا"],["Spain","es","إسبانيا"],["Italy","it","إيطاليا"],["Netherlands","nl","هولندا"],["Belgium","be","بلجيكا"],["Switzerland","ch","سويسرا"],["Austria","at","النمسا"],["Sweden","se","السويد"],["Russia","ru","روسيا"],["India","in","الهند"],["Pakistan","pk","باكستان"],["Nigeria","ng","نيجيريا"],["Kenya","ke","كينيا"],["Philippines","ph","الفلبين"],["Malaysia","my","ماليزيا"],["Indonesia","id","إندونيسيا"],["China","cn","الصين"],["Japan","jp","اليابان"],["South Korea","kr","كوريا الجنوبية"],["Brazil","br","البرازيل"],["Mexico","mx","المكسيك"],["Other","","أخرى"]];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = x => { const b = String(x.name || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40); return (b || "teacher") + "-" + String(x.id).slice(0, 8); };
const sub = (id, i) => (SUBJ.find(z => z[0] === id) || [id, id, id])[i];
const lng = (id, i) => (LANGS.find(z => z[0] === id) || [id, id, id])[i];
const ctry = (n, i) => { const c = CTRY.find(z => z[0] === n); return c ? (i === 2 ? c[2] : c[0]) : (n || ""); };
const flag = n => { const c = CTRY.find(z => z[0] === n); return c && c[1] ? `<img src="https://flagcdn.com/w40/${c[1]}.png" width="20" height="15" alt="">` : ""; };
async function get(p) {
  const r = await fetch(URL_ + "/rest/v1/" + p, { headers: { apikey: KEY, Authorization: "Bearer " + KEY } });
  if (!r.ok) throw new Error(p + " → " + r.status + " " + await r.text());
  return r.json();
}
async function rpc(fn) {
  try { const r = await fetch(URL_ + "/rest/v1/rpc/" + fn, { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: "{}" }); return r.ok ? r.json() : []; } catch { return []; }
}
const CSS = `:root{--b:#7a1f2b;--bg:#fbf7f0;--ink:#2b1d1a;--mut:#6f5f59;--line:#eadfd3;--card:#fff}*{box-sizing:border-box}body{margin:0;font:16px/1.6 "Readex Pro",system-ui,sans-serif;background:var(--bg);color:var(--ink)}a{color:var(--b)}
header{display:flex;justify-content:space-between;align-items:center;padding:14px 5vw;border-bottom:1.5px solid var(--ink);background:var(--bg)}.logo{font-weight:800;font-size:20px;text-decoration:none;color:var(--b);display:flex;gap:8px;align-items:center}.logo i{font-style:normal;background:var(--b);color:#fff;border-radius:8px;width:30px;height:30px;display:grid;place-items:center}
main{max-width:920px;margin:0 auto;padding:28px 5vw 50px}.card{background:var(--card);border:2px solid var(--ink);border-radius:20px;padding:22px;box-shadow:6px 6px 0 var(--ink)}
.top{display:flex;gap:20px;align-items:flex-start;flex-wrap:wrap}.av{width:130px;height:130px;border-radius:18px;object-fit:cover;background:#f6dfe2;display:grid;place-items:center;font-size:40px;font-weight:800;color:var(--ink)}
h1{margin:0;font-size:32px;line-height:1.15}.sub{color:var(--mut);margin:4px 0}.badge{display:inline-block;background:#e3f4ea;color:#1d6b40;border-radius:99px;padding:2px 10px;font-size:13px;font-weight:600}
.price{font-size:22px;font-weight:800;margin:8px 0}.btn{display:inline-block;background:var(--b);color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:12px;border:2px solid var(--ink);margin-top:8px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.chips span{border:1.5px solid var(--line);border-radius:99px;padding:3px 12px;font-size:14px;background:var(--bg)}
.bio{white-space:pre-line}video{width:100%;border-radius:14px;margin:14px 0;background:#000}ul.list{list-style:none;padding:0;display:grid;gap:12px}ul.list li a{display:flex;gap:14px;align-items:center;background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:12px;text-decoration:none;color:var(--ink)}
ul.list img.p{width:56px;height:56px;border-radius:12px;object-fit:cover}footer{text-align:center;color:var(--mut);font-size:14px;padding:20px}`;
const page = ({ title, desc, canon, body, ld, img }) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${esc(canon)}">
<meta property="og:type" content="profile"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(canon)}">${img ? `<meta property="og:image" content="${esc(img)}">` : ""}<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${SITE}icon-192.png"><meta name="theme-color" content="#7a1f2b">${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : ""}
<style>${CSS}</style></head><body><header><a class="logo" href="${SITE}"><i>د</i>Darsak · درسك</a><a href="${SITE}teacher/">All teachers</a></header><main>${body}</main><footer>© ${new Date().getFullYear()} Darsak · <a href="${SITE}">${esc(SITE.replace(/^https?:\/\//, ""))}</a></footer></body></html>`;
const run = async () => {
  if (!URL_ || !KEY) throw new Error("config.js has no Supabase URL/key");
  const tutors = await get("tutors?status=eq.live&is_demo=is.false&select=id,name,headline,bio,subjects,languages,price,country,photo_url,video_url,verified,created_at&order=created_at.desc");
  const ratings = {}; (await rpc("tutor_ratings")).forEach(r => ratings[r.tutor_id] = { avg: +r.avg_rating, n: +r.n });
  const outDir = path.join(ROOT, "teacher");
  fs.rmSync(outDir, { recursive: true, force: true }); fs.mkdirSync(outDir, { recursive: true });
  const urls = [SITE, SITE + "teacher/"];
  for (const x of tutors) {
    const sl = slug(x), canon = SITE + "teacher/" + sl + "/", subs = (x.subjects || []).map(s => sub(s, 1)), subsAr = (x.subjects || []).map(s => sub(s, 2));
    const r = ratings[x.id];
    const title = `${x.name} — ${subs.slice(0, 2).join(" & ") || "Online"} teacher | Darsak`;
    const desc = `${x.headline || ""} · Online one-to-one lessons in ${subs.join(", ")}. ${x.price} EGP per 50-minute lesson. Book a trial lesson on Darsak.`.slice(0, 300);
    const ld = { "@context": "https://schema.org", "@type": "Person", name: x.name, jobTitle: subs.join(", ") + " teacher", description: x.headline || "", url: canon, image: x.photo_url || undefined,
      knowsLanguage: (x.languages || []).map(l => lng(l, 1)), nationality: x.country ? ctry(x.country, 0) : undefined,
      makesOffer: { "@type": "Offer", price: String(x.price), priceCurrency: "EGP", itemOffered: { "@type": "Service", name: "Online lesson: " + subs.join(", ") } },
      ...(r && r.n ? { aggregateRating: { "@type": "AggregateRating", ratingValue: r.avg.toFixed(1), reviewCount: r.n } } : {}) };
    const book = SITE + "#t/" + x.id;
    const body = `<article class="card"><div class="top">${x.photo_url ? `<img class="av" src="${esc(x.photo_url)}" alt="${esc(x.name)}">` : `<div class="av">${esc((x.name || "?").slice(0, 1))}</div>`}
<div style="flex:1;min-width:220px"><h1>${esc(x.name)} ${flag(x.country)}</h1><p class="sub">${esc(subs.join(" · "))}${x.country ? " · " + esc(ctry(x.country, 0)) : ""}${x.verified ? ' · <span class="badge">Verified</span>' : ""}</p>
${r && r.n ? `<p class="sub">★ ${r.avg.toFixed(1)} · ${r.n} review${r.n === 1 ? "" : "s"}</p>` : ""}<p class="price">${esc(x.price)} EGP <small style="font-weight:400;color:var(--mut)">/ 50-min lesson</small></p>
<a class="btn" href="${esc(book)}">Book a trial lesson · احجز درسًا تجريبيًا</a></div></div>
<h2 style="margin:22px 0 4px">${esc(x.headline || "")}</h2>${x.video_url && /^https:\/\//.test(x.video_url) ? `<video controls preload="metadata" playsinline src="${esc(x.video_url)}"></video>` : ""}
<p class="bio">${esc(x.bio || "")}</p><div class="chips">${subs.map((s, i) => `<span>${esc(s)} · ${esc(subsAr[i])}</span>`).join("")}</div>
<p class="sub">Teaches in: ${esc((x.languages || []).map(l => lng(l, 1)).join(", "))}</p><a class="btn" href="${esc(book)}">See free times and book</a></article>`;
    fs.mkdirSync(path.join(outDir, sl), { recursive: true });
    fs.writeFileSync(path.join(outDir, sl, "index.html"), page({ title, desc, canon, body, ld, img: x.photo_url }));
    urls.push(canon);
  }
  const list = `<h1>Darsak teachers · مدرّسو درسك</h1><p class="sub">One-to-one online lessons in Arabic and English. Pick a teacher and book a trial lesson.</p><ul class="list">${tutors.map(x => `<li><a href="${SITE}teacher/${slug(x)}/">${x.photo_url ? `<img class="p" src="${esc(x.photo_url)}" alt="">` : ""}<span><b>${esc(x.name)}</b><br><small>${esc((x.subjects || []).map(s => sub(s, 1)).join(" · "))} · ${esc(x.price)} EGP</small></span></a></li>`).join("")}</ul>`;
  fs.writeFileSync(path.join(outDir, "index.html"), page({ title: "Online teachers — Darsak", desc: "Find a teacher for one-to-one online lessons in any subject, in Arabic or English.", canon: SITE + "teacher/", body: list }));
  const now = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${esc(u)}</loc><lastmod>${now}</lastmod></url>`).join("\n")}\n</urlset>\n`);
  console.log("built", tutors.length, "teacher pages");
};
run().catch(e => { console.error(e); process.exit(1); });
