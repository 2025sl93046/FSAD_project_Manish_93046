package com.detention.portal.repository;

import com.detention.portal.entity.Prisoner;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface PrisonerRepository extends JpaRepository<Prisoner, Long> {
    Optional<Prisoner> findByCaseNumber(String caseNumber);
    List<Prisoner> findByStatus(Prisoner.PrisonerStatus status);
    List<Prisoner> findByExpectedReleaseDateBetween(LocalDate from, LocalDate to);
    List<Prisoner> findByExpectedReleaseDate(LocalDate date);
}
