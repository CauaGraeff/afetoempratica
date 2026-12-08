package org.example.interfaces;

import org.example.entity.TabelaFonte;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FonteRepository extends JpaRepository<TabelaFonte, Long> {
}