package org.example.DTO;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TestimonialRequest(
        @NotBlank
        @Size(min = 10, max = 560)
        String message,
        @Size(max = 40)
        String author
) {
}