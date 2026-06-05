package com.detention.portal.service;

import com.detention.portal.entity.*;
import com.detention.portal.exception.ResourceNotFoundException;
import com.detention.portal.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PrisonerService {

    private final PrisonerRepository prisonerRepository;
    private final CrimeDetailRepository crimeDetailRepository;
    private final SurrenderedArticleRepository articleRepository;

    public Prisoner addPrisoner(Prisoner prisoner) {
        return prisonerRepository.save(prisoner);
    }

    public List<Prisoner> getAllPrisoners() {
        return prisonerRepository.findAll();
    }

    public Prisoner getPrisonerById(Long id) {
        return prisonerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Prisoner not found with id: " + id));
    }

    public Prisoner updatePrisoner(Long id, Prisoner updated) {
        Prisoner existing = getPrisonerById(id);
        existing.setName(updated.getName());
        existing.setDateOfBirth(updated.getDateOfBirth());
        existing.setGender(updated.getGender());
        existing.setAddress(updated.getAddress());
        existing.setAdmissionDate(updated.getAdmissionDate());
        existing.setExpectedReleaseDate(updated.getExpectedReleaseDate());
        existing.setStatus(updated.getStatus());
        existing.setPhotoUrl(updated.getPhotoUrl());
        return prisonerRepository.save(existing);
    }

    public void deletePrisoner(Long id) {
        getPrisonerById(id);
        prisonerRepository.deleteById(id);
    }

    public CrimeDetail addCrimeDetail(Long prisonerId, CrimeDetail detail) {
        Prisoner prisoner = getPrisonerById(prisonerId);
        detail.setPrisoner(prisoner);
        return crimeDetailRepository.save(detail);
    }

    public List<CrimeDetail> getCrimeDetails(Long prisonerId) {
        return crimeDetailRepository.findByPrisonerId(prisonerId);
    }

    public CrimeDetail updateCrimeDetail(Long prisonerId, Long crimeId, CrimeDetail updated) {
        CrimeDetail existing = crimeDetailRepository.findById(crimeId)
                .orElseThrow(() -> new ResourceNotFoundException("Crime detail not found: " + crimeId));
        existing.setCrimeType(updated.getCrimeType());
        existing.setDescription(updated.getDescription());
        existing.setCourtName(updated.getCourtName());
        existing.setFirNumber(updated.getFirNumber());
        existing.setDateOfCrime(updated.getDateOfCrime());
        existing.setSection(updated.getSection());
        return crimeDetailRepository.save(existing);
    }

    public SurrenderedArticle addArticle(Long prisonerId, SurrenderedArticle article) {
        Prisoner prisoner = getPrisonerById(prisonerId);
        article.setPrisoner(prisoner);
        return articleRepository.save(article);
    }

    public List<SurrenderedArticle> getArticles(Long prisonerId) {
        return articleRepository.findByPrisonerId(prisonerId);
    }
}
