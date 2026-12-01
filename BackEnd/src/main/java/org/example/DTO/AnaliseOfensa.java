package org.example.DTO;

import java.util.List;

public record AnaliseOfensa(
        boolean ofensivo,
        String severidade, // NENHUMA, BAIXA, MEDIA, ALTA
        List<String> categorias,
        String motivo
) {}
