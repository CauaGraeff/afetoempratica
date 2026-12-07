package org.example.interfaces;

import org.example.entity.TabelaComentario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComentarioRepository extends JpaRepository<TabelaComentario, Long> {
}
