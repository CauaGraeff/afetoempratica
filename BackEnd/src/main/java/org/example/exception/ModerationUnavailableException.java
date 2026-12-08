package org.example.exception;

public class ModerationUnavailableException extends RuntimeException {
    public ModerationUnavailableException(String message, Throwable cause) {
        super(message, cause);
    }
}