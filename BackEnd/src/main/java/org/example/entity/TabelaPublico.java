
package org.example.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "publicos")
public class TabelaPublico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_publico;

    @Column(nullable = false, length = 50, unique = true)
    private String nome;

    @Column(columnDefinition = "TEXT")
    private String descricao;

    public TabelaPublico() {}

    public Long getId_publico() {
        return id_publico;
    }

    public String getNome() {
        return nome;
    }

    public String getDescricao() {
        return descricao;
    }
}
