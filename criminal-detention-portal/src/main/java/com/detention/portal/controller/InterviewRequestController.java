package com.detention.portal.controller;

import com.detention.portal.dto.InterviewStatusRequest;
import com.detention.portal.entity.InterviewRequest;
import com.detention.portal.service.InterviewRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interviews")
@RequiredArgsConstructor
public class InterviewRequestController {

    private final InterviewRequestService interviewService;

    @PostMapping
    public ResponseEntity<InterviewRequest> submitRequest(@RequestParam Long prisonerId,
                                                           @RequestBody InterviewRequest request) {
        return ResponseEntity.ok(interviewService.submitRequest(prisonerId, request));
    }

    @GetMapping
    public ResponseEntity<List<InterviewRequest>> getAllRequests() {
        return ResponseEntity.ok(interviewService.getAllRequests());
    }

    @GetMapping("/{id}")
    public ResponseEntity<InterviewRequest> getRequestById(@PathVariable Long id) {
        return ResponseEntity.ok(interviewService.getRequestById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<InterviewRequest> updateRequest(@PathVariable Long id,
                                                           @RequestBody InterviewRequest request) {
        return ResponseEntity.ok(interviewService.updateRequest(id, request));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<InterviewRequest> updateStatus(@PathVariable Long id,
                                                          @RequestBody InterviewStatusRequest statusRequest) {
        return ResponseEntity.ok(interviewService.updateStatus(id, statusRequest));
    }

    @GetMapping("/prisoner/{prisonerId}")
    public ResponseEntity<List<InterviewRequest>> getRequestsByPrisoner(@PathVariable Long prisonerId) {
        return ResponseEntity.ok(interviewService.getRequestsByPrisoner(prisonerId));
    }
}
