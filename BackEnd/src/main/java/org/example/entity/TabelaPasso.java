
package org.example.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "passos")
public class TabelaPasso {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_passo;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_orientacao", nullable = false)
    private TabelaOrientacao orientacao;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String texto;

    @Column(nullable = false)
    private Integer ordem;

    public TabelaPasso() {}

    public Long getId_passo() {
        return id_passo;
    }

    public TabelaOrientacao getOrientacao() {
        return orientacao;
    }

    public String getTexto() {
        return texto;
    }

    public Integer getOrdem() {
        return ordem;
    }
}
