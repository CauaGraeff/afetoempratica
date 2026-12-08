
package org.example.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "temas")
public class TabelaTema {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_tema;

    @Column(nullable = false, length = 100, unique = true)
    private String nome;

    @Column(columnDefinition = "TEXT")
    private String descricao;

    public TabelaTema() {}

    public Long getId_tema() {
        return id_tema;
    }

    public String getNome() {
        return nome;
    }

    public String getDescricao() {
        return descricao;
    }
}
