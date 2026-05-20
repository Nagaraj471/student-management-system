package com.example.student_management.service;

import com.example.student_management.entity.Enrollment;
import com.example.student_management.exception.DuplicateEnrollmentException;
import com.example.student_management.repository.EnrollmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EnrollmentService {
    private final EnrollmentRepository enrollmentRepository;

    public EnrollmentService(EnrollmentRepository enrollmentRepository) {
        this.enrollmentRepository = enrollmentRepository;
    }
    public Enrollment saveEnrollment(
            Enrollment enrollment
    ){
       Integer studentId=enrollment.getStudent().getId();
       Integer courseId=enrollment.getCourse().getId();
       boolean exists=enrollmentRepository.existsByStudentIdAndCourseId(studentId,courseId);
       if(exists){
           throw new DuplicateEnrollmentException("Student alredy enrolled in this course");
       }
       return enrollmentRepository.save(enrollment);
    }
    public List<Enrollment> getAllEnrollments(){
        return enrollmentRepository.findAll();
    }
}

