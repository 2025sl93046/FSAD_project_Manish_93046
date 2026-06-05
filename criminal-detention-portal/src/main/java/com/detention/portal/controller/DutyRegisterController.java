package com.detention.portal.controller;

import com.detention.portal.entity.DutyRegister;
import com.detention.portal.service.DutyRegisterService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/duty")
@RequiredArgsConstructor
public class DutyRegisterController {

    private final DutyRegisterService dutyService;

    @PostMapping
    public ResponseEntity<DutyRegister> addDuty(@RequestBody DutyRegister duty,
                                                  @RequestParam Long officerId) {
        return ResponseEntity.ok(dutyService.addDuty(duty, officerId));
    }

    @GetMapping
    public ResponseEntity<List<DutyRegister>> getAllDuties() {
        return ResponseEntity.ok(dutyService.getAllDuties());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DutyRegister> getDutyById(@PathVariable Long id) {
        return ResponseEntity.ok(dutyService.getDutyById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DutyRegister> updateDuty(@PathVariable Long id, @RequestBody DutyRegister duty) {
        return ResponseEntity.ok(dutyService.updateDuty(id, duty));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDuty(@PathVariable Long id) {
        dutyService.deleteDuty(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/officer/{officerId}")
    public ResponseEntity<List<DutyRegister>> getDutiesByOfficer(@PathVariable Long officerId) {
        return ResponseEntity.ok(dutyService.getDutiesByOfficer(officerId));
    }
}
