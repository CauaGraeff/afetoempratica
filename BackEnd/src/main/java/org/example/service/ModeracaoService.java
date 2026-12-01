package org.example.service;


import com.fasterxml.jackson.databind.ObjectMapper;
import org.example.DTO.AnaliseOfensa;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ModeracaoService {

    private final GeminiService geminiService;
    private final ObjectMapper objectMapper;

    public ModeracaoService(GeminiService geminiService, ObjectMapper objectMapper) {
        this.geminiService = geminiService;
        this.objectMapper = objectMapper;
    }

    public AnaliseOfensa analisarTexto(String texto) {
        if (texto == null || texto.isBlank()) {
            return new AnaliseOfensa(false, "NENHUMA", List.of(), "Texto vazio");
        }

        String prompt = """
                Analise o texto abaixo e identifique se há ofensa, discurso de ódio, ameaça, assédio ou xingamento.
                Responda APENAS um JSON válido sem markdown neste exato formato:
                {"ofensivo": false, "severidade": "NENHUMA", "categorias": [], "motivo": "explicação curta"}

                Valores válidos para severidade: NENHUMA, BAIXA, MEDIA, ALTA.
                Exemplos de categorias: XINGAMENTO, AMEACA, DISCURSO_DE_ODIO, ASSEDIO, SPAM.

                Texto: "%s"
                """.formatted(texto);

        try {
            String respostaIa = geminiService.perguntar(prompt);
            String jsonLimpo = respostaIa
                    .replace("```json", "")
                    .replace("```", "")
                    .trim();

            return objectMapper.readValue(jsonLimpo, AnaliseOfensa.class);
        } catch (Exception e) {
            return new AnaliseOfensa(false, "NENHUMA", List.of("ERRO_ANALISE"), "Falha ao analisar com IA");
        }
    }
}