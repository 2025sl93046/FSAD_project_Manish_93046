package com.detention.portal.service;

import com.detention.portal.entity.Prisoner;
import com.detention.portal.repository.PrisonerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final PrisonerRepository prisonerRepository;

    public List<Prisoner> getDailyReleaseReport(LocalDate date) {
        return prisonerRepository.findByExpectedReleaseDate(date);
    }

    public List<Prisoner> getMonthlyReleaseReport(int year, int month) {
        LocalDate from = LocalDate.of(year, month, 1);
        LocalDate to = from.withDayOfMonth(from.lengthOfMonth());
        return prisonerRepository.findByExpectedReleaseDateBetween(from, to);
    }

    public List<Prisoner> getActivePrisoners() {
        return prisonerRepository.findByStatus(Prisoner.PrisonerStatus.ACTIVE);
    }

    public List<Prisoner> getReleasedPrisoners() {
        return prisonerRepository.findByStatus(Prisoner.PrisonerStatus.RELEASED);
    }
}
