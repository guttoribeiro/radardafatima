exports.handler = async function(event) {
  const url = event.queryStringParameters && event.queryStringParameters.url;
  if (!url) {
    return { statusCode: 400, body: 'Missing url parameter' };
  }
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; RadarBot/1.0)' },
      signal: AbortSignal.timeout(10000)
    });
    const text = await response.text();
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
      },
      body: text
    };
  } catch(e) {
    return { statusCode: 500, body: 'Fetch error: ' + e.message };
  }
};
