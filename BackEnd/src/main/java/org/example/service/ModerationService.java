package org.example.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.example.DTO.AnaliseOfensa;
import org.example.entity.TabelaComentario;
import org.example.interfaces.ComentarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ModerationService {
    private final GeminiService geminiService;
    private final ObjectMapper objectMapper;
    private final ComentarioRepository comentarioRepository;
    public ModerationService(GeminiService geminiService, ObjectMapper objectMapper, ComentarioRepository comentarioRepository) {
        this.geminiService = geminiService;
        this.objectMapper = objectMapper;
        this.comentarioRepository = comentarioRepository;
    }

    public AnaliseOfensa analisarOfensa(String texto) {
        if (texto == null || texto.isBlank()) {
            return new AnaliseOfensa(false, "Nenhuma", List.of(), "Descrição vazia");
        }
        String prompt = """
                Analise o texto abaixo e identifique se há ofensa, discurso de ódio, ameaça, assédio ou xingamento.
                Responda APENAS um JSON válido sem markdown neste exato formato:
                {"ofensivo": false, "severidade": "NENHUMA", "categorias": [], "motivo": "explicação curta"}

                Valores válidos para severidade: NENHUMA, BAIXA, MEDIA, ALTA.
                Exemplos de categorias: XINGAMENTO, AMEACA, DISCURSO_DE_ODIO, ASSEDIO, SPAM.

                Texto: "%s"
                """.formatted(texto);
        try{
            String respostaBruta = geminiService.ask(prompt);
            String respostaLimpa = respostaBruta
                    .replace("'''json", "")
                    .replace("'''", "")
                    .trim();
            return objectMapper.readValue(respostaLimpa, AnaliseOfensa.class);
        } catch (Exception e) {
            return new AnaliseOfensa(false, "Media", List.of("ERRO_ANALISE"), "Falha ao classificar o nível de ofensa");
        }
    }
    public String definicao(String texto) {
        AnaliseOfensa resultado = analisarOfensa(texto);
        if (!resultado.ofensivo()) {
            TabelaComentario tabelaComentario = new TabelaComentario();
            tabelaComentario.setComentario(texto);
            comentarioRepository.save(tabelaComentario);
            return resultado.motivo();
        }
        else {
            return resultado.motivo();
        }
    }
}
