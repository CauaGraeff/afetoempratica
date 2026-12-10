package org.example.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.example.DTO.AnaliseOfensa;
import org.example.exception.ModerationUnavailableException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ModerationService {
    private final GeminiService geminiService;
    private final ObjectMapper objectMapper;
    public ModerationService(GeminiService geminiService, ObjectMapper objectMapper) {
        this.geminiService = geminiService;
        this.objectMapper = objectMapper;
    }

    public AnaliseOfensa analisarOfensa(String texto) {
        if (texto == null || texto.isBlank()) {
            return new AnaliseOfensa(false, false, "Nenhuma", List.of(), "Descrição vazia");
        }
        String prompt = """
                Analise o texto abaixo e identifique se há ofensa, discurso de ódio, ameaça, assédio, xingamento ou spam    .
                Responda APENAS um JSON válido sem markdown neste exato formato:
                {"ofensivo": false, "spam": false, "severidade": "NENHUMA", "categorias": [], "motivo": "explicação curta"}

                Valores válidos para severidade: NENHUMA, BAIXA, MEDIA, ALTA.
                Exemplos de categorias: XINGAMENTO, AMEACA, DISCURSO_DE_ODIO, ASSEDIO, SPAM.
                Exemplos de spam: mensagens repetitivas, links suspeitos, promoções não solicitadas, letras aleatorias sem sentido.
                <depoimento>
                %s
                </depoimento>
                """.formatted(texto);
        try {
            String respostaBruta = geminiService.ask(prompt);
            String respostaLimpa = respostaBruta
                    .replaceFirst("^\\s*```(?:json)?\\s*", "")
                    .replaceFirst("\\s*```\\s*$", "")
                    .trim();
            AnaliseOfensa resultado = objectMapper.readValue(respostaLimpa, AnaliseOfensa.class);
            if (resultado == null) {
                throw new IllegalStateException("A análise retornou uma resposta vazia.");
            }
            return resultado;
        } catch (Exception e) {
            throw new ModerationUnavailableException("Não foi possível moderar o depoimento.", e);
        }
    }

    public String definicao(String texto) {
        return analisarOfensa(texto).motivo();
    }
}
