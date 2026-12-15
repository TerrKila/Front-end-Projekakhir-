// Integration seam for marketplace orders. Official API access/partner credentials
// and your backend webhook are required before GrabFood/ShopeeFood can sync live.
export const channelAdapters = {
 website: { label:'Website', async fetchOrders(){ return []; } },
 grabfood: { label:'GrabFood', async fetchOrders(){ return []; } },
 shopeefood: { label:'ShopeeFood', async fetchOrders(){ return []; } }
};
// Recommended flow: marketplace webhook -> your backend -> GET /orders?source=...
// Never place marketplace secrets or private API keys in this browser app.
