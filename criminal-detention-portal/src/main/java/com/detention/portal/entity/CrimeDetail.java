package com.detention.portal.entity;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;

@Entity
@Table(name = "crime_details")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CrimeDetail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "prisoner_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Prisoner prisoner;

    @Column(nullable = false)
    private String crimeType;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String courtName;

    private String firNumber;

    private LocalDate dateOfCrime;

    private String section;
}
