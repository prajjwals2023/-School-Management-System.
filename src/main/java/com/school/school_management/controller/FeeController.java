
package com.school.school_management.controller;

import com.school.school_management.entity.Fee;
import com.school.school_management.service.FeeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fees")
@CrossOrigin(origins = "http://localhost:5173")
public class FeeController {

    private final FeeService feeService;

    public FeeController(FeeService feeService) {
        this.feeService = feeService;
    }

    // Add a fee record
    @PostMapping
    public Fee addFee(@RequestBody Fee fee) {
        return feeService.addFee(fee);
    }

    // Get all fee records
    @GetMapping
    public List<Fee> getAllFees() {
        return feeService.getAllFees();
    }

    // Get fee by ID
    @GetMapping("/{id}")
    public Fee getFeeById(@PathVariable Long id) {
        return feeService.getFeeById(id);
    }

    // Get fees belonging to a student
    @GetMapping("/student/{studentId}")
    public List<Fee> getFeesByStudent(@PathVariable Long studentId) {
        return feeService.getFeesByStudent(studentId);
    }

    // Update a fee record
    @PutMapping("/{id}")
    public Fee updateFee(
            @PathVariable Long id,
            @RequestBody Fee fee) {
        return feeService.updateFee(id, fee);
    }

    // Delete a fee record
    @DeleteMapping("/{id}")
    public String deleteFee(@PathVariable Long id) {
        feeService.deleteFee(id);
        return "Fee record deleted successfully";
    }

    // Get total fees collected
    @GetMapping("/total-collected")
    public double getTotalFeesCollected() {
        return feeService.getTotalFeesCollected();
    }

    @GetMapping("/total-pending")
    public double getTotalPendingFees() {
        return feeService.getTotalPendingFees();
    }

    @GetMapping("/count")
    public long getTotalFeeRecords() {
        return feeService.getTotalFeeRecords();
    }

}
