package com.detention.portal.service;

import com.detention.portal.entity.DutyRegister;
import com.detention.portal.entity.User;
import com.detention.portal.exception.ResourceNotFoundException;
import com.detention.portal.repository.DutyRegisterRepository;
import com.detention.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DutyRegisterService {

    private final DutyRegisterRepository dutyRepository;
    private final UserRepository userRepository;

    public DutyRegister addDuty(DutyRegister duty, Long officerId) {
        User officer = userRepository.findById(officerId)
                .orElseThrow(() -> new ResourceNotFoundException("Officer not found: " + officerId));
        duty.setOfficer(officer);
        return dutyRepository.save(duty);
    }

    public List<DutyRegister> getAllDuties() {
        return dutyRepository.findAll();
    }

    public DutyRegister getDutyById(Long id) {
        return dutyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Duty entry not found: " + id));
    }

    public DutyRegister updateDuty(Long id, DutyRegister updated) {
        DutyRegister existing = getDutyById(id);
        existing.setLocation(updated.getLocation());
        existing.setPurpose(updated.getPurpose());
        existing.setDutyDate(updated.getDutyDate());
        existing.setCheckIn(updated.getCheckIn());
        existing.setCheckOut(updated.getCheckOut());
        existing.setRemarks(updated.getRemarks());
        return dutyRepository.save(existing);
    }

    public void deleteDuty(Long id) {
        getDutyById(id);
        dutyRepository.deleteById(id);
    }

    public List<DutyRegister> getDutiesByOfficer(Long officerId) {
        return dutyRepository.findByOfficerId(officerId);
    }
}
