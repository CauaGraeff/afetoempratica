package org.example.DTO;

public record TestimonialSubmissionResponse(
        boolean approved,
        TestimonialResponse testimonial,
        String message
) {
}