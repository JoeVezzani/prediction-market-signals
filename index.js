const API_KEY = process.env.LUNARCRUSH_API_KEY;

async function getTopicData(keyword) {
  const res = await fetch(
    `https://lunarcrush.com/api4/public/topic/${encodeURIComponent(keyword)}/v1`,
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );
  return res.json();
}

async function getTimeSeries(keyword) {
  const res = await fetch(
    `https://lunarcrush.com/api4/public/topic/${encodeURIComponent(keyword)}/time-series/v1`,
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );
  return res.json();
}

async function getTopicPosts(keyword) {
  const res = await fetch(
    `https://lunarcrush.com/api4/public/topic/${encodeURIComponent(keyword)}/posts/v1`,
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );
  return res.json();
}

async function analyzeMarket(topic) {
  const data = await getTopicData(topic);
  
  console.log(`\n${topic.toUpperCase()} - Prediction Market Signal`);
  console.log("=".repeat(50));
  console.log(`Mentions (24h):    ${data.data?.num_posts?.toLocaleString() || "N/A"}`);
  console.log(`Engagements:       ${data.data?.interactions?.toLocaleString() || "N/A"}`);
  console.log(`Sentiment:         ${data.data?.sentiment || "N/A"}% bullish`);
  console.log(`Contributors:      ${data.data?.num_contributors?.toLocaleString() || "N/A"}`);
}

async function compareTopics(topics) {
  const results = [];
  
  for (const topic of topics) {
    const data = await getTopicData(topic);
    results.push({
      topic,
      sentiment: data.data?.sentiment || 0,
      mentions: data.data?.num_posts || 0,
      engagements: data.data?.interactions || 0,
    });
  }
  
  console.log(`\nPrediction Market Sentiment Scanner\n`);
  console.log(`${"Topic".padEnd(25)} ${"Sentiment".padStart(10)} ${"Mentions".padStart(10)} ${"Engagements".padStart(15)}`);
  console.log("-".repeat(65));
  
  for (const r of results) {
    const signal = r.sentiment > 65 ? "BULLISH" : r.sentiment < 45 ? "BEARISH" : "NEUTRAL";
    console.log(
      `${r.topic.padEnd(25)} ${(r.sentiment + "%").padStart(10)} ${r.mentions.toLocaleString().padStart(10)} ${r.engagements.toLocaleString().padStart(15)}  [${signal}]`
    );
  }
  
  // Check for divergences
  if (results.length >= 2) {
    const sorted = [...results].sort((a, b) => b.sentiment - a.sentiment);
    const gap = sorted[0].sentiment - sorted[sorted.length - 1].sentiment;
    if (gap > 15) {
      console.log(`\nDIVERGENCE: ${gap}-point sentiment gap between "${sorted[0].topic}" (${sorted[0].sentiment}%) and "${sorted[sorted.length-1].topic}" (${sorted[sorted.length-1].sentiment}%)`);
    }
  }
}

const defaults = ["tariffs", "bitcoin", "recession", "inflation", "interest rates"];
const topics = process.argv.length > 2 ? process.argv.slice(2) : defaults;
compareTopics(topics);
