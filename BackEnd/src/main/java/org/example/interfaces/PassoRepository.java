package org.example.interfaces;

import org.example.entity.TabelaPasso;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PassoRepository extends JpaRepository<TabelaPasso, Long> {
}