package com.example.student_management.service;

import com.example.student_management.entity.Marks;
import com.example.student_management.repository.MarksRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository marksRepository;

    public MarksService(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }
    public Marks saveMarks(
            Marks marks
    ){
        Marks saved=marksRepository.save(marks);
        return marksRepository.findById(saved.getId()).orElseThrow();
    }

    public List<Marks> getAllMarks(){
        return marksRepository.findAll();
    }
    public void savemarksUsingProcedure(
            Integer marks,
            Integer enrollmentId
    ){
        marksRepository.addMarksProcedure(marks,enrollmentId);
    }
}
