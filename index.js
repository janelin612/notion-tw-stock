import Notion from "./lib/Notion.js";
import Fugle from "./lib/Fugle.js";

async function execute(env) {
  // 初始化 Notion 與 Fugle API 工具
  const notion = new Notion(env.NOTION_API_KEY);
  const fugle = new Fugle(env.FUGLE_API_KEY);

  // Notion 的資料庫欄位名稱
  const FIELD_NAME_PRICE = "現價";
  const FIELD_NAME_CODE = "Code";

  let lists = await notion.queryAllPages(env.NOTION_DATABASE_ID);

  for (const item of lists) {
    let code = item.properties[FIELD_NAME_CODE].title[0].plain_text;

    const result = await fugle.callStockApi(code);
    let price = result.closePrice ? result.closePrice : result.previousClose;
    let diff = Number(price) - Number(result.previousClose);

    item.properties[FIELD_NAME_PRICE].number = parseFloat(price);
    let props = {};
    props[FIELD_NAME_PRICE] = item.properties[FIELD_NAME_PRICE];
    await notion.updateStock(item.id, diff, props);
  }
}

export default {
  async scheduled(controller, env, ctx) {
    console.log("Cron started:", new Date().toISOString());
    try {
      await execute(env);
    } catch (error) {
      console.error("Cron failed:", error);
      throw error;
    }
  },
};
