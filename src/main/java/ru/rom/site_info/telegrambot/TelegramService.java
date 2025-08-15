package ru.rom.site_info.telegrambot;

import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.telegram.telegrambots.bots.DefaultBotOptions;
import org.telegram.telegrambots.bots.TelegramLongPollingBot;
import org.telegram.telegrambots.meta.TelegramBotsApi;
import org.telegram.telegrambots.meta.api.methods.send.SendMessage;
import org.telegram.telegrambots.meta.api.objects.Update;
import org.telegram.telegrambots.meta.exceptions.TelegramApiException;
import org.telegram.telegrambots.updatesreceivers.DefaultBotSession;
import ru.rom.site_info.dto.RepairRequest;


@Service
public class TelegramService extends TelegramLongPollingBot {

    private static final Logger logger = LoggerFactory.getLogger(TelegramService.class);

    @Value("${telegram.bot.token}")
    private String botToken;

    @Value("${telegram.bot.username}")
    private String botUsername;

    @Value("${telegram.chat.id}")
    private String chatId;

    public TelegramService() {
        super(new DefaultBotOptions());
    }

    @PostConstruct
    public void init() {
        try {
            TelegramBotsApi botsApi = new TelegramBotsApi(DefaultBotSession.class);
            botsApi.registerBot(this);
            logger.info("Telegram бот успешно зарегистрирован");
        } catch (TelegramApiException e) {
            logger.error("Ошибка при регистрации Telegram бота", e);
        }
    }

    @Override
    public String getBotUsername() {
        return botUsername;
    }

    @Override
    public String getBotToken() {
        return botToken;
    }

    @Override
    public void onUpdateReceived(Update update) {
        // Обработка входящих сообщений не требуется, если бот только отправляет уведомления
    }

    public void sendRequest(RepairRequest request) {
        String messageText = String.format(
                "📌 Новая заявка на ремонт!\n\n" +
                        "👤 Имя: %s\n" +
                        "📞 Телефон: %s\n",
                request.getName(),
                request.getPhone()
        );

        SendMessage message = new SendMessage();
        message.setChatId(chatId);
        message.setText(messageText);

        try {
            execute(message);
            logger.info("Сообщение успешно отправлено в Telegram");
        } catch (TelegramApiException e) {
            logger.error("Ошибка при отправке сообщения в Telegram", e);
        }
    }
}
