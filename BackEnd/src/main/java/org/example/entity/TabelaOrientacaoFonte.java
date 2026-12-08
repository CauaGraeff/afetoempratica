package org.example.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "orientacao_fontes")
public class TabelaOrientacaoFonte {

    @EmbeddedId
    private ChaveOrientacaoFonte id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @MapsId("id_orientacao")
    @JoinColumn(name = "id_orientacao", nullable = false)
    private TabelaOrientacao orientacao;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @MapsId("id_fonte")
    @JoinColumn(name = "id_fonte", nullable = false)
    private TabelaFonte fonte;

    public TabelaOrientacaoFonte() {}

    public ChaveOrientacaoFonte getId() {
        return id;
    }

    public TabelaOrientacao getOrientacao() {
        return orientacao;
    }

    public TabelaFonte getFonte() {
        return fonte;
    }
}