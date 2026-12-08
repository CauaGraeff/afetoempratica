package org.example.service;

import org.example.DTO.AnaliseOfensa;
import org.example.DTO.TestimonialRequest;
import org.example.entity.TabelaComentario;
import org.example.exception.ModerationUnavailableException;
import org.example.interfaces.ComentarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.mock;

class TestimonialServiceTest {
    private ComentarioRepository comentarioRepository;
    private ModerationService moderationService;
    private TestimonialService testimonialService;

    @BeforeEach
    void setUp() {
        comentarioRepository = mock(ComentarioRepository.class);
        moderationService = mock(ModerationService.class);
        testimonialService = new TestimonialService(comentarioRepository, moderationService);
    }

    @Test
    void savesTestimonialAfterModerationApprovesIt() {
        when(moderationService.analisarOfensa(anyString()))
                .thenReturn(new AnaliseOfensa(false, "NENHUMA", List.of(), "Aprovado"));
        when(comentarioRepository.save(any(TabelaComentario.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        var response = testimonialService.submit(new TestimonialRequest("  relato válido para teste  ", "  Ana  "));

        assertTrue(response.approved());
        assertEquals("relato válido para teste", response.testimonial().message());
        assertEquals("Ana", response.testimonial().author());
        assertNotNull(response.testimonial().createdAt());
        verify(comentarioRepository).save(any(TabelaComentario.class));
    }

    @Test
    void doesNotSaveTestimonialRejectedByModeration() {
        when(moderationService.analisarOfensa(anyString()))
                .thenReturn(new AnaliseOfensa(true, "ALTA", List.of("ASSEDIO"), "Reprovado"));

        var response = testimonialService.submit(new TestimonialRequest("relato rejeitado pelo filtro", null));

        assertFalse(response.approved());
        assertEquals("O depoimento não foi aprovado pela moderação.", response.message());
        verify(comentarioRepository, never()).save(any(TabelaComentario.class));
    }

    @Test
    void doesNotSaveTestimonialWhenModerationIsUnavailable() {
        when(moderationService.analisarOfensa(anyString()))
                .thenThrow(new ModerationUnavailableException("Falha na moderação.", new RuntimeException()));

        assertThrows(ModerationUnavailableException.class,
                () -> testimonialService.submit(new TestimonialRequest("relato sem análise disponível", null)));
        verify(comentarioRepository, never()).save(any(TabelaComentario.class));
    }
}