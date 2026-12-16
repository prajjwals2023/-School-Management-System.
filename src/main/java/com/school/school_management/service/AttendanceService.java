
package com.school.school_management.service;

import com.school.school_management.entity.Attendance;
import com.school.school_management.entity.Student;
import com.school.school_management.repository.AttendanceRepository;
import com.school.school_management.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            StudentRepository studentRepository) {

        this.attendanceRepository = attendanceRepository;
        this.studentRepository = studentRepository;
    }

    // Mark attendance
    public Attendance markAttendance(Long studentId, LocalDate attendanceDate, String status) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        boolean alreadyMarked = attendanceRepository
                .existsByStudentIdAndAttendanceDate(studentId, attendanceDate);

        if (alreadyMarked) {
            throw new RuntimeException("Attendance already marked for this student today");
        }

        Attendance attendance = new Attendance();
        attendance.setStudent(student);
        attendance.setAttendanceDate(attendanceDate);
        attendance.setStatus(status);

        return attendanceRepository.save(attendance);
    }

    // Get attendance for a particular date
    public List<Attendance> getAttendanceByDate(LocalDate date) {
        return attendanceRepository.findByAttendanceDate(date);
    }

    // Get attendance history of a student
    public List<Attendance> getStudentAttendance(Long studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }

    // Get total attendance records for a date
    public long getTotalAttendanceRecords(LocalDate date) {
        return attendanceRepository.countByAttendanceDate(date);
    }

    // Get present attendance records for a date
    public long getPresentAttendanceRecords(LocalDate date) {
        return attendanceRepository.countByAttendanceDateAndStatus(date, "Present");
    }

    // Calculate attendance percentage
    public double getAttendancePercentage(LocalDate date) {

        long totalRecords = getTotalAttendanceRecords(date);
        long presentRecords = getPresentAttendanceRecords(date);

        if (totalRecords == 0) {
            return 0.0;
        }

        return Math.round((presentRecords * 1000.0) / totalRecords) / 10.0;
    }
}
