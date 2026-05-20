package com.example.student_management.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import com.example.student_management.exception.StudentNotFoundException;

import java.awt.image.ImageProducer;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import org.springframework.web.bind.MethodArgumentNotValidException;
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(StudentNotFoundException.class)
    public ResponseEntity<Map<String,Object>> handleStudentNotFound(
            StudentNotFoundException ex
    ){
        Map<String,Object> error=new HashMap<>();
        error.put("timestamp", LocalDateTime.now());

        error.put("message",ex.getMessage());

        error.put("status", HttpStatus.NOT_FOUND.value());
        return new ResponseEntity<>(
                error,
                HttpStatus.NOT_FOUND
        );
    }
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String,String>> handleValidation(
            MethodArgumentNotValidException ex
    ){
        Map<String,String> errors=new HashMap<>();
        ex.getBindingResult()
                .getFieldErrors()
                .forEach(error->{
                    errors.put(
                            error.getField(),
                            error.getDefaultMessage()
                    );
                });
        return new ResponseEntity<>(
                errors,
                HttpStatus.BAD_REQUEST
        );
    }
    @ExceptionHandler(DuplicateEnrollmentException.class)
    public ResponseEntity<Map<String,Object>> handleDuplicateEnrollment(
            DuplicateEnrollmentException ex
    ){
        Map<String,Object> err=new HashMap<>();
        err.put("message",ex.getMessage());
        err.put("status",409);
        return new ResponseEntity<>(err,HttpStatus.CONFLICT);
    }


}
