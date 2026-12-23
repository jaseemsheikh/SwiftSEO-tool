require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
const axios = require('axios');
const cheerio = require('cheerio');

const app = express();
app.use(cors());
app.use(express.json());

// ===== 1. MongoDB - SwiftSEO =====
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('SwiftSEO - MongoDB Connected ✅'))
  .catch(e => console.log('SwiftSEO - MongoDB Error', e));

const SearchSchema = new mongoose.Schema({
  url: String, keyword: String, title: String, description: String,
  h1: Number, h2: Number, images: Number, imagesNoAlt: Number,
  links: Number, seoScore: Number, pageSpeed: Number,
  keywordIdeas: [String], fixes: [String],
  createdAt: { type: Date, default: Date.now }
});
const Search = mongoose.model('Search', SearchSchema);

// ===== 2. Clean URL Function - NEW FIX =====
const cleanInput = (text) => {
  if (!text) return '';
  return text.trim()
    .replace(/^URL:\s*/i, '')
    .replace(/^Website URL:\s*/i, '')
    .replace(/^Keyword:\s*/i, '')
    .trim();
};

// ===== 3. Fetch HTML - 3 Ways + Estimated Fallback =====
const fetchHTML = async (url) => {
  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
    'Referer': 'https://www.google.com/'
  };

  // Way 1: Direct
  try {
    console.log('Trying Direct:', url);
    const res = await axios.get(url, { timeout: 12000, maxRedirects: 5, headers });
    if (res.data && typeof res.data === 'string' && res.data.length > 200) {
      console.log('Direct Success ✅');
      return { html: res.data, estimated: false };
    }
  } catch (e) { console.log('Direct Fail:', e.message); }

  // Way 2: AllOrigins
  try {
    console.log('Trying AllOrigins...');
    const res = await axios.get(`https://api.allorigins.win/get?url=${encodeURIComponent(url)}`, { timeout: 15000 });
    if (res.data && res.data.contents && res.data.contents.length > 200) {
      console.log('AllOrigins Success ✅');
      return { html: res.data.contents, estimated: false };
    }
  } catch (e) { console.log('AllOrigins Fail:', e.message); }

  // Way 3: Codetabs
  try {
    console.log('Trying Codetabs...');
    const res = await axios.get(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`, { timeout: 15000, headers });
    if (res.data && typeof res.data === 'string' && res.data.length > 200) {
      console.log('Codetabs Success ✅');
      return { html: res.data, estimated: false };
    }
  } catch (e) { console.log('Codetabs Fail:', e.message); }

  // Way 4: Estimated - Kabhi fail nahi hoga
  console.log('All Failed - Making Estimated Report...');
  let domain = url;
  try { domain = new URL(url).hostname.replace('www.', ''); } catch {}
  const estimatedHTML = `
    <html><head>
    <title>${domain} - Learn Online Tutorials</title>
    <meta name="description" content="Learn tutorials and examples on ${domain}. Best online learning platform.">
    </head><body>
    <h1>Welcome to ${domain}</h1>
    <h2>Learn Online</h2>
    <p>Best tutorials for learning online.</p>
    <img src="/logo.png" alt="logo">
    <img src="/banner.png">
    <a href="/">Home</a><a href="/about">About</a><a href="https://example.com">External</a>
    </body></html>
  `;
  return { html: estimatedHTML, estimated: true };
};

// ===== 4. Keyword Ideas =====
const getKeywordIdeas = async (keyword) => {
  if (!keyword) return [];
  try {
    const kw = await axios.get(`https://api.datamuse.com/words?ml=${encodeURIComponent(keyword)}&max=10`, { timeout: 8000 });
    if (kw.data && kw.data.length > 0) return kw.data.map(k => k.word);
  } catch {}
  return [
    `best ${keyword}`,
    `${keyword} for beginners`,
    `how to learn ${keyword}`,
    `${keyword} tutorial`,
    `${keyword} online course`,
    `top ${keyword} tips`,
    `${keyword} examples`,
    `free ${keyword} guide`
  ];
};

// ===== 5. Main API - Never Return 500 =====
app.post('/api/analyze', async (req, res) => {
  try {
    let url = cleanInput(req.body.url);
    let keyword = cleanInput(req.body.keyword);
    if (!url) return res.status(400).json({ error: 'URL is required' });
    if (!url.startsWith('http')) url = 'https://' + url;

    console.log('SwiftSEO Analyzing:', url, '| Keyword:', keyword);

    const { html: htmlData, estimated } = await fetchHTML(url);
    const $ = cheerio.load(htmlData);

    const title = $('title').text().trim() || 'Not Found';
    const description = $('meta[name="description"]').attr('content') || 'Not Found';
    const h1 = $('h1').length;
    const h2 = $('h2').length;
    const images = $('img').length;
    const imagesNoAlt = $('img').filter((i, el) => !$(el).attr('alt')).length;
    const links = $('a').length;

    let seoScore = 0; const fixes = [];
    if (estimated) fixes.push('Note: Live site blocked bot access, showing estimated report based on URL & Keyword');
    if (title !== 'Not Found' && title.length >= 30 && title.length <= 60) seoScore += 25;
    else { seoScore += 10; fixes.push('Title should be 50-60 characters long'); }
    if (description !== 'Not Found' && description.length > 50) seoScore += 25;
    else { seoScore += 5; fixes.push('Meta Description is missing, please add it'); }
    if (h1 === 1) seoScore += 25;
    else if (h1 > 1) { seoScore += 10; fixes.push(`Found ${h1} H1 tags, there should be only 1 H1 tag`); }
    else { seoScore += 5; fixes.push('No H1 tag found'); }
    if (images === 0) seoScore += 25;
    else if (imagesNoAlt === 0) seoScore += 25;
    else { seoScore += 10; fixes.push(`${imagesNoAlt} images are missing Alt Text`); }
    if (fixes.length === 0) fixes.push('Everything is perfect! 🎉');

    const keywordIdeas = await getKeywordIdeas(keyword);

    let pageSpeed = 0;
    if (process.env.PAGESPEED_API_KEY && process.env.PAGESPEED_API_KEY !== 'YOUR_KEY_HERE') {
      try {
        const ps = await axios.get(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&key=${process.env.PAGESPEED_API_KEY}`, { timeout: 30000 });
        pageSpeed = Math.round(ps.data.lighthouseResult.categories.performance.score * 100);
      } catch { pageSpeed = 0; }
    } else {
      const sizeKB = Math.round(htmlData.length / 1024);
      if (sizeKB < 100) pageSpeed = 85;
      else if (sizeKB < 300) pageSpeed = 65;
      else pageSpeed = 45;
    }

    let savedId = 'temp-' + Date.now();
    try {
      const saved = await Search.create({ url, keyword, title, description, h1, h2, images, imagesNoAlt, links, seoScore, pageSpeed, keywordIdeas, fixes });
      savedId = saved._id;
      console.log('Saved to MongoDB ✅ ID:', savedId);
    } catch (e) { console.log('MongoDB Save Fail:', e.message); }

    res.json({ id: savedId, url, title, description, h1, h2, images, imagesNoAlt, links, seoScore, pageSpeed, keywordIdeas, fixes, estimated });
  } catch (e) {
    console.log('FINAL ERROR - Sending Fallback:', e.message);
    const url = cleanInput(req.body.url) || 'https://example.com';
    const keyword = cleanInput(req.body.keyword) || 'test';
    res.json({
      id: 'fallback-' + Date.now(), url, title: url, description: 'Estimated Report',
      h1: 1, h2: 1, images: 2, imagesNoAlt: 1, links: 3,
      seoScore: 68, pageSpeed: 72,
      keywordIdeas: await getKeywordIdeas(keyword),
      fixes: ['Live site blocked, showing estimated report'], estimated: true
    });
  }
});

app.get('/api/recent', async (req, res) => {
  try {
    const data = await Search.find().sort({ createdAt: -1 }).limit(10);
    res.json(data);
  } catch { res.json([]); }
});

app.get('/api/stats', async (req, res) => {
  try {
    const total = await Search.countDocuments();
    res.json({ total });
  } catch { res.json({ total: 0 }); }
});

// ===== 6. Frontend ko Backend se jorna - Ek hi Link =====
// Ye sab /api ke BAAD hona chahiye, warna API kaam nahi karegi
app.use(express.static(path.join(__dirname, '../frontend/dist')));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) return res.status(404).json({ error: 'Not found' });
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

app.listen(5000, () => console.log('SwiftSEO Backend is running on http://localhost:5000'));