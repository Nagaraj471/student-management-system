package com.example.student_management.controller;

import com.example.student_management.entity.Marks;
import com.example.student_management.service.MarksService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/marks")
@CrossOrigin("*")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    private Marks addMarks(
            @RequestBody Marks marks
    ){
        return marksService.saveMarks(marks);
    }

    @GetMapping
    private List<Marks> getAllMarks(){
        return marksService.getAllMarks();
    }

    @PostMapping("/procedure")
    public String addMarksUsingProcedure(
            @RequestParam Integer marks,
            @RequestParam Integer enrollmentId
    ){
        marksService.savemarksUsingProcedure(marks,enrollmentId);
        return "Marks saved using procedure";
    }


}
