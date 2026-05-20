package com.example.student_management.controller;

import com.example.student_management.entity.Enrollment;
import com.example.student_management.service.EnrollmentService;
import org.apache.catalina.LifecycleState;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/enrollments")
@CrossOrigin("*")
public class EnrollmentController {
    private EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    @PostMapping
    public Enrollment addEnrollment(
            @RequestBody Enrollment enrollment
    ){
        return enrollmentService.saveEnrollment(enrollment);
    }

    @GetMapping
    public List<Enrollment> getAllEnrollments(){
        return enrollmentService.getAllEnrollments();
    }
}
