package com.detention.portal.entity;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "inout_register")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InOutRegister {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "prisoner_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Prisoner prisoner;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MovementType movementType;

    @Column(columnDefinition = "TEXT")
    private String reason;

    private String movedBy;

    @Column(nullable = false)
    private LocalDateTime movementDateTime;

    private LocalDateTime returnDateTime;

    private String remarks;

    public enum MovementType {
        IN, OUT, COURT
    }
}
