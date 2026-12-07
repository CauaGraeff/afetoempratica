package org.example.controller;

import org.example.DTO.AnaliseOfensa;
import org.example.service.ModerationService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/moderacao")
public class ModeracaoController {

    private final ModerationService moderationService;

    public ModeracaoController(ModerationService moderationService) {
        this.moderationService = moderationService;
    }

    @PostMapping("/analisar")
    public AnaliseOfensa analisarTexto(@RequestBody TextoRequest request) {
        return moderationService.analisarOfensa(request.texto());
    }

    public record TextoRequest(String texto) {
    }
}
