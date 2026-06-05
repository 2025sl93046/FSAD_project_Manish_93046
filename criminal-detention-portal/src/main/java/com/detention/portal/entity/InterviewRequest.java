package com.detention.portal.entity;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;

@Entity
@Table(name = "interview_requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InterviewRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "prisoner_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Prisoner prisoner;

    @Column(nullable = false)
    private String visitorName;

    @Column(nullable = false)
    private String relationship;

    private String visitorContact;

    @Column(nullable = false)
    private LocalDate requestDate;

    private LocalDate scheduledDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private InterviewStatus status;

    private String remarks;

    public enum InterviewStatus {
        PENDING, APPROVED, REJECTED, COMPLETED
    }
}
