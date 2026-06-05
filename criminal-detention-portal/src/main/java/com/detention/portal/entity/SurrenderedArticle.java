package com.detention.portal.entity;

import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "surrendered_articles")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SurrenderedArticle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "prisoner_id", nullable = false)
    @JsonIgnore
    private Prisoner prisoner;

    @Column(nullable = false)
    private String articleName;

    private Integer quantity;

    @Column(columnDefinition = "TEXT")
    private String description;
}
