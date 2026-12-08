
package org.example.entity;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "orientacoes")
public class TabelaOrientacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_orientacao;

    @Column(nullable = false, length = 200)
    private String titulo;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String introducao;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_publico", nullable = false)
    private TabelaPublico publico;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_tema", nullable = false)
    private TabelaTema tema;

    @Column(nullable = false, length = 20)
    private String status;

    @Column(nullable = false)
    private OffsetDateTime data_atualizacao;

    public TabelaOrientacao() {}

    public Long getId_orientacao() {
        return id_orientacao;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getIntroducao() {
        return introducao;
    }

    public TabelaPublico getPublico() {
        return publico;
    }

    public TabelaTema getTema() {
        return tema;
    }

    public String getStatus() {
        return status;
    }

    public OffsetDateTime getData_atualizacao() {
        return data_atualizacao;
    }
}
