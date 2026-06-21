// GET /api/price?symbol=NVDA — fetch live price from Yahoo Finance
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');
  
  if (!symbol) {
    return Response.json({ error: 'Symbol required' }, { status: 400 });
  }

  try {
    // Yahoo Finance v8 API (free, no key needed)
    const res = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=3mo`,
      { 
        headers: { 'User-Agent': 'Mozilla/5.0' },
        next: { revalidate: 60 } // cache for 60 seconds
      }
    );
    
    if (!res.ok) throw new Error(`Yahoo API error: ${res.status}`);
    const data = await res.json();
    
    const result = data.chart?.result?.[0];
    if (!result) throw new Error('No data returned');
    
    const meta = result.meta;
    const quotes = result.indicators?.quote?.[0] || {};
    const timestamps = result.timestamp || [];
    
    // Get latest values
    const closes = quotes.close?.filter(v => v != null) || [];
    const volumes = quotes.volume?.filter(v => v != null) || [];
    const highs = quotes.high?.filter(v => v != null) || [];
    const lows = quotes.low?.filter(v => v != null) || [];
    
    const currentPrice = meta.regularMarketPrice;
    const previousClose = meta.chartPreviousClose || meta.previousClose;
    const change = currentPrice - previousClose;
    const changePercent = (change / previousClose) * 100;
    
    // Calculate simple technicals
    const sma20 = closes.length >= 20 
      ? closes.slice(-20).reduce((a, b) => a + b, 0) / 20 : null;
    const sma50 = closes.length >= 50 
      ? closes.slice(-50).reduce((a, b) => a + b, 0) / 50 : null;
    
    // RSI calculation (14-period)
    let rsi = null;
    if (closes.length >= 15) {
      let gains = 0, losses = 0;
      for (let i = closes.length - 14; i < closes.length; i++) {
        const diff = closes[i] - closes[i - 1];
        if (diff > 0) gains += diff;
        else losses += Math.abs(diff);
      }
      const avgGain = gains / 14;
      const avgLoss = losses / 14;
      rsi = avgLoss === 0 ? 100 : Math.round(100 - (100 / (1 + avgGain / avgLoss)));
    }
    
    // 52-week high/low
    const fiftyTwoWeekHigh = meta.fiftyTwoWeekHigh;
    const fiftyTwoWeekLow = meta.fiftyTwoWeekLow;
    
    // Volume analysis
    const avgVolume = volumes.length >= 20
      ? Math.round(volumes.slice(-20).reduce((a, b) => a + b, 0) / 20) : null;
    const latestVolume = volumes[volumes.length - 1];
    const volumeVsAvg = avgVolume ? ((latestVolume / avgVolume - 1) * 100).toFixed(1) : null;

    return Response.json({
      symbol,
      price: currentPrice,
      previousClose,
      change: change.toFixed(2),
      changePercent: changePercent.toFixed(2),
      currency: meta.currency,
      exchange: meta.exchangeName,
      marketState: meta.marketState,
      fiftyTwoWeekHigh,
      fiftyTwoWeekLow,
      technicals: {
        sma20: sma20?.toFixed(2),
        sma50: sma50?.toFixed(2),
        rsi,
        aboveSma20: currentPrice > sma20,
        aboveSma50: sma50 ? currentPrice > sma50 : null,
        volumeVsAvg,
        latestVolume,
      },
      priceHistory: closes.slice(-60).map((c, i) => ({
        price: c?.toFixed(2),
        date: timestamps[timestamps.length - 60 + i] 
          ? new Date(timestamps[timestamps.length - 60 + i] * 1000).toISOString().split('T')[0]
          : null,
      })).filter(p => p.price && p.date),
      lastChecked: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
