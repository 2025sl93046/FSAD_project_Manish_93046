package com.detention.portal.repository;

import com.detention.portal.entity.DutyRegister;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface DutyRegisterRepository extends JpaRepository<DutyRegister, Long> {
    List<DutyRegister> findByOfficerId(Long officerId);
    List<DutyRegister> findByDutyDate(LocalDate date);
}
