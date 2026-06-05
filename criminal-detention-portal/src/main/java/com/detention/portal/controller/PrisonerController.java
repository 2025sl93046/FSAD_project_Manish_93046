package com.detention.portal.controller;

import com.detention.portal.entity.*;
import com.detention.portal.service.PrisonerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prisoners")
@RequiredArgsConstructor
public class PrisonerController {

    private final PrisonerService prisonerService;

    @PostMapping
    public ResponseEntity<Prisoner> addPrisoner(@RequestBody Prisoner prisoner) {
        return ResponseEntity.ok(prisonerService.addPrisoner(prisoner));
    }

    @GetMapping
    public ResponseEntity<List<Prisoner>> getAllPrisoners() {
        return ResponseEntity.ok(prisonerService.getAllPrisoners());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Prisoner> getPrisonerById(@PathVariable Long id) {
        return ResponseEntity.ok(prisonerService.getPrisonerById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Prisoner> updatePrisoner(@PathVariable Long id, @RequestBody Prisoner prisoner) {
        return ResponseEntity.ok(prisonerService.updatePrisoner(id, prisoner));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deletePrisoner(@PathVariable Long id) {
        prisonerService.deletePrisoner(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/crime")
    public ResponseEntity<CrimeDetail> addCrimeDetail(@PathVariable Long id, @RequestBody CrimeDetail detail) {
        return ResponseEntity.ok(prisonerService.addCrimeDetail(id, detail));
    }

    @GetMapping("/{id}/crime")
    public ResponseEntity<List<CrimeDetail>> getCrimeDetails(@PathVariable Long id) {
        return ResponseEntity.ok(prisonerService.getCrimeDetails(id));
    }

    @PutMapping("/{id}/crime/{crimeId}")
    public ResponseEntity<CrimeDetail> updateCrimeDetail(@PathVariable Long id,
                                                          @PathVariable Long crimeId,
                                                          @RequestBody CrimeDetail detail) {
        return ResponseEntity.ok(prisonerService.updateCrimeDetail(id, crimeId, detail));
    }

    @PostMapping("/{id}/articles")
    public ResponseEntity<SurrenderedArticle> addArticle(@PathVariable Long id,
                                                          @RequestBody SurrenderedArticle article) {
        return ResponseEntity.ok(prisonerService.addArticle(id, article));
    }

    @GetMapping("/{id}/articles")
    public ResponseEntity<List<SurrenderedArticle>> getArticles(@PathVariable Long id) {
        return ResponseEntity.ok(prisonerService.getArticles(id));
    }
}
