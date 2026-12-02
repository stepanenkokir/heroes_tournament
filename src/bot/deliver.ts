import type {
  ReplyMarkup,
  TelegramApiClient,
  TelegramChat,
  TelegramMessage
} from "./telegram-api";
import { widgetHtmlFits } from "./text-layout";

export async function deliverRichMessage(
  api: TelegramApiClient,
  params: {
    chatId: number | string;
    chatType: TelegramChat["type"];
    text: string;
    widgetHtml?: string | null;
    replyMarkup?: ReplyMarkup;
    replaceMessageId?: number;
  }
): Promise<TelegramMessage> {
  if (params.replaceMessageId != null) {
    try {
      await api.deleteMessage({
        chatId: params.chatId,
        messageId: params.replaceMessageId
      });
    } catch {
      // The previous message may already be gone.
    }
  }

  const html = params.widgetHtml ?? "";
  if (params.chatType === "private" && html && widgetHtmlFits(html)) {
    try {
      return await api.sendWidget({
        chatId: params.chatId,
        html,
        replyMarkup: params.replyMarkup
      });
    } catch {
      // A client that rejects widgets still receives the narrow table.
    }
  }

  return api.sendMessage({
    chatId: params.chatId,
    text: params.text,
    replyMarkup: params.replyMarkup
  });
}
