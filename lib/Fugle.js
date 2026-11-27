const endpoint = "https://api.fugle.tw/marketdata/v1.0/stock/intraday/quote/";

export default class Fugle {
    apiKey;
    constructor(api_key) {
        this.apiKey = api_key;
    }
    async callStockApi(stockCode) {
        const resp = await fetch(endpoint + stockCode, {
          headers: {
            "X-API-KEY": this.apiKey,
          },
        });
        return await resp.json();
    }
}
