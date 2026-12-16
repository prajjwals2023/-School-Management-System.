
package com.school.school_management.repository;

import com.school.school_management.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByAttendanceDate(LocalDate attendanceDate);

    List<Attendance> findByStudentId(Long studentId);

    List<Attendance> findByAttendanceDateAndStatus(
            LocalDate attendanceDate,
            String status
    );

    boolean existsByStudentIdAndAttendanceDate(
            Long studentId,
            LocalDate attendanceDate
    );

    long countByAttendanceDate(LocalDate attendanceDate);

    long countByAttendanceDateAndStatus(
            LocalDate attendanceDate,
            String status
    );
}
