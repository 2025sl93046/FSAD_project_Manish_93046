package com.detention.portal.controller;

import com.detention.portal.entity.Prisoner;
import com.detention.portal.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/release/daily")
    public ResponseEntity<List<Prisoner>> getDailyReleaseReport(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return ResponseEntity.ok(reportService.getDailyReleaseReport(date));
    }

    @GetMapping("/release/monthly")
    public ResponseEntity<List<Prisoner>> getMonthlyReleaseReport(
            @RequestParam int year,
            @RequestParam int month) {
        return ResponseEntity.ok(reportService.getMonthlyReleaseReport(year, month));
    }

    @GetMapping("/prisoners/active")
    public ResponseEntity<List<Prisoner>> getActivePrisoners() {
        return ResponseEntity.ok(reportService.getActivePrisoners());
    }

    @GetMapping("/prisoners/released")
    public ResponseEntity<List<Prisoner>> getReleasedPrisoners() {
        return ResponseEntity.ok(reportService.getReleasedPrisoners());
    }
}
