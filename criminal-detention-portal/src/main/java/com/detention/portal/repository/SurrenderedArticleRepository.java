package com.detention.portal.repository;

import com.detention.portal.entity.SurrenderedArticle;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SurrenderedArticleRepository extends JpaRepository<SurrenderedArticle, Long> {
    List<SurrenderedArticle> findByPrisonerId(Long prisonerId);
}
