package org.example.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class GeminiService {
    private final RestClient restClient;
    private final String model;
    private final String apiKey;
    private final ObjectMapper objectMapper;

    public GeminiService(@Value("${gemini.api.url}") String apiUrl,
                         @Value("${gemini.api.model}") String model,
                         @Value("${gemini.api.key}") String apiKey,
                         ObjectMapper objectMapper) {
        this.apiKey = apiKey;
        this.model = model;
        this.objectMapper = objectMapper;
        this.restClient = RestClient.builder()
                .baseUrl(apiUrl)
                .build();
    }

    public String perguntar(String prompt) {
        Map<String, Object> corpoRequisicao = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(
                                Map.of("text", prompt)
                        ))
                )
        );

        String respostaJson = restClient.post()
                .uri(uriBuilder -> uriBuilder
                        .path("/{model}:generateContent")
                        .queryParam("key", apiKey)
                        .build(model))
                .contentType(MediaType.APPLICATION_JSON)
                .body(corpoRequisicao)
                .retrieve()
                .body(String.class);

        return extrairTexto(respostaJson);
    }
    private String extrairTexto(String respostaJson) {
        try {
            JsonNode raiz = objectMapper.readTree(respostaJson);
            return raiz.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();
        } catch (Exception e) {
            throw new RuntimeException("Falha ao ler resposta da API Gemini", e);
        }
    }
}
