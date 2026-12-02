import { describe, expect, it } from "vitest";
import { deliverRichMessage } from "./deliver";
import type { ReplyMarkup, TelegramApiClient, TelegramMessage } from "./telegram-api";

class RecordingApi {
  widgets: string[] = [];
  messages: string[] = [];
  deleted: number[] = [];
  failWidget = false;

  async deleteMessage(params: { messageId: number }): Promise<boolean> {
    this.deleted.push(params.messageId);
    return true;
  }

  async sendWidget(params: { html: string }): Promise<TelegramMessage> {
    if (this.failWidget) {
      throw new Error("widget rejected");
    }
    this.widgets.push(params.html);
    return { message_id: 1, chat: { id: 1, type: "private" }, date: 0 };
  }

  async sendMessage(params: { text: string }): Promise<TelegramMessage> {
    this.messages.push(params.text);
    return { message_id: 2, chat: { id: 1, type: "private" }, date: 0 };
  }
}

describe("deliverRichMessage", () => {
  it("sends a widget in a private chat", async () => {
    const api = new RecordingApi();
    await deliverRichMessage(api as unknown as TelegramApiClient, {
      chatId: 1,
      chatType: "private",
      text: "<pre>narrow</pre>",
      widgetHtml: "<table><tr><td>full</td></tr></table>"
    });
    expect(api.widgets).toHaveLength(1);
    expect(api.messages).toHaveLength(0);
  });

  it("falls back to text when the widget is rejected", async () => {
    const api = new RecordingApi();
    api.failWidget = true;
    await deliverRichMessage(api as unknown as TelegramApiClient, {
      chatId: 1,
      chatType: "private",
      text: "<pre>narrow</pre>",
      widgetHtml: "<table></table>",
      replaceMessageId: 9
    });
    expect(api.deleted).toEqual([9]);
    expect(api.widgets).toHaveLength(0);
    expect(api.messages).toEqual(["<pre>narrow</pre>"]);
  });

  it("never sends a widget to a channel", async () => {
    const api = new RecordingApi();
    await deliverRichMessage(api as unknown as TelegramApiClient, {
      chatId: "@cup",
      chatType: "channel",
      text: "<pre>narrow</pre>",
      widgetHtml: "<table></table>",
      replyMarkup: { inline_keyboard: [] } satisfies ReplyMarkup
    });
    expect(api.widgets).toHaveLength(0);
    expect(api.messages).toEqual(["<pre>narrow</pre>"]);
  });
});
