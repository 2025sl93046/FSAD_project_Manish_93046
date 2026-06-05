package com.detention.portal.repository;

import com.detention.portal.entity.CrimeDetail;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CrimeDetailRepository extends JpaRepository<CrimeDetail, Long> {
    List<CrimeDetail> findByPrisonerId(Long prisonerId);
}
