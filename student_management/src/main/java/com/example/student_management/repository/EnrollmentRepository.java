package com.example.student_management.repository;

import com.example.student_management.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnrollmentRepository extends JpaRepository<Enrollment,Integer> {
    boolean existsByStudentIdAndCourseId(
            Integer syudent_id,
            Integer course_id
    );
}
