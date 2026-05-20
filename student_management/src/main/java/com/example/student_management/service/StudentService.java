package com.example.student_management.service;

import com.example.student_management.entity.Student;
import com.example.student_management.exception.StudentNotFoundException;
import com.example.student_management.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {
    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }
    public Student saveStudent(Student student){
        return studentRepository.save(student);
    }
    public List<Student> getAllStudents(){
        return studentRepository.findAll();
    }
    public Student updateStudent(Integer id,Student updatedStudent){
        Student student;
        student = studentRepository.findById(id).orElseThrow(()->
                new StudentNotFoundException(
                        "student not found with id"+ id
                ));
        student.setName(updatedStudent.getName());
        student.setEmail(updatedStudent.getEmail());
        student.setPhone(updatedStudent.getPhone());
        return studentRepository.save(student);
    }
    public void deleteStudent(Integer id){
        studentRepository.deleteById(id);
    }
}
