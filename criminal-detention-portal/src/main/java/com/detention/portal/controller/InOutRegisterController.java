package com.detention.portal.controller;

import com.detention.portal.entity.InOutRegister;
import com.detention.portal.service.InOutRegisterService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inout")
@RequiredArgsConstructor
public class InOutRegisterController {

    private final InOutRegisterService inOutService;

    @PostMapping
    public ResponseEntity<InOutRegister> recordMovement(@RequestParam Long prisonerId,
                                                         @RequestBody InOutRegister movement) {
        return ResponseEntity.ok(inOutService.recordMovement(prisonerId, movement));
    }

    @GetMapping
    public ResponseEntity<List<InOutRegister>> getAllMovements() {
        return ResponseEntity.ok(inOutService.getAllMovements());
    }

    @GetMapping("/{id}")
    public ResponseEntity<InOutRegister> getMovementById(@PathVariable Long id) {
        return ResponseEntity.ok(inOutService.getMovementById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<InOutRegister> updateMovement(@PathVariable Long id,
                                                         @RequestBody InOutRegister movement) {
        return ResponseEntity.ok(inOutService.updateMovement(id, movement));
    }

    @GetMapping("/prisoner/{prisonerId}")
    public ResponseEntity<List<InOutRegister>> getMovementsByPrisoner(@PathVariable Long prisonerId) {
        return ResponseEntity.ok(inOutService.getMovementsByPrisoner(prisonerId));
    }

    @GetMapping("/court")
    public ResponseEntity<List<InOutRegister>> getCourtMovements() {
        return ResponseEntity.ok(inOutService.getCourtMovements());
    }
}
