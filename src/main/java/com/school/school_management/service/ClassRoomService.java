
package com.school.school_management.service;

import com.school.school_management.entity.ClassRoom;
import com.school.school_management.repository.ClassRoomRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClassRoomService {

    private final ClassRoomRepository classRoomRepository;

    public ClassRoomService(ClassRoomRepository classRoomRepository) {
        this.classRoomRepository = classRoomRepository;
    }

    // Get all classes
    public List<ClassRoom> getAllClasses() {
        return classRoomRepository.findAll();
    }

    // Add a class
    public ClassRoom addClass(ClassRoom classRoom) {
        return classRoomRepository.save(classRoom);
    }

    // Get class by ID
    public ClassRoom getClassById(Long id) {
        return classRoomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Class not found"));
    }

    // Update class
    public ClassRoom updateClass(Long id, ClassRoom updatedClass) {
        ClassRoom classRoom = getClassById(id);

        classRoom.setClassName(updatedClass.getClassName());
        classRoom.setSection(updatedClass.getSection());
        classRoom.setRoomNumber(updatedClass.getRoomNumber());

        return classRoomRepository.save(classRoom);
    }

    // Delete class
    public void deleteClass(Long id) {
        ClassRoom classRoom = getClassById(id);
        classRoomRepository.delete(classRoom);
    }

    // Count classes
    public long getTotalClasses() {
        return classRoomRepository.count();
    }
}
