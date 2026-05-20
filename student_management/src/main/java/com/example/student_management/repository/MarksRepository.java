package com.example.student_management.repository;

import com.example.student_management.entity.Marks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.query.Procedure;
import org.springframework.data.repository.query.Param;

public interface MarksRepository extends JpaRepository<Marks,Integer> {
    @Procedure(procedureName="AddMarks")
    void addMarksProcedure(
                @Param("p_marks") Integer marks,
                @Param("p_enrollment_id") Integer enrollmentId
    );

}
