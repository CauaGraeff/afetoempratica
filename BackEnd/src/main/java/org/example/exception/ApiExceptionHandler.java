package org.example.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class ApiExceptionHandler {
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationError() {
        return ResponseEntity.badRequest().body(Map.of("message", "Os dados do depoimento são inválidos."));
    }

    @ExceptionHandler(ModerationUnavailableException.class)
    public ResponseEntity<Map<String, String>> handleModerationUnavailable() {
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(Map.of("message", "A moderação está indisponível. Tente novamente em instantes."));
    }
}