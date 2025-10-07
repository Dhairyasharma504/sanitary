import axios from 'axios';
import config from './config';

export const sendTelegram = (message, chat = config.telegramChatId) => {
  return new Promise((resolve, reject) => {
    axios
      .post(`https://api.telegram.org/bot${config.telegramToken}/sendMessage`, {
        parse_mode: 'Markdown',
        disable_web_page_preview: true,
        chat_id: chat,
        text: message,
      })
      .then((response) => {
        if (!response.data.ok) {
          reject(response.data.result);
        }

        resolve({
          id: response.data.result.message_id,
          status: response.data.ok,
        });
      })
      .catch((error) => {
        reject(error);
      });
  });
};
