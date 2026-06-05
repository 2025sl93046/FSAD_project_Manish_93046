package com.detention.portal.entity;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "duty_register")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DutyRegister {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "officer_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private User officer;

    @Column(nullable = false)
    private String location;

    @Column(columnDefinition = "TEXT")
    private String purpose;

    @Column(nullable = false)
    private LocalDate dutyDate;

    private LocalTime checkIn;

    private LocalTime checkOut;

    private String remarks;
}
