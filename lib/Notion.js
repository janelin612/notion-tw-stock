import { Client } from "@notionhq/client";

const ICON = {
  UP: "🟥",
  DOWN: "🟩",
  FLAT: "⬜",
};

export default class Notion {
  notionClient ;

  constructor(api_key) {
    this.notionClient = new Client({
      auth: api_key,
      fetch: (input, init) => globalThis.fetch(input, init),
    });
  }

  async queryAllPages(dbid) {
    const results = [];
    let cursor;

    do {
      const pages = await this.notionClient.databases.query({
        database_id: dbid,
        start_cursor: cursor,
      });
      results.push(...pages.results);
      cursor = pages.has_more ? pages.next_cursor : undefined;
    } while (cursor);

    return results;
  }

  async updateStock(id, diff, props) {
    const icon = diff > 0 ? ICON.UP : diff < 0 ? ICON.DOWN : ICON.FLAT;
    return await this.notionClient.pages.update({
      page_id: id,
      icon: { type: "emoji", emoji: icon },
      properties: props,
    });
  }
}
