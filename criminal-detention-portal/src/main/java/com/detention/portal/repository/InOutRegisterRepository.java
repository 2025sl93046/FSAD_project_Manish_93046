package com.detention.portal.repository;

import com.detention.portal.entity.InOutRegister;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InOutRegisterRepository extends JpaRepository<InOutRegister, Long> {
    List<InOutRegister> findByPrisonerId(Long prisonerId);
    List<InOutRegister> findByMovementType(InOutRegister.MovementType type);
}
