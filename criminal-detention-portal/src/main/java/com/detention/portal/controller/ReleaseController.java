package com.detention.portal.controller;

import com.detention.portal.entity.Prisoner;
import com.detention.portal.service.ReleaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/releases")
@RequiredArgsConstructor
public class ReleaseController {

    private final ReleaseService releaseService;

    @GetMapping("/today")
    public ResponseEntity<List<Prisoner>> getReleasingToday() {
        return ResponseEntity.ok(releaseService.getReleasingToday());
    }

    @GetMapping("/week")
    public ResponseEntity<List<Prisoner>> getReleasingThisWeek() {
        return ResponseEntity.ok(releaseService.getReleasingThisWeek());
    }

    @GetMapping("/range")
    public ResponseEntity<List<Prisoner>> getReleasingInRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        return ResponseEntity.ok(releaseService.getReleasingInRange(from, to));
    }
}
