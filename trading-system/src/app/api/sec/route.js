// GET /api/sec?symbol=NVDA — fetch latest SEC filings
import { COMPANIES } from '@/lib/data';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');
  
  const company = COMPANIES.find(c => c.symbol === symbol);
  if (!company) {
    return Response.json({ error: 'Company not found' }, { status: 404 });
  }

  try {
    const userAgent = process.env.SEC_USER_AGENT || 'TradingSystem user@example.com';
    
    // Fetch company submissions from SEC EDGAR (FREE, no API key)
    const res = await fetch(
      `https://data.sec.gov/submissions/CIK${company.cik}.json`,
      { headers: { 'User-Agent': userAgent }, next: { revalidate: 300 } }
    );
    
    if (!res.ok) throw new Error(`SEC API error: ${res.status}`);
    const data = await res.json();
    
    // Extract recent filings
    const recent = data.filings?.recent || {};
    const filings = [];
    const count = Math.min(recent.form?.length || 0, 20);
    
    for (let i = 0; i < count; i++) {
      filings.push({
        form: recent.form[i],
        date: recent.filingDate[i],
        description: recent.primaryDocDescription?.[i] || '',
        accession: recent.accessionNumber[i],
        url: `https://www.sec.gov/Archives/edgar/data/${company.cik.replace(/^0+/, '')}/${recent.accessionNumber[i].replace(/-/g, '')}/${recent.primaryDocument?.[i] || ''}`,
      });
    }

    // Highlight important filing types
    const importantTypes = ['10-K', '10-Q', '8-K', '4', 'SC 13G', 'SC 13G/A'];
    const important = filings.filter(f => importantTypes.some(t => f.form.startsWith(t)));

    return Response.json({
      company: data.name,
      ticker: data.tickers?.[0] || symbol,
      sic: data.sic,
      sicDescription: data.sicDescription,
      stateOfIncorporation: data.stateOfIncorporation,
      filings: important,
      allFilings: filings,
      insiderFilings: filings.filter(f => f.form === '4' || f.form === '3' || f.form === '5'),
      lastChecked: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
