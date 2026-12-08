package org.example.DTO;

import org.example.entity.TabelaComentario;

import java.time.LocalDate;

public record TestimonialResponse(
        long id,
        String message,
        String author,
        LocalDate createdAt
) {
    public static TestimonialResponse fromEntity(TabelaComentario testimonial) {
        return new TestimonialResponse(
                testimonial.getId_comentario(),
                testimonial.getComentario(),
                testimonial.getNome(),
                testimonial.getData_comentario()
        );
    }
}