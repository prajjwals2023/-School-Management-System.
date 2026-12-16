
package com.school.school_management.service;

import com.school.school_management.entity.Fee;
import com.school.school_management.entity.Student;
import com.school.school_management.repository.FeeRepository;
import com.school.school_management.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FeeService {

    private final FeeRepository feeRepository;
    private final StudentRepository studentRepository;

    public FeeService(
            FeeRepository feeRepository,
            StudentRepository studentRepository) {

        this.feeRepository = feeRepository;
        this.studentRepository = studentRepository;
    }

    // Add a fee record
    public Fee addFee(Fee fee) {

        Long studentId = fee.getStudent().getId();

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        fee.setStudent(student);

        return feeRepository.save(fee);
    }

    // Get all fee records
    public List<Fee> getAllFees() {
        return feeRepository.findAll();
    }

    // Get fee by ID
    public Fee getFeeById(Long id) {
        return feeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fee record not found"));
    }

    // Get fees of a particular student
    public List<Fee> getFeesByStudent(Long studentId) {
        return feeRepository.findByStudentId(studentId);
    }

    // Update a fee record
    public Fee updateFee(Long id, Fee updatedFee) {

        Fee existingFee = getFeeById(id);

        existingFee.setAmount(updatedFee.getAmount());
        existingFee.setDueDate(updatedFee.getDueDate());
        existingFee.setStatus(updatedFee.getStatus());

        return feeRepository.save(existingFee);
    }

    // Delete a fee record
    public void deleteFee(Long id) {
        feeRepository.deleteById(id);
    }

    // Calculate total fees collected
    public double getTotalFeesCollected() {

        return feeRepository.findByStatus("Paid")
                .stream()
                .mapToDouble(Fee::getAmount)
                .sum();
    }

    // Calculate total pending fees
    public double getTotalPendingFees() {

        return feeRepository.findByStatus("Pending")
                .stream()
                .mapToDouble(Fee::getAmount)
                .sum();
    }

    // Count all fee records
    public long getTotalFeeRecords() {
        return feeRepository.count();
    }

}
