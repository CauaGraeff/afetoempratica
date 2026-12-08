package org.example.interfaces;

import org.example.entity.TabelaTema;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TemaRepository extends JpaRepository<TabelaTema, Long> {
}