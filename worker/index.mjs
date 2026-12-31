const SITE = 'percagent-b13.pages.dev';
const BUILD = '574aa4c';

export default {
    async fetch(req) {
        const u = new URL(req.url);

        if (['percagent.xyz', 'cdn.percagent.xyz'].includes(u.hostname)) {
            if (!['GET', 'HEAD'].includes(req.method)) return new Response(null, { status: 405 });
            u.hostname = SITE;
            if (u.pathname === '/icon.svg') u.pathname = '/assets/perc/favicon.png';
            const isDocument = !u.pathname.includes('.') || u.pathname.endsWith('.html');
            if (isDocument) u.searchParams.set('_pa', BUILD);
            return fetch(u, { method: req.method, redirect: 'manual' });
        }

        const path = u.pathname;
        const json = (data, status = 200) => Response.json(data, {
            status,
            headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' },
        });
        if (!['GET', 'HEAD'].includes(req.method)) return json({ error: 'Method not allowed' }, 405);
        if (path === '/' || path === '/health') return json({ service: 'percagent-api', ok: true, spot: '/v1/sol-usd' });
        if (path !== '/v1/sol-usd') return json({ error: 'Not found' }, 404);

        try {
            const r = await fetch('https://api.coinbase.com/v2/prices/SOL-USD/spot', {
                signal: AbortSignal.timeout(5000),
                cf: { cacheEverything: true, cacheTtlByStatus: { '200': 5, '400-599': 0 } },
            });
            const { data } = await r.json();
            const price = Number(data.amount);
            if (r.ok && data.base === 'SOL' && data.currency === 'USD' && Number.isFinite(price) && price > 0) {
                return json({ symbol: 'SOL-USD', price, source: 'Coinbase' });
            }
        } catch {}
        return json({ error: 'Spot unavailable' }, 503);
    },
};
