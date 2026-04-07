# Prediction Market Signals

Use social sentiment data to generate prediction market signals with the [LunarCrush](https://lunarcrush.com) API.

Tracks 50M+ social posts per hour across X, Reddit, TikTok, YouTube, Instagram, and 10K+ news sources to detect sentiment shifts, volume spikes, and cross-topic divergences.

## Quick Start

```bash
git clone https://github.com/JoeVezzani/prediction-market-signals.git
cd prediction-market-signals
```

Grab an API key at [lunarcrush.com/developers](https://lunarcrush.com/developers).

```bash
# Scan sentiment across prediction market topics
LUNARCRUSH_API_KEY=your_key node index.js

# Custom topics
LUNARCRUSH_API_KEY=your_key node index.js "tariffs" "bitcoin" "gold" "sp500"

# Set up alerts for sentiment shifts and volume spikes (run on cron)
LUNARCRUSH_API_KEY=your_key node alert.js
```

## More

- API docs: [lunarcrush.com/developers/api](https://lunarcrush.com/developers/api)
- MCP server (use with Claude): [lunarcrush.com/mcp](https://lunarcrush.com/mcp)

## License

MIT
