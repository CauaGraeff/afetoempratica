package org.example.interfaces;

import org.example.entity.TabelaPublico;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PublicoRepository extends JpaRepository<TabelaPublico, Long> {
}