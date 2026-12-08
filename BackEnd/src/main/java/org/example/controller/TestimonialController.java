package org.example.controller;

import jakarta.validation.Valid;
import org.example.DTO.TestimonialRequest;
import org.example.DTO.TestimonialResponse;
import org.example.DTO.TestimonialSubmissionResponse;
import org.example.service.TestimonialService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/testimonials")
@CrossOrigin(origins = "${app.cors.allowed-origin:http://localhost:5173}")
public class TestimonialController {
    private final TestimonialService testimonialService;

    public TestimonialController(TestimonialService testimonialService) {
        this.testimonialService = testimonialService;
    }

    @GetMapping
    public List<TestimonialResponse> findAll() {
        return testimonialService.findAll();
    }

    @PostMapping
    public ResponseEntity<TestimonialSubmissionResponse> submit(@Valid @RequestBody TestimonialRequest request) {
        TestimonialSubmissionResponse response = testimonialService.submit(request);
        HttpStatus status = response.approved() ? HttpStatus.CREATED : HttpStatus.UNPROCESSABLE_ENTITY;
        return ResponseEntity.status(status).body(response);
    }
}