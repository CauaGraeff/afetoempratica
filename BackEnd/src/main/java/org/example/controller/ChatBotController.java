package org.example.controller;

import org.example.DTO.RespostaChat;
import org.example.service.ChatBotService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/chatbot")
public class ChatBotController {
    public final ChatBotService chatBotService;

    public ChatBotController(ChatBotService chatBotService) {
        this.chatBotService = chatBotService;
    }

    @PostMapping
    public RespostaChat resposta(@RequestBody ConversaRequest conversa) {
        return chatBotService.resposta(conversa.contextos());
    }

    public record ConversaRequest(List<ChatBotRequest> contextos) {}
    public record ChatBotRequest(String user, String texto) {}
}