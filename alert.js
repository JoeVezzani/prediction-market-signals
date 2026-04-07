const fs = require("fs");
const API_KEY = process.env.LUNARCRUSH_API_KEY;
const STATE_FILE = "./signal_state.json";

async function getTopicData(keyword) {
  const res = await fetch(
    `https://lunarcrush.com/api4/public/topic/${encodeURIComponent(keyword)}/v1`,
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );
  return res.json();
}

function loadState() {
  try { return JSON.parse(fs.readFileSync(STATE_FILE)); }
  catch { return {}; }
}

function saveState(state) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

async function checkSignals(topics) {
  const state = loadState();
  
  for (const topic of topics) {
    const data = await getTopicData(topic);
    const current = {
      sentiment: data.data?.sentiment || 0,
      mentions: data.data?.num_posts || 0,
      engagements: data.data?.interactions || 0,
    };
    const previous = state[topic];
    
    if (previous) {
      // Sentiment shift > 10 points
      if (Math.abs(current.sentiment - previous.sentiment) > 10) {
        const dir = current.sentiment > previous.sentiment ? "UP" : "DOWN";
        console.log(`SENTIMENT SHIFT: "${topic}" ${dir} (${previous.sentiment}% -> ${current.sentiment}%)`);
      }
      // Volume spike > 2x
      if (previous.mentions > 0 && current.mentions > previous.mentions * 2) {
        console.log(`VOLUME SPIKE: "${topic}" mentions ${previous.mentions} -> ${current.mentions} (${((current.mentions/previous.mentions - 1) * 100).toFixed(0)}% increase)`);
      }
      // Engagement surge > 3x
      if (previous.engagements > 0 && current.engagements > previous.engagements * 3) {
        console.log(`ENGAGEMENT SURGE: "${topic}" engagements ${previous.engagements.toLocaleString()} -> ${current.engagements.toLocaleString()}`);
      }
    } else {
      console.log(`"${topic}": baseline set (${current.sentiment}% sentiment, ${current.mentions} mentions)`);
    }
    
    state[topic] = { ...current, timestamp: new Date().toISOString() };
  }
  
  saveState(state);
}

const defaults = ["tariffs", "bitcoin", "recession", "inflation", "interest rates"];
const topics = process.argv.length > 2 ? process.argv.slice(2) : defaults;
checkSignals(topics);
