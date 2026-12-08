package org.example.service;

import org.example.DTO.TestimonialRequest;
import org.example.DTO.TestimonialResponse;
import org.example.DTO.TestimonialSubmissionResponse;
import org.example.entity.TabelaComentario;
import org.example.interfaces.ComentarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;

@Service
public class TestimonialService {
    private static final String APPROVED_MESSAGE = "Depoimento aprovado e publicado.";
    private static final String REJECTED_MESSAGE = "O depoimento não foi aprovado pela moderação.";

    private final ComentarioRepository comentarioRepository;
    private final ModerationService moderationService;

    public TestimonialService(ComentarioRepository comentarioRepository, ModerationService moderationService) {
        this.comentarioRepository = comentarioRepository;
        this.moderationService = moderationService;
    }

    @Transactional(readOnly = true)
    public List<TestimonialResponse> findAll() {
        return comentarioRepository.findAll().stream()
                .sorted(Comparator
                        .comparing(TabelaComentario::getData_comentario,
                                Comparator.nullsLast(Comparator.reverseOrder()))
                        .thenComparing(Comparator.comparingLong(TabelaComentario::getId_comentario).reversed()))
                .map(TestimonialResponse::fromEntity)
                .toList();
    }

    public TestimonialSubmissionResponse submit(TestimonialRequest request) {
        String message = request.message().trim();
        var moderation = moderationService.analisarOfensa(message);

        if (moderation.ofensivo() || moderation.spam()) {
            return new TestimonialSubmissionResponse(false, null, REJECTED_MESSAGE);
        }

        TabelaComentario testimonial = new TabelaComentario();
        testimonial.setComentario(message);
        testimonial.setNome(normalizeAuthor(request.author()));
        testimonial.setData_comentario(LocalDate.now());

        TabelaComentario savedTestimonial = comentarioRepository.save(testimonial);
        return new TestimonialSubmissionResponse(
                true,
                TestimonialResponse.fromEntity(savedTestimonial),
                APPROVED_MESSAGE
        );
    }

    private String normalizeAuthor(String author) {
        if (author == null || author.isBlank()) {
            return null;
        }
        return author.trim();
    }
}