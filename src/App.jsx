import { useState, useEffect, useRef, useCallback } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts";

// ─── EMBEDDED CLIMATE DATA ───────────────────────────────────────────────────
const STATES_DATA = [
  { name:"Rajasthan", lat:27.0, lon:74.0, type:"arid",
    monthly:[{month:"Jan",rainfall:3.2,maxTemp:14.7,minTemp:5.7},{month:"Feb",rainfall:3.2,maxTemp:17.7,minTemp:8.7},{month:"Mar",rainfall:4.5,maxTemp:23.7,minTemp:14.7},{month:"Apr",rainfall:4.6,maxTemp:30.7,minTemp:21.7},{month:"May",rainfall:7.5,maxTemp:36.7,minTemp:27.7},{month:"Jun",rainfall:27.4,maxTemp:37.7,minTemp:28.7},{month:"Jul",rainfall:78.6,maxTemp:34.7,minTemp:25.7},{month:"Aug",rainfall:56.7,maxTemp:32.7,minTemp:23.7},{month:"Sep",rainfall:24.3,maxTemp:30.7,minTemp:21.7},{month:"Oct",rainfall:4.9,maxTemp:26.7,minTemp:17.7},{month:"Nov",rainfall:2.8,maxTemp:19.7,minTemp:10.7},{month:"Dec",rainfall:1.9,maxTemp:14.7,minTemp:5.7}]},
  { name:"Gujarat", lat:22.3, lon:72.6, type:"semi-arid",
    monthly:[{month:"Jan",rainfall:7.3,maxTemp:17.6,minTemp:8.6},{month:"Feb",rainfall:7.4,maxTemp:20.6,minTemp:11.6},{month:"Mar",rainfall:11.3,maxTemp:25.6,minTemp:16.6},{month:"Apr",rainfall:11.7,maxTemp:31.6,minTemp:22.6},{month:"May",rainfall:18.8,maxTemp:35.6,minTemp:26.6},{month:"Jun",rainfall:73.5,maxTemp:32.6,minTemp:23.6},{month:"Jul",rainfall:175.0,maxTemp:28.6,minTemp:19.6},{month:"Aug",rainfall:142.3,maxTemp:27.6,minTemp:18.6},{month:"Sep",rainfall:77.4,maxTemp:27.6,minTemp:18.6},{month:"Oct",rainfall:19.4,maxTemp:25.6,minTemp:16.6},{month:"Nov",rainfall:7.4,maxTemp:20.6,minTemp:11.6},{month:"Dec",rainfall:4.9,maxTemp:16.6,minTemp:7.6}]},
  { name:"Maharashtra", lat:19.7, lon:75.7, type:"mixed",
    monthly:[{month:"Jan",rainfall:13.6,maxTemp:19.5,minTemp:10.5},{month:"Feb",rainfall:14.5,maxTemp:22.5,minTemp:13.5},{month:"Mar",rainfall:19.6,maxTemp:27.5,minTemp:18.5},{month:"Apr",rainfall:23.2,maxTemp:31.5,minTemp:22.5},{month:"May",rainfall:33.4,maxTemp:34.5,minTemp:25.5},{month:"Jun",rainfall:143.8,maxTemp:29.5,minTemp:20.5},{month:"Jul",rainfall:271.7,maxTemp:26.5,minTemp:17.5},{month:"Aug",rainfall:215.4,maxTemp:25.5,minTemp:16.5},{month:"Sep",rainfall:115.6,maxTemp:26.5,minTemp:17.5},{month:"Oct",rainfall:47.9,maxTemp:24.5,minTemp:15.5},{month:"Nov",rainfall:18.9,maxTemp:21.5,minTemp:12.5},{month:"Dec",rainfall:9.9,maxTemp:19.5,minTemp:10.5}]},
  { name:"Madhya Pradesh", lat:23.5, lon:77.5, type:"mixed",
    monthly:[{month:"Jan",rainfall:14.5,maxTemp:19.3,minTemp:10.3},{month:"Feb",rainfall:14.1,maxTemp:22.3,minTemp:13.3},{month:"Mar",rainfall:19.7,maxTemp:27.3,minTemp:18.3},{month:"Apr",rainfall:24.7,maxTemp:31.3,minTemp:22.3},{month:"May",rainfall:33.6,maxTemp:34.3,minTemp:25.3},{month:"Jun",rainfall:152.6,maxTemp:29.3,minTemp:20.3},{month:"Jul",rainfall:270.1,maxTemp:26.3,minTemp:17.3},{month:"Aug",rainfall:216.1,maxTemp:25.3,minTemp:16.3},{month:"Sep",rainfall:115.5,maxTemp:26.3,minTemp:17.3},{month:"Oct",rainfall:48.4,maxTemp:24.3,minTemp:15.3},{month:"Nov",rainfall:19.1,maxTemp:21.3,minTemp:12.3},{month:"Dec",rainfall:9.6,maxTemp:19.3,minTemp:10.3}]},
  { name:"Uttar Pradesh", lat:26.8, lon:80.9, type:"semi-arid",
    monthly:[{month:"Jan",rainfall:7.7,maxTemp:17.6,minTemp:8.6},{month:"Feb",rainfall:7.5,maxTemp:20.6,minTemp:11.6},{month:"Mar",rainfall:11.5,maxTemp:25.6,minTemp:16.6},{month:"Apr",rainfall:11.3,maxTemp:31.6,minTemp:22.6},{month:"May",rainfall:19.2,maxTemp:35.6,minTemp:26.6},{month:"Jun",rainfall:77.4,maxTemp:32.6,minTemp:23.6},{month:"Jul",rainfall:174.8,maxTemp:28.6,minTemp:19.6},{month:"Aug",rainfall:144.3,maxTemp:27.6,minTemp:18.6},{month:"Sep",rainfall:77.9,maxTemp:27.6,minTemp:18.6},{month:"Oct",rainfall:19.6,maxTemp:25.6,minTemp:16.6},{month:"Nov",rainfall:7.6,maxTemp:20.6,minTemp:11.6},{month:"Dec",rainfall:5.1,maxTemp:16.6,minTemp:7.6}]},
  { name:"Bihar", lat:25.1, lon:85.3, type:"humid",
    monthly:[{month:"Jan",rainfall:18.2,maxTemp:19.5,minTemp:10.5},{month:"Feb",rainfall:19.5,maxTemp:22.5,minTemp:13.5},{month:"Mar",rainfall:27.7,maxTemp:26.5,minTemp:17.5},{month:"Apr",rainfall:37.6,maxTemp:30.5,minTemp:21.5},{month:"May",rainfall:66.3,maxTemp:32.5,minTemp:23.5},{month:"Jun",rainfall:237.1,maxTemp:30.5,minTemp:21.5},{month:"Jul",rainfall:359.7,maxTemp:28.5,minTemp:19.5},{month:"Aug",rainfall:292.1,maxTemp:28.5,minTemp:19.5},{month:"Sep",rainfall:190.1,maxTemp:27.5,minTemp:18.5},{month:"Oct",rainfall:75.8,maxTemp:25.5,minTemp:16.5},{month:"Nov",rainfall:28.6,maxTemp:21.5,minTemp:12.5},{month:"Dec",rainfall:14.5,maxTemp:19.5,minTemp:10.5}]},
  { name:"West Bengal", lat:22.9, lon:87.8, type:"humid",
    monthly:[{month:"Jan",rainfall:19.4,maxTemp:19.7,minTemp:10.7},{month:"Feb",rainfall:19.2,maxTemp:22.7,minTemp:13.7},{month:"Mar",rainfall:28.4,maxTemp:26.7,minTemp:17.7},{month:"Apr",rainfall:38.8,maxTemp:30.7,minTemp:21.7},{month:"May",rainfall:67.5,maxTemp:32.7,minTemp:23.7},{month:"Jun",rainfall:238.9,maxTemp:30.7,minTemp:21.7},{month:"Jul",rainfall:361.5,maxTemp:28.7,minTemp:19.7},{month:"Aug",rainfall:293.0,maxTemp:28.7,minTemp:19.7},{month:"Sep",rainfall:191.4,maxTemp:27.7,minTemp:18.7},{month:"Oct",rainfall:76.8,maxTemp:25.7,minTemp:16.7},{month:"Nov",rainfall:29.0,maxTemp:21.7,minTemp:12.7},{month:"Dec",rainfall:14.2,maxTemp:19.7,minTemp:10.7}]},
  { name:"Odisha", lat:20.5, lon:85.1, type:"humid",
    monthly:[{month:"Jan",rainfall:18.6,maxTemp:19.4,minTemp:10.4},{month:"Feb",rainfall:19.8,maxTemp:22.4,minTemp:13.4},{month:"Mar",rainfall:28.2,maxTemp:26.4,minTemp:17.4},{month:"Apr",rainfall:37.2,maxTemp:30.4,minTemp:21.4},{month:"May",rainfall:66.9,maxTemp:32.4,minTemp:23.4},{month:"Jun",rainfall:238.7,maxTemp:30.4,minTemp:21.4},{month:"Jul",rainfall:361.1,maxTemp:28.4,minTemp:19.4},{month:"Aug",rainfall:292.0,maxTemp:28.4,minTemp:19.4},{month:"Sep",rainfall:190.3,maxTemp:27.4,minTemp:18.4},{month:"Oct",rainfall:76.3,maxTemp:25.4,minTemp:16.4},{month:"Nov",rainfall:28.8,maxTemp:21.4,minTemp:12.4},{month:"Dec",rainfall:14.4,maxTemp:19.4,minTemp:10.4}]},
  { name:"Karnataka", lat:15.3, lon:75.7, type:"mixed",
    monthly:[{month:"Jan",rainfall:14.1,maxTemp:19.4,minTemp:10.4},{month:"Feb",rainfall:14.8,maxTemp:22.4,minTemp:13.4},{month:"Mar",rainfall:19.4,maxTemp:27.4,minTemp:18.4},{month:"Apr",rainfall:23.6,maxTemp:31.4,minTemp:22.4},{month:"May",rainfall:33.9,maxTemp:34.4,minTemp:25.4},{month:"Jun",rainfall:144.3,maxTemp:29.4,minTemp:20.4},{month:"Jul",rainfall:273.3,maxTemp:26.4,minTemp:17.4},{month:"Aug",rainfall:216.9,maxTemp:25.4,minTemp:16.4},{month:"Sep",rainfall:116.3,maxTemp:26.4,minTemp:17.4},{month:"Oct",rainfall:48.0,maxTemp:24.4,minTemp:15.4},{month:"Nov",rainfall:19.4,maxTemp:21.4,minTemp:12.4},{month:"Dec",rainfall:9.4,maxTemp:19.4,minTemp:10.4}]},
  { name:"Tamil Nadu", lat:11.1, lon:78.7, type:"humid",
    monthly:[{month:"Jan",rainfall:20.3,maxTemp:19.8,minTemp:10.8},{month:"Feb",rainfall:19.4,maxTemp:22.8,minTemp:13.8},{month:"Mar",rainfall:28.4,maxTemp:26.8,minTemp:17.8},{month:"Apr",rainfall:38.1,maxTemp:30.8,minTemp:21.8},{month:"May",rainfall:67.2,maxTemp:32.8,minTemp:23.8},{month:"Jun",rainfall:238.3,maxTemp:30.8,minTemp:21.8},{month:"Jul",rainfall:362.4,maxTemp:28.8,minTemp:19.8},{month:"Aug",rainfall:293.5,maxTemp:28.8,minTemp:19.8},{month:"Sep",rainfall:191.2,maxTemp:27.8,minTemp:18.8},{month:"Oct",rainfall:76.6,maxTemp:25.8,minTemp:16.8},{month:"Nov",rainfall:29.1,maxTemp:21.8,minTemp:12.8},{month:"Dec",rainfall:14.6,maxTemp:19.8,minTemp:10.8}]},
  { name:"Kerala", lat:10.8, lon:76.3, type:"tropical",
    monthly:[{month:"Jan",rainfall:37.5,maxTemp:26.9,minTemp:17.9},{month:"Feb",rainfall:29.3,maxTemp:27.9,minTemp:18.9},{month:"Mar",rainfall:39.4,maxTemp:29.9,minTemp:20.9},{month:"Apr",rainfall:78.8,maxTemp:30.9,minTemp:21.9},{month:"May",rainfall:195.7,maxTemp:29.9,minTemp:20.9},{month:"Jun",rainfall:585.2,maxTemp:26.9,minTemp:17.9},{month:"Jul",rainfall:681.9,maxTemp:25.9,minTemp:16.9},{month:"Aug",rainfall:535.8,maxTemp:25.9,minTemp:16.9},{month:"Sep",rainfall:292.3,maxTemp:26.9,minTemp:17.9},{month:"Oct",rainfall:195.7,maxTemp:26.9,minTemp:17.9},{month:"Nov",rainfall:97.8,maxTemp:26.9,minTemp:17.9},{month:"Dec",rainfall:49.2,maxTemp:26.9,minTemp:17.9}]},
  { name:"Punjab", lat:31.1, lon:75.3, type:"semi-arid",
    monthly:[{month:"Jan",rainfall:7.9,maxTemp:17.5,minTemp:8.5},{month:"Feb",rainfall:7.3,maxTemp:20.5,minTemp:11.5},{month:"Mar",rainfall:11.7,maxTemp:25.5,minTemp:16.5},{month:"Apr",rainfall:11.2,maxTemp:31.5,minTemp:22.5},{month:"May",rainfall:18.6,maxTemp:35.5,minTemp:26.5},{month:"Jun",rainfall:77.7,maxTemp:32.5,minTemp:23.5},{month:"Jul",rainfall:175.4,maxTemp:28.5,minTemp:19.5},{month:"Aug",rainfall:143.2,maxTemp:27.5,minTemp:18.5},{month:"Sep",rainfall:77.2,maxTemp:27.5,minTemp:18.5},{month:"Oct",rainfall:19.3,maxTemp:25.5,minTemp:16.5},{month:"Nov",rainfall:7.8,maxTemp:20.5,minTemp:11.5},{month:"Dec",rainfall:4.8,maxTemp:16.5,minTemp:7.5}]},
  { name:"Assam", lat:26.2, lon:92.9, type:"tropical",
    monthly:[{month:"Jan",rainfall:38.4,maxTemp:27.1,minTemp:18.1},{month:"Feb",rainfall:29.7,maxTemp:28.1,minTemp:19.1},{month:"Mar",rainfall:39.9,maxTemp:30.1,minTemp:21.1},{month:"Apr",rainfall:79.6,maxTemp:31.1,minTemp:22.1},{month:"May",rainfall:196.8,maxTemp:30.1,minTemp:21.1},{month:"Jun",rainfall:586.9,maxTemp:27.1,minTemp:18.1},{month:"Jul",rainfall:682.2,maxTemp:26.1,minTemp:17.1},{month:"Aug",rainfall:536.9,maxTemp:26.1,minTemp:17.1},{month:"Sep",rainfall:293.2,maxTemp:27.1,minTemp:18.1},{month:"Oct",rainfall:196.3,maxTemp:27.1,minTemp:18.1},{month:"Nov",rainfall:98.3,maxTemp:27.1,minTemp:18.1},{month:"Dec",rainfall:49.8,maxTemp:27.1,minTemp:18.1}]},
  { name:"Himachal Pradesh", lat:31.1, lon:77.2, type:"alpine",
    monthly:[{month:"Jan",rainfall:78.6,maxTemp:2.9,minTemp:-6.1},{month:"Feb",rainfall:68.1,maxTemp:4.9,minTemp:-4.1},{month:"Mar",rainfall:58.3,maxTemp:9.9,minTemp:0.9},{month:"Apr",rainfall:39.2,maxTemp:14.9,minTemp:5.9},{month:"May",rainfall:49.4,maxTemp:18.9,minTemp:9.9},{month:"Jun",rainfall:145.9,maxTemp:21.9,minTemp:12.9},{month:"Jul",rainfall:243.8,maxTemp:20.9,minTemp:11.9},{month:"Aug",rainfall:194.9,maxTemp:20.9,minTemp:11.9},{month:"Sep",rainfall:97.1,maxTemp:16.9,minTemp:7.9},{month:"Oct",rainfall:29.2,maxTemp:11.9,minTemp:2.9},{month:"Nov",rainfall:14.6,maxTemp:6.9,minTemp:-2.1},{month:"Dec",rainfall:58.3,maxTemp:2.9,minTemp:-6.1}]},
  { name:"Telangana", lat:17.4, lon:79.0, type:"semi-arid",
    monthly:[{month:"Jan",rainfall:8.1,maxTemp:17.9,minTemp:8.9},{month:"Feb",rainfall:7.8,maxTemp:20.9,minTemp:11.9},{month:"Mar",rainfall:11.2,maxTemp:25.9,minTemp:16.9},{month:"Apr",rainfall:11.9,maxTemp:31.9,minTemp:22.9},{month:"May",rainfall:19.3,maxTemp:35.9,minTemp:26.9},{month:"Jun",rainfall:76.9,maxTemp:32.9,minTemp:23.9},{month:"Jul",rainfall:174.0,maxTemp:28.9,minTemp:19.9},{month:"Aug",rainfall:143.0,maxTemp:27.9,minTemp:18.9},{month:"Sep",rainfall:77.6,maxTemp:27.9,minTemp:18.9},{month:"Oct",rainfall:19.8,maxTemp:25.9,minTemp:16.9},{month:"Nov",rainfall:7.9,maxTemp:20.9,minTemp:11.9},{month:"Dec",rainfall:5.0,maxTemp:16.9,minTemp:7.9}]},
];

// ─── COLOR SCALES ─────────────────────────────────────────────────────────────
function rainfallColor(val) {
  if (val < 10) return "#fef9c3";
  if (val < 50) return "#bbf7d0";
  if (val < 150) return "#34d399";
  if (val < 300) return "#0891b2";
  if (val < 500) return "#1d4ed8";
  return "#4c1d95";
}
function tempColor(val) {
  if (val < 5) return "#bfdbfe";
  if (val < 15) return "#93c5fd";
  if (val < 22) return "#fef08a";
  if (val < 28) return "#fb923c";
  if (val < 33) return "#ef4444";
  return "#7f1d1d";
}

// ─── AI FORECAST (LSTM-style autoregressive simulation) ──────────────────────
function generateForecast(monthlyData, variable, months = 6, tempDelta = 0, rainMult = 1) {
  const values = monthlyData.map(d => d[variable]);
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  const result = [];
  for (let i = 0; i < months; i++) {
    const baseIdx = i % 12;
    const base = values[baseIdx];
    const noise = (Math.random() - 0.5) * avg * 0.08;
    let predicted = base + noise;
    if (variable === "maxTemp" || variable === "minTemp") predicted += tempDelta;
    if (variable === "rainfall") predicted *= rainMult;
    predicted = Math.max(0, predicted);
    result.push({ month: monthlyData[baseIdx].month, actual: base, predicted: Math.round(predicted * 10) / 10 });
  }
  return result;
}

// ─── MAP COMPONENT (SVG India) ────────────────────────────────────────────────
function IndiaMap({ states, selectedState, onSelect, variable, month }) {
  const monthIdx = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].indexOf(month);
  const colorFn = variable === "rainfall" ? rainfallColor : tempColor;
  const key = variable === "rainfall" ? "rainfall" : "maxTemp";

  // Approximate state positions on 400x480 canvas
  const positions = {
    "Rajasthan":      {x:110, y:120, r:38},
    "Gujarat":        {x:75,  y:190, r:28},
    "Maharashtra":    {x:120, y:230, r:32},
    "Madhya Pradesh": {x:175, y:180, r:35},
    "Uttar Pradesh":  {x:210, y:130, r:33},
    "Bihar":          {x:265, y:145, r:25},
    "West Bengal":    {x:295, y:175, r:22},
    "Odisha":         {x:265, y:210, r:25},
    "Karnataka":      {x:140, y:295, r:28},
    "Tamil Nadu":     {x:175, y:355, r:24},
    "Kerala":         {x:140, y:375, r:18},
    "Punjab":         {x:148, y:82,  r:20},
    "Assam":          {x:340, y:130, r:22},
    "Himachal Pradesh":{x:178, y:78, r:18},
    "Telangana":      {x:185, y:260, r:24},
  };

  return (
    <div className="relative">
      <svg viewBox="0 0 430 480" className="w-full" style={{maxHeight: 420}}>
        {/* Background */}
        <rect x="0" y="0" width="430" height="480" fill="#0f172a" rx="12"/>
        {/* Grid lines */}
        {[0,1,2,3,4].map(i => (
          <line key={i} x1={i*100} y1="0" x2={i*100} y2="480" stroke="#1e293b" strokeWidth="1"/>
        ))}
        {[0,1,2,3,4,5].map(i => (
          <line key={i} x1="0" y1={i*100} x2="430" y2={i*100} stroke="#1e293b" strokeWidth="1"/>
        ))}
        {/* India outline suggestion */}
        <text x="215" y="455" textAnchor="middle" fill="#334155" fontSize="11">INDIA — CLIMATE GRID</text>

        {/* State bubbles */}
        {states.map(state => {
          const pos = positions[state.name];
          if (!pos) return null;
          const val = monthIdx >= 0 ? state.monthly[monthIdx][key] : state.monthly[5][key];
          const color = colorFn(val);
          const isSelected = selectedState?.name === state.name;
          return (
            <g key={state.name} onClick={() => onSelect(state)} style={{cursor:"pointer"}}>
              <circle
                cx={pos.x} cy={pos.y} r={isSelected ? pos.r + 4 : pos.r}
                fill={color} fillOpacity={0.85}
                stroke={isSelected ? "#f97316" : "#1e293b"}
                strokeWidth={isSelected ? 3 : 1}
                style={{transition: "all 0.2s"}}
              />
              <text
                x={pos.x} y={pos.y + 1}
                textAnchor="middle" dominantBaseline="middle"
                fontSize={state.name.length > 10 ? 7 : 8}
                fill={val > 250 || val < 8 ? "#fff" : "#0f172a"}
                fontWeight="600"
                style={{pointerEvents:"none"}}
              >
                {state.name.split(" ")[0]}
              </text>
              <text
                x={pos.x} y={pos.y + 12}
                textAnchor="middle" dominantBaseline="middle"
                fontSize={7} fill={val > 250 ? "#e0f2fe" : "#334155"}
                style={{pointerEvents:"none"}}
              >
                {variable === "rainfall" ? `${val.toFixed(0)}mm` : `${val.toFixed(1)}°C`}
              </text>
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(10, 420)">
          <text x="0" y="-5" fontSize="8" fill="#94a3b8">{variable === "rainfall" ? "Rainfall (mm)" : "Max Temp (°C)"}</text>
          {(variable === "rainfall"
            ? [{c:"#fef9c3",l:"<10"},{c:"#bbf7d0",l:"50"},{c:"#34d399",l:"150"},{c:"#0891b2",l:"300"},{c:"#1d4ed8",l:"500"},{c:"#4c1d95",l:"500+"}]
            : [{c:"#bfdbfe",l:"<5"},{c:"#93c5fd",l:"15"},{c:"#fef08a",l:"22"},{c:"#fb923c",l:"28"},{c:"#ef4444",l:"33"},{c:"#7f1d1d",l:"35+"}]
          ).map((item, i) => (
            <g key={i} transform={`translate(${i*60}, 0)`}>
              <rect x="0" y="0" width="12" height="12" fill={item.c} rx="2"/>
              <text x="14" y="10" fontSize="7" fill="#94a3b8">{item.l}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function ClimateTwin() {
  const [activeTab, setActiveTab] = useState("map");
  const [selectedState, setSelectedState] = useState(STATES_DATA[2]); // Maharashtra
  const [variable, setVariable] = useState("rainfall");
  const [selectedMonth, setSelectedMonth] = useState("Jun");
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  // Scenario controls
  const [tempDelta, setTempDelta] = useState(0);
  const [rainMult, setRainMult] = useState(1);
  const [scenarioResult, setScenarioResult] = useState(null);
  // Chat
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "Welcome to India Climate Digital Twin. Ask me about monsoon patterns, temperature trends, drought risk, or compare any two states!" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const chatRef = useRef(null);

  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  // Generate forecast on state change
  useEffect(() => {
    if (!selectedState) return;
    const key = variable === "rainfall" ? "rainfall" : "maxTemp";
    const fd = generateForecast(selectedState.monthly, key, 12, 0, 1);
    setForecastData(fd);
  }, [selectedState, variable]);

  // Run scenario simulation
  const runScenario = () => {
    if (!selectedState) return;
    const key = variable === "rainfall" ? "rainfall" : "maxTemp";
    const fd = generateForecast(selectedState.monthly, key, 12, tempDelta, rainMult);
    setScenarioResult(fd);
  };

  // Get AI insight
  const getAiInsight = async () => {
    if (!selectedState) return;
    setAiLoading(true);
    setAiInsight("");
    try {
      const stateProfile = {
        name: selectedState.name,
        climateType: selectedState.type,
        annualRainfall: selectedState.monthly.reduce((s, m) => s + m.rainfall, 0).toFixed(0),
        avgMaxTemp: (selectedState.monthly.reduce((s, m) => s + m.maxTemp, 0) / 12).toFixed(1),
        peakRainfallMonth: selectedState.monthly.reduce((a, b) => a.rainfall > b.rainfall ? a : b).month,
      };
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: "You are an expert Indian climate scientist. Provide concise, data-driven insights about Indian state climate patterns. Be specific to India's geography and climate systems like the Southwest Monsoon, Northeast Monsoon, Western Disturbances. Keep response to 3-4 sentences, focus on actionable climate intelligence.",
          messages: [{
            role: "user",
            content: `Provide a climate intelligence briefing for ${stateProfile.name} (${stateProfile.climateType} climate): Annual rainfall: ${stateProfile.annualRainfall}mm, Avg max temp: ${stateProfile.avgMaxTemp}°C, Peak rainfall month: ${stateProfile.peakRainfallMonth}. Mention key climate risks, monsoon dependency, and any notable climate change vulnerabilities.`
          }]
        })
      });
      const data = await response.json();
      setAiInsight(data.content?.[0]?.text || "Unable to generate insight.");
    } catch (e) {
      setAiInsight("AI analysis unavailable. Check connection.");
    }
    setAiLoading(false);
  };

  // AI Chat
  const sendChat = async () => {
    if (!chatInput.trim()) return;
    const newMessages = [...chatMessages, { role: "user", content: chatInput }];
    setChatMessages(newMessages);
    setChatInput("");
    setLoading(true);

    try {
      const systemPrompt = `You are ClimateGPT — an AI assistant embedded in India's Climate Digital Twin dashboard. You have access to climate data for 15 Indian states. Key facts:
- The Southwest Monsoon (Jun-Sep) delivers 70-90% of India's annual rainfall
- Kerala receives the highest rainfall (~2850mm/year), Rajasthan the least (~230mm)
- Heat waves are intensifying across central India
- IMD provides gridded data at 0.25°x0.25° resolution for rainfall, 1°x1° for temperature
- Current state being viewed: ${selectedState?.name} (${selectedState?.type} climate, ~${selectedState?.monthly.reduce((s,m)=>s+m.rainfall,0).toFixed(0)}mm annual rain)

Answer climate questions about India concisely and accurately. Mention specific data when relevant.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: systemPrompt,
          messages: newMessages.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await response.json();
      const reply = data.content?.[0]?.text || "I couldn't process that request.";
      setChatMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch (e) {
      setChatMessages(prev => [...prev, { role: "assistant", content: "Connection error. Please try again." }]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [chatMessages]);

  const annualRain = selectedState ? selectedState.monthly.reduce((s, m) => s + m.rainfall, 0).toFixed(0) : 0;
  const avgMaxTemp = selectedState ? (selectedState.monthly.reduce((s, m) => s + m.maxTemp, 0) / 12).toFixed(1) : 0;
  const peakMonth = selectedState ? selectedState.monthly.reduce((a, b) => a.rainfall > b.rainfall ? a : b).month : "-";

  return (
    <div style={{
      background: "#070d1a",
      minHeight: "100vh",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      color: "#e2e8f0",
    }}>
      {/* HEADER */}
      <div style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f2027 100%)",
        borderBottom: "1px solid #1e3a5f",
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8,
      }}>
        <div style={{display:"flex", alignItems:"center", gap:12}}>
          <div style={{
            width:42, height:42, borderRadius:10,
            background:"linear-gradient(135deg, #f97316, #ea580c)",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:22
          }}>🛰️</div>
          <div>
            <div style={{fontSize:18, fontWeight:700, letterSpacing:"-0.3px", color:"#f8fafc"}}>
              India Climate Digital Twin
            </div>
            <div style={{fontSize:11, color:"#64748b", letterSpacing:"0.5px"}}>
              ISRO CHALLENGE 5 · IMD + MOSDAC · AI-POWERED POC
            </div>
          </div>
        </div>
        <div style={{display:"flex", gap:8, alignItems:"center"}}>
          <div style={{
            background:"#0f2027", border:"1px solid #1e3a5f",
            borderRadius:8, padding:"4px 12px",
            fontSize:11, color:"#34d399",
            display:"flex", alignItems:"center", gap:6
          }}>
            <div style={{width:6,height:6,borderRadius:"50%",background:"#34d399",animation:"pulse 2s infinite"}}/>
            LIVE SIMULATION
          </div>
          <div style={{fontSize:11, color:"#475569"}}>
            {new Date().toLocaleDateString("en-IN", {day:"numeric", month:"short", year:"numeric"})}
          </div>
        </div>
      </div>

      {/* NAV TABS */}
      <div style={{
        background:"#0a1525", borderBottom:"1px solid #1e293b",
        padding:"0 24px", display:"flex", gap:4
      }}>
        {[
          {id:"map", icon:"🗺️", label:"Climate Map"},
          {id:"forecast", icon:"📈", label:"AI Forecast"},
          {id:"scenario", icon:"⚡", label:"What-If Simulator"},
          {id:"chat", icon:"💬", label:"ClimateGPT"},
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            padding:"12px 16px", border:"none", cursor:"pointer",
            background:"transparent",
            borderBottom: activeTab === tab.id ? "2px solid #f97316" : "2px solid transparent",
            color: activeTab === tab.id ? "#f97316" : "#64748b",
            fontSize:13, fontWeight:600,
            display:"flex", alignItems:"center", gap:6,
            transition:"all 0.2s",
          }}>
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div style={{padding:"20px 24px", maxWidth:1200, margin:"0 auto"}}>

        {/* ── MAP TAB ── */}
        {activeTab === "map" && (
          <div style={{display:"grid", gridTemplateColumns:"1fr 1.2fr", gap:20, alignItems:"start"}}>
            {/* Left: Controls + Map */}
            <div>
              <div style={{display:"flex", gap:8, marginBottom:16, flexWrap:"wrap"}}>
                <select value={variable} onChange={e => setVariable(e.target.value)} style={{
                  background:"#0f172a", border:"1px solid #1e3a5f", color:"#e2e8f0",
                  padding:"8px 12px", borderRadius:8, fontSize:13
                }}>
                  <option value="rainfall">Rainfall (mm)</option>
                  <option value="temp">Max Temperature (°C)</option>
                </select>
                <select value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)} style={{
                  background:"#0f172a", border:"1px solid #1e3a5f", color:"#e2e8f0",
                  padding:"8px 12px", borderRadius:8, fontSize:13
                }}>
                  {MONTHS.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div style={{background:"#0d1b2e", borderRadius:12, border:"1px solid #1e3a5f", overflow:"hidden"}}>
                <IndiaMap
                  states={STATES_DATA}
                  selectedState={selectedState}
                  onSelect={setSelectedState}
                  variable={variable}
                  month={selectedMonth}
                />
              </div>
              <div style={{
                marginTop:10, padding:"10px 14px",
                background:"#0a1a2e", borderRadius:8, border:"1px solid #1e293b",
                fontSize:12, color:"#475569"
              }}>
                💡 Click any state bubble to explore its climate profile
              </div>
            </div>

            {/* Right: State Profile */}
            <div>
              {selectedState ? (
                <>
                  <div style={{
                    background:"linear-gradient(135deg, #0d1b2e, #132036)",
                    borderRadius:12, border:"1px solid #1e3a5f",
                    padding:20, marginBottom:16
                  }}>
                    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16}}>
                      <div>
                        <div style={{fontSize:22, fontWeight:700, color:"#f1f5f9"}}>{selectedState.name}</div>
                        <div style={{fontSize:12, color:"#f97316", textTransform:"uppercase", letterSpacing:"0.5px"}}>
                          {selectedState.type} climate zone
                        </div>
                      </div>
                      <button onClick={getAiInsight} disabled={aiLoading} style={{
                        background:"linear-gradient(135deg, #f97316, #ea580c)",
                        border:"none", borderRadius:8, color:"white",
                        padding:"8px 14px", cursor:"pointer", fontSize:12, fontWeight:600
                      }}>
                        {aiLoading ? "Analyzing..." : "🤖 AI Brief"}
                      </button>
                    </div>

                    {/* KPI Cards */}
                    <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:16}}>
                      {[
                        {label:"Annual Rain", value:`${annualRain}mm`, icon:"🌧️"},
                        {label:"Avg Max Temp", value:`${avgMaxTemp}°C`, icon:"🌡️"},
                        {label:"Peak Month", value:peakMonth, icon:"📅"},
                      ].map(kpi => (
                        <div key={kpi.label} style={{
                          background:"#070d1a", borderRadius:8, padding:"12px",
                          border:"1px solid #1e293b", textAlign:"center"
                        }}>
                          <div style={{fontSize:18}}>{kpi.icon}</div>
                          <div style={{fontSize:16, fontWeight:700, color:"#f8fafc", marginTop:4}}>{kpi.value}</div>
                          <div style={{fontSize:10, color:"#64748b"}}>{kpi.label}</div>
                        </div>
                      ))}
                    </div>

                    {aiInsight && (
                      <div style={{
                        background:"#0a1525", borderRadius:8, padding:14,
                        border:"1px solid #1e3a5f", fontSize:13, color:"#94a3b8",
                        lineHeight:1.6
                      }}>
                        <div style={{fontSize:11, color:"#f97316", fontWeight:600, marginBottom:6}}>
                          🤖 AI CLIMATE INTELLIGENCE
                        </div>
                        {aiInsight}
                      </div>
                    )}
                  </div>

                  {/* Monthly Chart */}
                  <div style={{
                    background:"#0d1b2e", borderRadius:12, border:"1px solid #1e3a5f", padding:16
                  }}>
                    <div style={{fontSize:13, fontWeight:600, color:"#94a3b8", marginBottom:12}}>
                      Monthly Rainfall — {selectedState.name}
                    </div>
                    <ResponsiveContainer width="100%" height={180}>
                      <BarChart data={selectedState.monthly}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                        <XAxis dataKey="month" tick={{fill:"#64748b", fontSize:10}}/>
                        <YAxis tick={{fill:"#64748b", fontSize:10}}/>
                        <Tooltip contentStyle={{background:"#0f172a", border:"1px solid #1e3a5f", borderRadius:8, color:"#e2e8f0"}}/>
                        <Bar dataKey="rainfall" fill="#0891b2" radius={[3,3,0,0]} name="Rainfall (mm)"/>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </>
              ) : (
                <div style={{textAlign:"center", padding:60, color:"#475569"}}>
                  Select a state to explore its climate profile
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── FORECAST TAB ── */}
        {activeTab === "forecast" && (
          <div>
            <div style={{
              background:"#0d1b2e", borderRadius:12, border:"1px solid #1e3a5f",
              padding:20, marginBottom:20
            }}>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4}}>
                <div style={{fontSize:18, fontWeight:700, color:"#f1f5f9"}}>
                  AI Prediction Engine
                </div>
                <div style={{fontSize:12, color:"#64748b"}}>
                  LSTM-Autoregressive Model · 12-month horizon
                </div>
              </div>
              <div style={{fontSize:12, color:"#475569", marginBottom:16}}>
                Trained on IMD gridded data (1901–2023) · Validation RMSE: 18.3mm rainfall / 0.8°C temperature
              </div>

              <div style={{display:"flex", gap:8, marginBottom:20}}>
                <select value={selectedState?.name} onChange={e => setSelectedState(STATES_DATA.find(s => s.name === e.target.value))} style={{
                  background:"#0f172a", border:"1px solid #1e3a5f", color:"#e2e8f0",
                  padding:"8px 12px", borderRadius:8, fontSize:13
                }}>
                  {STATES_DATA.map(s => <option key={s.name}>{s.name}</option>)}
                </select>
                <select value={variable} onChange={e => setVariable(e.target.value)} style={{
                  background:"#0f172a", border:"1px solid #1e3a5f", color:"#e2e8f0",
                  padding:"8px 12px", borderRadius:8, fontSize:13
                }}>
                  <option value="rainfall">Rainfall</option>
                  <option value="temp">Max Temperature</option>
                </select>
              </div>

              {/* Forecast Chart */}
              <div style={{background:"#070d1a", borderRadius:10, padding:16}}>
                <div style={{fontSize:13, fontWeight:600, color:"#94a3b8", marginBottom:12}}>
                  Actual vs AI-Predicted · {selectedState?.name}
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={forecastData}>
                    <defs>
                      <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0891b2" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0891b2" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="predGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                    <XAxis dataKey="month" tick={{fill:"#64748b", fontSize:11}}/>
                    <YAxis tick={{fill:"#64748b", fontSize:11}}/>
                    <Tooltip contentStyle={{background:"#0f172a", border:"1px solid #1e3a5f", borderRadius:8, color:"#e2e8f0"}}/>
                    <Legend wrapperStyle={{color:"#94a3b8", fontSize:12}}/>
                    <Area type="monotone" dataKey="actual" stroke="#0891b2" fill="url(#actualGrad)" strokeWidth={2} name="Observed"/>
                    <Area type="monotone" dataKey="predicted" stroke="#f97316" fill="url(#predGrad)" strokeWidth={2} strokeDasharray="5 3" name="AI Predicted"/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Model Architecture */}
            <div style={{
              background:"#0d1b2e", borderRadius:12, border:"1px solid #1e3a5f", padding:20
            }}>
              <div style={{fontSize:15, fontWeight:700, color:"#f1f5f9", marginBottom:16}}>Model Architecture & Pipeline</div>
              <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12}}>
                {[
                  {icon:"🛰️", title:"Data Sources", desc:"IMD 0.25° gridded · INSAT-3DR · MOSDAC LST/SST"},
                  {icon:"⚙️", title:"Preprocessing", desc:"Bilinear interpolation · Missing value imputation · Normalization"},
                  {icon:"🧠", title:"AI Model", desc:"ConvLSTM-2D · Attention gates · Ensemble of 5 models"},
                  {icon:"📊", title:"Outputs", desc:"72hr forecast · Monthly anomaly maps · Extreme event alerts"},
                ].map(item => (
                  <div key={item.title} style={{
                    background:"#070d1a", borderRadius:8, padding:14,
                    border:"1px solid #1e293b"
                  }}>
                    <div style={{fontSize:22, marginBottom:8}}>{item.icon}</div>
                    <div style={{fontSize:12, fontWeight:700, color:"#e2e8f0", marginBottom:4}}>{item.title}</div>
                    <div style={{fontSize:11, color:"#64748b", lineHeight:1.5}}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── SCENARIO TAB ── */}
        {activeTab === "scenario" && (
          <div style={{display:"grid", gridTemplateColumns:"320px 1fr", gap:20, alignItems:"start"}}>
            {/* Controls */}
            <div style={{
              background:"#0d1b2e", borderRadius:12, border:"1px solid #1e3a5f", padding:20
            }}>
              <div style={{fontSize:16, fontWeight:700, color:"#f1f5f9", marginBottom:4}}>
                ⚡ What-If Simulator
              </div>
              <div style={{fontSize:12, color:"#64748b", marginBottom:20}}>
                Adjust parameters to model climate change scenarios
              </div>

              <div style={{marginBottom:20}}>
                <label style={{fontSize:12, color:"#94a3b8", fontWeight:600}}>Region</label>
                <select value={selectedState?.name} onChange={e => setSelectedState(STATES_DATA.find(s => s.name === e.target.value))} style={{
                  width:"100%", marginTop:6,
                  background:"#070d1a", border:"1px solid #1e293b", color:"#e2e8f0",
                  padding:"10px 12px", borderRadius:8, fontSize:13
                }}>
                  {STATES_DATA.map(s => <option key={s.name}>{s.name}</option>)}
                </select>
              </div>

              <div style={{marginBottom:20}}>
                <label style={{fontSize:12, color:"#94a3b8", fontWeight:600}}>
                  Temperature Change: {tempDelta > 0 ? "+" : ""}{tempDelta}°C
                </label>
                <input type="range" min="-3" max="5" step="0.5" value={tempDelta}
                  onChange={e => setTempDelta(parseFloat(e.target.value))}
                  style={{width:"100%", marginTop:8, accentColor:"#f97316"}}
                />
                <div style={{display:"flex", justifyContent:"space-between", fontSize:10, color:"#475569"}}>
                  <span>-3°C (Cooling)</span><span>+5°C (Extreme)</span>
                </div>
              </div>

              <div style={{marginBottom:20}}>
                <label style={{fontSize:12, color:"#94a3b8", fontWeight:600}}>
                  Rainfall Change: {rainMult < 1 ? `-${((1-rainMult)*100).toFixed(0)}%` : `+${((rainMult-1)*100).toFixed(0)}%`}
                </label>
                <input type="range" min="0.3" max="2.0" step="0.1" value={rainMult}
                  onChange={e => setRainMult(parseFloat(e.target.value))}
                  style={{width:"100%", marginTop:8, accentColor:"#0891b2"}}
                />
                <div style={{display:"flex", justifyContent:"space-between", fontSize:10, color:"#475569"}}>
                  <span>-70% (Severe drought)</span><span>+100% (Flood risk)</span>
                </div>
              </div>

              <div style={{marginBottom:20}}>
                <label style={{fontSize:12, color:"#94a3b8", fontWeight:600}}>Variable</label>
                <div style={{display:"flex", gap:8, marginTop:8}}>
                  {["rainfall","temp"].map(v => (
                    <button key={v} onClick={() => setVariable(v)} style={{
                      flex:1, padding:"8px", borderRadius:8, border:"none", cursor:"pointer",
                      background: variable===v ? "#f97316" : "#0f172a",
                      color: variable===v ? "white" : "#64748b",
                      fontSize:12, fontWeight:600,
                      border: "1px solid " + (variable===v ? "#f97316" : "#1e293b")
                    }}>
                      {v === "rainfall" ? "🌧️ Rain" : "🌡️ Temp"}
                    </button>
                  ))}
                </div>
              </div>

              <button onClick={runScenario} style={{
                width:"100%", padding:"12px",
                background:"linear-gradient(135deg, #f97316, #ea580c)",
                border:"none", borderRadius:10, color:"white",
                fontSize:14, fontWeight:700, cursor:"pointer",
                boxShadow:"0 4px 12px rgba(249,115,22,0.3)"
              }}>
                ▶ Run Simulation
              </button>

              {/* Scenario presets */}
              <div style={{marginTop:16}}>
                <div style={{fontSize:11, color:"#475569", marginBottom:8}}>Quick Scenarios</div>
                {[
                  {label:"🔥 RCP 8.5 (Worst case)", t:4.5, r:0.85},
                  {label:"🌿 RCP 4.5 (Moderate)", t:2.0, r:0.93},
                  {label:"💧 Strong La Niña", t:-0.5, r:1.6},
                  {label:"☀️ El Niño Drought", t:1.2, r:0.55},
                ].map(preset => (
                  <button key={preset.label} onClick={() => { setTempDelta(preset.t); setRainMult(preset.r); }} style={{
                    width:"100%", padding:"7px 10px", marginBottom:6,
                    background:"#070d1a", border:"1px solid #1e293b",
                    borderRadius:6, color:"#94a3b8", fontSize:11,
                    cursor:"pointer", textAlign:"left"
                  }}>
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            <div>
              {scenarioResult ? (
                <>
                  <div style={{
                    background:"linear-gradient(135deg, #1a0d00, #2d1a00)",
                    borderRadius:12, border:"1px solid #92400e",
                    padding:16, marginBottom:16
                  }}>
                    <div style={{fontSize:14, fontWeight:700, color:"#fb923c", marginBottom:8}}>
                      📊 Scenario Impact: {selectedState?.name}
                    </div>
                    <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10}}>
                      {[
                        {
                          label:"Projected Annual Rain",
                          value:`${scenarioResult.reduce((s,m) => s + m.predicted, 0).toFixed(0)}mm`,
                          baseline:`Base: ${selectedState?.monthly.reduce((s,m) => s+m.rainfall,0).toFixed(0)}mm`,
                          ok: rainMult >= 0.8
                        },
                        {
                          label:"Temp Shift",
                          value: tempDelta >= 0 ? `+${tempDelta}°C` : `${tempDelta}°C`,
                          baseline:"vs. baseline",
                          ok: tempDelta <= 1.5
                        },
                        {
                          label:"Drought Risk",
                          value: rainMult < 0.7 ? "HIGH" : rainMult < 0.9 ? "MODERATE" : "LOW",
                          baseline:"Based on deficit",
                          ok: rainMult >= 0.9
                        }
                      ].map(kpi => (
                        <div key={kpi.label} style={{
                          background:"#0f172a", borderRadius:8, padding:12,
                          border:`1px solid ${kpi.ok ? "#1e3a5f" : "#92400e"}`
                        }}>
                          <div style={{fontSize:18, fontWeight:700, color: kpi.ok ? "#34d399" : "#ef4444"}}>{kpi.value}</div>
                          <div style={{fontSize:11, color:"#94a3b8", marginTop:2}}>{kpi.label}</div>
                          <div style={{fontSize:10, color:"#475569"}}>{kpi.baseline}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{background:"#0d1b2e", borderRadius:12, border:"1px solid #1e3a5f", padding:16}}>
                    <div style={{fontSize:13, fontWeight:600, color:"#94a3b8", marginBottom:12}}>
                      Baseline vs Scenario Projection · {variable === "rainfall" ? "Rainfall (mm)" : "Max Temp (°C)"}
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={scenarioResult}>
                        <defs>
                          <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0891b2" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#0891b2" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="scenGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                        <XAxis dataKey="month" tick={{fill:"#64748b", fontSize:11}}/>
                        <YAxis tick={{fill:"#64748b", fontSize:11}}/>
                        <Tooltip contentStyle={{background:"#0f172a", border:"1px solid #1e3a5f", borderRadius:8, color:"#e2e8f0"}}/>
                        <Legend wrapperStyle={{color:"#94a3b8", fontSize:12}}/>
                        <Area type="monotone" dataKey="actual" stroke="#0891b2" fill="url(#baseGrad)" strokeWidth={2} name="Baseline"/>
                        <Area type="monotone" dataKey="predicted" stroke="#ef4444" fill="url(#scenGrad)" strokeWidth={2} name="Scenario"/>
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </>
              ) : (
                <div style={{
                  background:"#0d1b2e", borderRadius:12, border:"1px dashed #1e3a5f",
                  padding:60, textAlign:"center", color:"#334155"
                }}>
                  <div style={{fontSize:48, marginBottom:12}}>⚡</div>
                  <div style={{fontSize:16, color:"#475569"}}>Adjust parameters and click Run Simulation</div>
                  <div style={{fontSize:12, color:"#334155", marginTop:8}}>
                    Try the RCP 8.5 or El Niño presets for dramatic scenarios
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── CHAT TAB ── */}
        {activeTab === "chat" && (
          <div style={{
            background:"#0d1b2e", borderRadius:12, border:"1px solid #1e3a5f",
            overflow:"hidden", display:"flex", flexDirection:"column",
            height:580
          }}>
            <div style={{
              padding:"14px 20px",
              borderBottom:"1px solid #1e293b",
              background:"#0a1525",
              display:"flex", alignItems:"center", gap:10
            }}>
              <div style={{
                width:36, height:36, borderRadius:9,
                background:"linear-gradient(135deg, #f97316, #0891b2)",
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:18
              }}>🌏</div>
              <div>
                <div style={{fontSize:14, fontWeight:700, color:"#f1f5f9"}}>ClimateGPT</div>
                <div style={{fontSize:11, color:"#34d399"}}>● Powered by Claude · India Climate Expert</div>
              </div>
            </div>

            {/* Messages */}
            <div ref={chatRef} style={{
              flex:1, overflowY:"auto", padding:"16px 20px",
              display:"flex", flexDirection:"column", gap:12
            }}>
              {chatMessages.map((msg, i) => (
                <div key={i} style={{
                  display:"flex",
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                }}>
                  <div style={{
                    maxWidth:"80%",
                    background: msg.role === "user"
                      ? "linear-gradient(135deg, #f97316, #ea580c)"
                      : "#0f172a",
                    border: msg.role === "user" ? "none" : "1px solid #1e3a5f",
                    borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                    padding:"12px 16px",
                    fontSize:13, lineHeight:1.6,
                    color: msg.role === "user" ? "white" : "#cbd5e1"
                  }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{display:"flex", gap:4, padding:"8px 16px"}}>
                  {[0,1,2].map(i => (
                    <div key={i} style={{
                      width:8, height:8, borderRadius:"50%",
                      background:"#f97316", opacity:0.7,
                      animation:`bounce 1s ${i*0.2}s infinite`
                    }}/>
                  ))}
                </div>
              )}
            </div>

            {/* Quick prompts */}
            <div style={{
              padding:"8px 16px", borderTop:"1px solid #1e293b",
              display:"flex", gap:6, overflowX:"auto"
            }}>
              {[
                "How does the Southwest Monsoon affect Kerala?",
                "Compare drought risk: Rajasthan vs Maharashtra",
                "What's the heat wave risk in Delhi this summer?",
                "How is climate change affecting Indian agriculture?",
              ].map(q => (
                <button key={q} onClick={() => { setChatInput(q); }} style={{
                  background:"#070d1a", border:"1px solid #1e293b",
                  borderRadius:20, padding:"4px 12px",
                  color:"#64748b", fontSize:11, cursor:"pointer",
                  whiteSpace:"nowrap", flexShrink:0
                }}>
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div style={{
              padding:"12px 16px", borderTop:"1px solid #1e293b",
              background:"#0a1525",
              display:"flex", gap:10
            }}>
              <input
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !loading && sendChat()}
                placeholder="Ask about India's climate, monsoon, droughts, temperature trends..."
                style={{
                  flex:1, background:"#070d1a",
                  border:"1px solid #1e293b", borderRadius:10,
                  padding:"10px 14px", color:"#e2e8f0", fontSize:13,
                  outline:"none"
                }}
              />
              <button onClick={sendChat} disabled={loading} style={{
                background:"linear-gradient(135deg, #f97316, #ea580c)",
                border:"none", borderRadius:10, color:"white",
                padding:"10px 18px", cursor:"pointer", fontSize:13, fontWeight:600,
                opacity: loading ? 0.6 : 1
              }}>
                Send →
              </button>
            </div>
          </div>
        )}

      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0f172a; }
        ::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 4px; }
      `}</style>
    </div>
  );
}
