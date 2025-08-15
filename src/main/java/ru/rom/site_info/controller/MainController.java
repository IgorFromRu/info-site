package ru.rom.site_info.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import ru.rom.site_info.dto.RepairRequest;
import ru.rom.site_info.telegrambot.TelegramService;

@Controller
public class MainController {

    private static final Logger logger = LoggerFactory.getLogger(MainController.class);

    private final TelegramService telegramService;

    public MainController(TelegramService telegramService) {
        this.telegramService = telegramService;
    }

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("request", new RepairRequest());
        return "index";
    }

    @PostMapping("/submit-request")
    public String submitRequest(@ModelAttribute RepairRequest request) {
        logger.info("Новая заявка от: {}", request.getName());
        logger.info("Телефон: {}", request.getPhone());

        // Отправка в Telegram
        telegramService.sendRequest(request);

        return "redirect:/success";
    }

    @GetMapping("/success")
    public String success() {
        return "success";
    }
}
