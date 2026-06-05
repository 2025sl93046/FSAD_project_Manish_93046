package com.detention.portal.dto;

import com.detention.portal.entity.InterviewRequest;
import lombok.Data;

import java.time.LocalDate;

@Data
public class InterviewStatusRequest {
    private InterviewRequest.InterviewStatus status;
    private LocalDate scheduledDate;
    private String remarks;
}
