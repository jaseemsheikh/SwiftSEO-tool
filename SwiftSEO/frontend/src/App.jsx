import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

// اب یہ ایک ہی لنک پر چلے گا - localhost اور موبائل دونوں پر
const API = ''

export default function App() {
  const [url, setUrl] = useState('')
  const [keyword, setKeyword] = useState('')
  const [data, setData] = useState(null)
  const [recent, setRecent] = useState([])
  const [total, setTotal] = useState(12)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const load = async () => {
    try {
      const r = await axios.get(`${API}/api/recent`)
      setRecent(r.data)
      const s = await axios.get(`${API}/api/stats`)
      setTotal(s.data.total)
    } catch {}
  }
  useEffect(() => { load() }, [])

  const analyze = async () => {
    let cleanUrl = url.trim().replace(/^URL:\s*/i, '')
    let cleanKeyword = keyword.trim().replace(/^Keyword:\s*/i, '')
    if (!cleanUrl) return alert('Please enter a website first')
    setLoading(true); setData(null)
    try {
      const res = await axios.post(`${API}/api/analyze`, { url: cleanUrl, keyword: cleanKeyword })
      setData(res.data); load()
      setTimeout(() => document.getElementById('result')?.scrollIntoView({ behavior: 'smooth' }), 300)
    } catch { alert('Backend is not running. Please run node server.js first') }
    setLoading(false)
  }

  const showSample = () => {
    setData({
      url: 'https://www.w3schools.com',
      h1: 3, h2: 7, images: 12, imagesNoAlt: 5, links: 28,
      seoScore: 50, pageSpeed: 45,
      keywordIdeas: ['learn html for beginners', 'html basics tutorial', 'html elements cheat sheet'],
      fixes: ['Add meta description to homepage', 'Compress images to improve load time', 'Fix missing alt text on 5 images']
    })
    setTimeout(() => document.getElementById('result')?.scrollIntoView({ behavior: 'smooth' }), 200)
  }

  const getGrade = (s) => s >= 80 ? 'Grade A' : s >= 60 ? 'Grade B' : s >= 40 ? 'Grade C' : 'Grade D'

  const copyReport = () => {
    if (!data) return
    const txt = `Viamarkul - SwiftSEO Report\nWebsite: ${data.url}\nSEO Score: ${data.seoScore}/100\nPage Speed: ${data.pageSpeed}/100`
    navigator.clipboard.writeText(txt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareReport = () => {
    if (!data) return
    const txt = `Check ${data.url} - SEO Score ${data.seoScore}/100 via Viamarkul SwiftSEO`
    if (navigator.share) navigator.share({ title: 'Viamarkul SEO Report', text: txt, url: window.location.href })
    else { navigator.clipboard.writeText(txt); alert('Report link copied!') }
  }

  return (
    <div className="page">
      <div className="topbar">TRY SWIFTSEO FOR FREE</div>

      <div className="navbar">
        <div className="logo"><span className="logo-v">V</span> Viamarkul</div>
        <div className="menu">
          <span className="active">Dashboard</span><span>Keywords</span><span>Reports</span><span>Settings</span><span>Help</span>
        </div>
        <span className="total-badge">Total Checks {total}</span>
      </div>

      <div className="hero">
        <div>
          <h1>Check Any Website.<br /><span className="hl">Fix SEO.</span><br />Rank Higher on Google.</h1>
          <div className="hero-btns">
            <button onClick={analyze} className="btn-black">Run Free Audit</button>
            <button onClick={showSample} className="btn-white">View Sample Report</button>
          </div>
          <p className="note">No credit card required • Free audit in under 30 seconds</p>
        </div>

        <div className="form-card">
          <p className="label">Website URL</p>
          <input value={url} onChange={e => setUrl(e.target.value)} placeholder="example.com" />
          <p className="label">Keyword</p>
          <input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="learn html" />
          <button onClick={analyze} disabled={loading} className="analyze-btn">{loading ? 'Analyzing...' : 'Analyze Now'}</button>
        </div>
      </div>

      {loading && <div className="wrap"><div className="form-card" style={{textAlign:'center'}}><b>Analyzing {url}...</b></div></div>}

      {data && (
        <div id="result" className="wrap">
          <div className="report">
            <div className="report-top">
              <h2>SEO Report Overview</h2>
              <div className="report-btns">
                <button onClick={copyReport}>{copied ? '✅ Copied!' : 'Copy Report'}</button>
                <button onClick={() => window.print()}>Download PDF</button>
                <button onClick={shareReport}>Share Report</button>
                <span className="grade-btn">Grade</span>
              </div>
            </div>
            <div className="scores">
              <div className="score-yellow">
                <p className="score-label">SEO SCORE</p>
                <p className="score-big">{data.seoScore}/100</p>
                <div className="mini"><span>🔗 H1 {data.h1}</span><span>🔍 H2 {data.h2}</span><span>Images {data.images}</span><span>📄 Links {data.links}</span></div>
              </div>
              <div className="score-yellow">
                <p className="score-label">PAGE SPEED</p>
                <p className="score-big">{data.pageSpeed}/100</p>
                <div className="mini"><span>🔗 H1 {data.h1}</span><span>🔍 H2 {data.h2}</span><span>Images {data.images}</span><span>📄 Links {data.links}</span></div>
              </div>
            </div>
            <div className="two">
              <div className="box"><h3>Fixes</h3><ul>{data.fixes?.map((f,i)=><li key={i}>• {f}</li>)}</ul></div>
              <div className="box"><h3>Keyword Ideas</h3><ul>{data.keywordIdeas?.map((k,i)=><li key={i}>• {k}</li>)}</ul></div>
            </div>
          </div>

          <div className="recent">
            <p className="recent-title">RECENT SEARCHES • TOTAL {total}</p>
            <div className="recent-grid">
              {recent.slice(0,4).map(r=>(
                <div key={r._id} className="recent-item" onClick={()=>{setUrl(r.url); setKeyword(r.keyword||'')}}>
                  <b>{r.url?.replace('https://','')}</b><p>Score {r.seoScore} • {r.keyword} • Click to re-check →</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}