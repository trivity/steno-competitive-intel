import { useState, useEffect } from "react";
import { BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Cell } from "recharts";

const COMPETITORS = [
  { id: "steno", name: "Steno", color: "#00D4AA" },
  { id: "veritext", name: "Veritext", color: "#FF6B6B" },
  { id: "uslegalsupport", name: "U.S. Legal Support", color: "#FFD93D" },
  { id: "esquire", name: "Esquire", color: "#6BCB77" },
  { id: "huseby", name: "Huseby", color: "#4D96FF" },
  { id: "prevail", name: "Prevail", color: "#C77DFF" },
];

const CATEGORIES = [
  "AI/Tech Features",
  "Remote Depositions",
  "Pricing Flexibility",
  "Turnaround Speed",
  "Geographic Coverage",
  "Client Support",
];

// Static fallback data (research-based)
const STATIC_DATA = {
  overview: {
    steno: { founded: 2018, employees: "400+", funding: "$140M", hq: "Los Angeles, CA", model: "Tech-first + deferred pay" },
    veritext: { founded: 1997, employees: "1,000+", funding: "Private/PE-backed", hq: "Livingston, NJ", model: "Enterprise full-service" },
    uslegalsupport: { founded: 1996, employees: "2,000+", funding: "Private", hq: "Houston, TX", model: "All-inclusive litigation support" },
    esquire: { founded: 1987, employees: "500+", funding: "Private", hq: "Atlanta, GA", model: "Nationwide deposition solutions" },
    huseby: { founded: 1974, employees: "300+", funding: "Private", hq: "Charlotte, NC", model: "Real-time tech + traditional" },
    prevail: { founded: 2020, employees: "50-100", funding: "Seed/Series A", hq: "Santa Clara, CA", model: "AI testimony management" },
  },
  scores: {
    steno: [9, 9, 10, 8, 7, 9],
    veritext: [5, 8, 5, 7, 10, 7],
    uslegalsupport: [4, 7, 5, 6, 9, 7],
    esquire: [4, 8, 5, 8, 9, 8],
    huseby: [5, 8, 5, 7, 7, 7],
    prevail: [9, 6, 6, 7, 4, 6],
  },
  differentiators: {
    steno: ["AI Transcript Genius", "DelayPay financing", "Steno Connect platform", "Same-day coverage", "15-min response SLA"],
    veritext: ["Largest national network", "Enterprise contracts", "Legal video tech", "Exhibit solutions", "Long track record"],
    uslegalsupport: ["Record retrieval", "Interpreting & translation", "Trial services", "Nationwide scale", "One-stop shop"],
    esquire: ["Fortune 500 track record", "Nationwide coverage", "Audio/video services", "Remote & in-person", "Interpreting"],
    huseby: ["Since 1974", "Real-time technology", "Mobile solutions", "Trial support", "Regional strength"],
    prevail: ["Testimony management", "Transcript summaries", "Case preparation tools", "AI-first approach", "Modern UI"],
  },
};

const radarData = CATEGORIES.map((cat, i) => ({
  category: cat,
  Steno: STATIC_DATA.scores.steno[i],
  Veritext: STATIC_DATA.scores.veritext[i],
  Prevail: STATIC_DATA.scores.prevail[i],
}));

const barData = COMPETITORS.map((c) => ({
  name: c.name,
  score: STATIC_DATA.scores[c.id].reduce((a, b) => a + b, 0) / STATIC_DATA.scores[c.id].length,
  color: c.color,
}));

const TABS = ["Overview", "Radar Comparison", "Overall Scores", "Differentiators"];

export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [selected, setSelected] = useState("steno");
  const [aiInsight, setAiInsight] = useState("");
  const [loading, setLoading] = useState(false);
  const [asked, setAsked] = useState(false);

  const fetchAiInsight = async (competitorId) => {
    setLoading(true);
    setAsked(true);
    setAiInsight("");
    const comp = COMPETITORS.find((c) => c.id === competitorId);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          messages: [{
            role: "user",
            content: `Search for recent information about ${comp.name} in the legal tech / court reporting industry. 
            Find: 1) recent funding or revenue news, 2) notable clients or case wins, 3) recent product launches or AI features, 4) any weaknesses or complaints.
            Return a concise competitive intelligence brief in 4 short bullet points. Be specific with any numbers or facts you find. Start each bullet with an emoji.`
          }]
        })
      });
      const data = await res.json();
      const text = data.content?.filter(b => b.type === "text").map(b => b.text).join("\n") || "No data returned.";
      setAiInsight(text);
    } catch (e) {
      setAiInsight("⚠️ Could not fetch live data. Check connection.");
    }
    setLoading(false);
  };

  const compData = STATIC_DATA.overview[selected];
  const comp = COMPETITORS.find((c) => c.id === selected);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0E1A",
      color: "#E8EDF5",
      fontFamily: "'DM Mono', 'Courier New', monospace",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0D1B2A 0%, #112240 100%)",
        borderBottom: "1px solid #1E3A5F",
        padding: "28px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#00D4AA", marginBottom: 6, textTransform: "uppercase" }}>
            Competitive Intelligence
          </div>
          <h1 style={{ margin: 0, fontSize: 26, fontFamily: "'Georgia', serif", fontWeight: 700, color: "#fff" }}>
            Steno <span style={{ color: "#00D4AA" }}>vs</span> The Field
          </h1>
        </div>
        <div style={{
          background: "#00D4AA22",
          border: "1px solid #00D4AA44",
          borderRadius: 8,
          padding: "8px 16px",
          fontSize: 11,
          color: "#00D4AA",
          letterSpacing: 2,
        }}>
          LEGAL TECH · COURT REPORTING
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex",
        gap: 0,
        borderBottom: "1px solid #1E3A5F",
        padding: "0 40px",
        background: "#0D1B2A",
      }}>
        {TABS.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            background: "none",
            border: "none",
            borderBottom: activeTab === tab ? "2px solid #00D4AA" : "2px solid transparent",
            color: activeTab === tab ? "#00D4AA" : "#8899AA",
            cursor: "pointer",
            padding: "14px 22px",
            fontSize: 12,
            letterSpacing: 1,
            textTransform: "uppercase",
            transition: "all 0.2s",
          }}>{tab}</button>
        ))}
      </div>

      <div style={{ padding: "32px 40px", maxWidth: 1100, margin: "0 auto" }}>

        {/* OVERVIEW TAB */}
        {activeTab === "Overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
              {COMPETITORS.map(c => (
                <div key={c.id} onClick={() => setSelected(c.id)} style={{
                  background: selected === c.id ? "#112240" : "#0D1625",
                  border: `1px solid ${selected === c.id ? c.color : "#1E3A5F"}`,
                  borderRadius: 10,
                  padding: "16px 18px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <div style={{
                    position: "absolute", top: 0, right: 0, width: 3,
                    height: "100%", background: c.color, opacity: selected === c.id ? 1 : 0.3
                  }} />
                  <div style={{ fontSize: 13, fontWeight: 700, color: selected === c.id ? c.color : "#ccc", marginBottom: 4 }}>
                    {c.name}
                  </div>
                  <div style={{ fontSize: 10, color: "#556", letterSpacing: 1 }}>
                    {STATIC_DATA.overview[c.id].founded} · {STATIC_DATA.overview[c.id].hq.split(",")[1]?.trim() || "USA"}
                  </div>
                </div>
              ))}
            </div>

            {/* Detail card */}
            <div style={{
              background: "#0D1625",
              border: `1px solid ${comp.color}33`,
              borderRadius: 12,
              padding: 28,
              marginBottom: 24,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <h2 style={{ margin: 0, color: comp.color, fontSize: 22, fontFamily: "Georgia, serif" }}>{comp.name}</h2>
                  <div style={{ color: "#667", fontSize: 12, marginTop: 4 }}>{compData.model}</div>
                </div>
                <div style={{
                  background: `${comp.color}22`, border: `1px solid ${comp.color}44`,
                  borderRadius: 6, padding: "6px 12px", fontSize: 11, color: comp.color
                }}>
                  {compData.funding}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {[
                  ["Founded", compData.founded],
                  ["Employees", compData.employees],
                  ["HQ", compData.hq],
                  ["Model", compData.model],
                ].map(([label, val]) => (
                  <div key={label} style={{ borderLeft: `2px solid ${comp.color}44`, paddingLeft: 12 }}>
                    <div style={{ fontSize: 10, color: "#556", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 13, color: "#ddd" }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insight */}
            <div style={{
              background: "#0D1625",
              border: "1px solid #1E3A5F",
              borderRadius: 12,
              padding: 24,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 12, letterSpacing: 2, color: "#8899AA", textTransform: "uppercase" }}>
                  🔍 Live AI Research — {comp.name}
                </div>
                <button onClick={() => fetchAiInsight(selected)} style={{
                  background: `${comp.color}22`,
                  border: `1px solid ${comp.color}`,
                  color: comp.color,
                  borderRadius: 6,
                  padding: "8px 18px",
                  cursor: "pointer",
                  fontSize: 11,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}>
                  {loading ? "Searching..." : "Fetch Intel"}
                </button>
              </div>
              {!asked && (
                <div style={{ color: "#445", fontSize: 13, fontStyle: "italic" }}>
                  Click "Fetch Intel" to run a live web search for the latest competitive data on this company.
                </div>
              )}
              {loading && (
                <div style={{ color: "#00D4AA", fontSize: 13 }}>
                  ⏳ Searching the web for live intelligence...
                </div>
              )}
              {aiInsight && !loading && (
                <div style={{ fontSize: 13, lineHeight: 1.8, color: "#CBD5E0", whiteSpace: "pre-wrap" }}>
                  {aiInsight}
                </div>
              )}
            </div>
          </div>
        )}

        {/* RADAR TAB */}
        {activeTab === "Radar Comparison" && (
          <div>
            <div style={{ fontSize: 12, color: "#667", marginBottom: 24, letterSpacing: 1 }}>
              COMPARING STENO · VERITEXT · PREVAIL — scored 1–10 across 6 dimensions
            </div>
            <div style={{
              background: "#0D1625",
              border: "1px solid #1E3A5F",
              borderRadius: 12,
              padding: 32,
            }}>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#1E3A5F" />
                  <PolarAngleAxis dataKey="category" tick={{ fill: "#8899AA", fontSize: 11 }} />
                  <Radar name="Steno" dataKey="Steno" stroke="#00D4AA" fill="#00D4AA" fillOpacity={0.15} strokeWidth={2} />
                  <Radar name="Veritext" dataKey="Veritext" stroke="#FF6B6B" fill="#FF6B6B" fillOpacity={0.1} strokeWidth={2} />
                  <Radar name="Prevail" dataKey="Prevail" stroke="#C77DFF" fill="#C77DFF" fillOpacity={0.1} strokeWidth={2} />
                  <Legend wrapperStyle={{ color: "#8899AA", fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: "#0D1625", border: "1px solid #1E3A5F", borderRadius: 8, fontSize: 12 }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 20 }}>
              {CATEGORIES.map((cat, i) => (
                <div key={cat} style={{
                  background: "#0D1625", border: "1px solid #1E3A5F", borderRadius: 8, padding: 16
                }}>
                  <div style={{ fontSize: 10, color: "#667", letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>{cat}</div>
                  {[
                    { name: "Steno", score: STATIC_DATA.scores.steno[i], color: "#00D4AA" },
                    { name: "Veritext", score: STATIC_DATA.scores.veritext[i], color: "#FF6B6B" },
                    { name: "Prevail", score: STATIC_DATA.scores.prevail[i], color: "#C77DFF" },
                  ].map(item => (
                    <div key={item.name} style={{ marginBottom: 6 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3, fontSize: 11 }}>
                        <span style={{ color: "#aaa" }}>{item.name}</span>
                        <span style={{ color: item.color }}>{item.score}/10</span>
                      </div>
                      <div style={{ height: 4, background: "#1E3A5F", borderRadius: 2 }}>
                        <div style={{ width: `${item.score * 10}%`, height: "100%", background: item.color, borderRadius: 2 }} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BAR CHART TAB */}
        {activeTab === "Overall Scores" && (
          <div>
            <div style={{ fontSize: 12, color: "#667", marginBottom: 24, letterSpacing: 1 }}>
              AVERAGE SCORE ACROSS ALL 6 DIMENSIONS (research-based estimates)
            </div>
            <div style={{
              background: "#0D1625", border: "1px solid #1E3A5F", borderRadius: 12, padding: 32, marginBottom: 24
            }}>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={barData} barCategoryGap="35%">
                  <XAxis dataKey="name" tick={{ fill: "#8899AA", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 10]} tick={{ fill: "#556", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: "#0D1625", border: "1px solid #1E3A5F", borderRadius: 8, fontSize: 12 }}
                    formatter={(val) => [val.toFixed(1) + "/10", "Avg Score"]}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                    {barData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {barData.sort((a, b) => b.score - a.score).map((item, rank) => (
                <div key={item.name} style={{
                  background: "#0D1625",
                  border: `1px solid ${item.color}44`,
                  borderRadius: 10, padding: "16px 20px",
                  display: "flex", alignItems: "center", gap: 14,
                }}>
                  <div style={{ fontSize: 24, fontWeight: 700, color: item.color, fontFamily: "Georgia, serif", minWidth: 32 }}>
                    #{rank + 1}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, color: "#ddd", fontWeight: 600 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: item.color }}>{item.score.toFixed(1)} / 10</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DIFFERENTIATORS TAB */}
        {activeTab === "Differentiators" && (
          <div>
            <div style={{ fontSize: 12, color: "#667", marginBottom: 24, letterSpacing: 1 }}>
              KEY DIFFERENTIATORS BY COMPANY
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
              {COMPETITORS.map(c => (
                <div key={c.id} style={{
                  background: "#0D1625",
                  border: `1px solid ${c.color}33`,
                  borderRadius: 10, padding: 22,
                }}>
                  <div style={{ color: c.color, fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
                    {c.name}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {STATIC_DATA.differentiators[c.id].map((d, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "#CBD5E0" }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
                        {d}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center", padding: "20px 40px 32px",
        fontSize: 10, color: "#334", letterSpacing: 2, textTransform: "uppercase",
      }}>
        Data based on public research
      </div>
    </div>
  );
}
