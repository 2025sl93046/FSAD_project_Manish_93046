package com.detention.portal.service;

import com.detention.portal.entity.InOutRegister;
import com.detention.portal.entity.Prisoner;
import com.detention.portal.exception.ResourceNotFoundException;
import com.detention.portal.repository.InOutRegisterRepository;
import com.detention.portal.repository.PrisonerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InOutRegisterService {

    private final InOutRegisterRepository inOutRepository;
    private final PrisonerRepository prisonerRepository;

    public InOutRegister recordMovement(Long prisonerId, InOutRegister movement) {
        Prisoner prisoner = prisonerRepository.findById(prisonerId)
                .orElseThrow(() -> new ResourceNotFoundException("Prisoner not found: " + prisonerId));
        movement.setPrisoner(prisoner);
        return inOutRepository.save(movement);
    }

    public List<InOutRegister> getAllMovements() {
        return inOutRepository.findAll();
    }

    public InOutRegister getMovementById(Long id) {
        return inOutRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Movement record not found: " + id));
    }

    public InOutRegister updateMovement(Long id, InOutRegister updated) {
        InOutRegister existing = getMovementById(id);
        existing.setMovementType(updated.getMovementType());
        existing.setReason(updated.getReason());
        existing.setMovedBy(updated.getMovedBy());
        existing.setMovementDateTime(updated.getMovementDateTime());
        existing.setReturnDateTime(updated.getReturnDateTime());
        existing.setRemarks(updated.getRemarks());
        return inOutRepository.save(existing);
    }

    public List<InOutRegister> getMovementsByPrisoner(Long prisonerId) {
        return inOutRepository.findByPrisonerId(prisonerId);
    }

    public List<InOutRegister> getCourtMovements() {
        return inOutRepository.findByMovementType(InOutRegister.MovementType.COURT);
    }
}
