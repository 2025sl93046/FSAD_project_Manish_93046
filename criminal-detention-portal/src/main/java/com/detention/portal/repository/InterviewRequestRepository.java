package com.detention.portal.repository;

import com.detention.portal.entity.InterviewRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InterviewRequestRepository extends JpaRepository<InterviewRequest, Long> {
    List<InterviewRequest> findByPrisonerId(Long prisonerId);
    List<InterviewRequest> findByStatus(InterviewRequest.InterviewStatus status);
}
