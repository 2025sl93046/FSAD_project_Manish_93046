package com.detention.portal.service;

import com.detention.portal.dto.InterviewStatusRequest;
import com.detention.portal.entity.InterviewRequest;
import com.detention.portal.entity.Prisoner;
import com.detention.portal.exception.ResourceNotFoundException;
import com.detention.portal.repository.InterviewRequestRepository;
import com.detention.portal.repository.PrisonerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InterviewRequestService {

    private final InterviewRequestRepository interviewRepository;
    private final PrisonerRepository prisonerRepository;

    public InterviewRequest submitRequest(Long prisonerId, InterviewRequest request) {
        Prisoner prisoner = prisonerRepository.findById(prisonerId)
                .orElseThrow(() -> new ResourceNotFoundException("Prisoner not found: " + prisonerId));
        request.setPrisoner(prisoner);
        request.setStatus(InterviewRequest.InterviewStatus.PENDING);
        return interviewRepository.save(request);
    }

    public List<InterviewRequest> getAllRequests() {
        return interviewRepository.findAll();
    }

    public InterviewRequest getRequestById(Long id) {
        return interviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Interview request not found: " + id));
    }

    public InterviewRequest updateRequest(Long id, InterviewRequest updated) {
        InterviewRequest existing = getRequestById(id);
        existing.setVisitorName(updated.getVisitorName());
        existing.setRelationship(updated.getRelationship());
        existing.setVisitorContact(updated.getVisitorContact());
        existing.setRequestDate(updated.getRequestDate());
        existing.setScheduledDate(updated.getScheduledDate());
        return interviewRepository.save(existing);
    }

    public InterviewRequest updateStatus(Long id, InterviewStatusRequest statusRequest) {
        InterviewRequest existing = getRequestById(id);
        existing.setStatus(statusRequest.getStatus());
        if (statusRequest.getScheduledDate() != null) {
            existing.setScheduledDate(statusRequest.getScheduledDate());
        }
        if (statusRequest.getRemarks() != null) {
            existing.setRemarks(statusRequest.getRemarks());
        }
        return interviewRepository.save(existing);
    }

    public List<InterviewRequest> getRequestsByPrisoner(Long prisonerId) {
        return interviewRepository.findByPrisonerId(prisonerId);
    }
}
