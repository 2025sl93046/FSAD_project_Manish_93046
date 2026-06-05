package com.detention.portal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "prisoners")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Prisoner {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private LocalDate dateOfBirth;

    @Column(nullable = false)
    private String gender;

    @Column(columnDefinition = "TEXT")
    private String address;

    @Column(unique = true, nullable = false)
    private String caseNumber;

    @Column(nullable = false)
    private LocalDate admissionDate;

    private LocalDate expectedReleaseDate;

    private String photoUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PrisonerStatus status;

    public enum PrisonerStatus {
        ACTIVE, RELEASED, TRANSFERRED
    }
}
