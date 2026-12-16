
package com.school.school_management.controller;

import com.school.school_management.entity.ClassRoom;
import com.school.school_management.service.ClassRoomService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
@CrossOrigin(origins = "http://localhost:5173")
public class ClassRoomController {

    private final ClassRoomService classRoomService;

    public ClassRoomController(ClassRoomService classRoomService) {
        this.classRoomService = classRoomService;
    }

    // Get all classes
    @GetMapping
    public List<ClassRoom> getAllClasses() {
        return classRoomService.getAllClasses();
    }

    // Add class
    @PostMapping
    public ClassRoom addClass(@RequestBody ClassRoom classRoom) {
        return classRoomService.addClass(classRoom);
    }

    // Get class by ID
    @GetMapping("/{id}")
    public ClassRoom getClassById(@PathVariable Long id) {
        return classRoomService.getClassById(id);
    }

    // Update class
    @PutMapping("/{id}")
    public ClassRoom updateClass(
            @PathVariable Long id,
            @RequestBody ClassRoom classRoom) {
        return classRoomService.updateClass(id, classRoom);
    }

    // Delete class
    @DeleteMapping("/{id}")
    public String deleteClass(@PathVariable Long id) {
        classRoomService.deleteClass(id);
        return "Class deleted successfully";
    }

    // Count classes
    @GetMapping("/count")
    public long getTotalClasses() {
        return classRoomService.getTotalClasses();
    }
}
