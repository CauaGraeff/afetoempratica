package org.example.interfaces;

import org.example.entity.TabelaOrientacaoFonte;
import org.example.entity.ChaveOrientacaoFonte;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrientacaoFonteRepository
        extends JpaRepository<TabelaOrientacaoFonte, ChaveOrientacaoFonte> {
}