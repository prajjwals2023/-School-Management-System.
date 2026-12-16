
package com.school.school_management.controller;

import com.school.school_management.entity.Attendance;
import com.school.school_management.service.AttendanceService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:5173")

public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    // Mark attendance
    @PostMapping
    public Attendance markAttendance(@RequestBody AttendanceRequest request) {

        return attendanceService.markAttendance(
                request.getStudentId(),
                request.getAttendanceDate(),
                request.getStatus()
        );
    }

    // Get attendance by date
    @GetMapping
    public List<Attendance> getAttendanceByDate(
            @RequestParam LocalDate date) {

        return attendanceService.getAttendanceByDate(date);
    }

    // Get attendance history of a student
    @GetMapping("/student/{studentId}")
    public List<Attendance> getStudentAttendance(
            @PathVariable Long studentId) {

        return attendanceService.getStudentAttendance(studentId);
    }

    @GetMapping("/summary")
    public Map<String, Object> getAttendanceSummary(
            @RequestParam LocalDate date) {

        Map<String, Object> summary = new HashMap<>();

        summary.put("totalRecords",
                attendanceService.getTotalAttendanceRecords(date));

        summary.put("presentCount",
                attendanceService.getPresentAttendanceRecords(date));

        summary.put("attendancePercentage",
                attendanceService.getAttendancePercentage(date));

        return summary;
    }

    // Request data received from React
    public static class AttendanceRequest {

        private Long studentId;
        private LocalDate attendanceDate;
        private String status;

        public Long getStudentId() {
            return studentId;
        }

        public void setStudentId(Long studentId) {
            this.studentId = studentId;
        }

        public LocalDate getAttendanceDate() {
            return attendanceDate;
        }

        public void setAttendanceDate(LocalDate attendanceDate) {
            this.attendanceDate = attendanceDate;
        }

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }
    }
}
