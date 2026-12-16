
package com.school.school_management.repository;

import com.school.school_management.entity.Fee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeeRepository extends JpaRepository<Fee, Long> {

    // Find all fee records belonging to a particular student
    List<Fee> findByStudentId(Long studentId);

    // Find fee records by payment status
    List<Fee> findByStatus(String status);
}
