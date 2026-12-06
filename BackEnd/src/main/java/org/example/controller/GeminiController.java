package org.example.controller;

import org.example.service.GeminiService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ai")
public class GeminiController {

    private final GeminiService chatService;

    public GeminiController(GeminiService chatService) {
        this.chatService = chatService;
    }

    @GetMapping("/chat")
    public String chat(String prompt) {
        return chatService.ask(prompt);
    }

}
