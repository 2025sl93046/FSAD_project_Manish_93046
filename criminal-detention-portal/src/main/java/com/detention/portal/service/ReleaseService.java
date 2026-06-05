package com.detention.portal.service;

import com.detention.portal.entity.Prisoner;
import com.detention.portal.repository.PrisonerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReleaseService {

    private final PrisonerRepository prisonerRepository;

    public List<Prisoner> getReleasingToday() {
        return prisonerRepository.findByExpectedReleaseDate(LocalDate.now());
    }

    public List<Prisoner> getReleasingThisWeek() {
        LocalDate today = LocalDate.now();
        return prisonerRepository.findByExpectedReleaseDateBetween(today, today.plusDays(6));
    }

    public List<Prisoner> getReleasingInRange(LocalDate from, LocalDate to) {
        return prisonerRepository.findByExpectedReleaseDateBetween(from, to);
    }
}
