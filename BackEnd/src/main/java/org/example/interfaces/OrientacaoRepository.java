package org.example.interfaces;

import org.example.entity.TabelaOrientacao;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrientacaoRepository extends JpaRepository<TabelaOrientacao, Long> {
}