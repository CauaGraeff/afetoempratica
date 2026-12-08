package org.example.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class ChaveOrientacaoFonte implements Serializable {

    @Column(name = "id_orientacao")
    private Long id_orientacao;

    @Column(name = "id_fonte")
    private Long id_fonte;

    public ChaveOrientacaoFonte() {}

    public ChaveOrientacaoFonte(Long id_orientacao, Long id_fonte) {
        this.id_orientacao = id_orientacao;
        this.id_fonte = id_fonte;
    }

    @Override
    public boolean equals(Object objeto) {
        if (this == objeto) return true;
        if (!(objeto instanceof ChaveOrientacaoFonte)) return false;

        ChaveOrientacaoFonte outra = (ChaveOrientacaoFonte) objeto;

        return Objects.equals(id_orientacao, outra.id_orientacao)
                && Objects.equals(id_fonte, outra.id_fonte);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id_orientacao, id_fonte);
    }
}