package org.example.entity;


import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "tabela_comentario")
public class TabelaComentario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id_comentario;

    @Column(length = 100)
    private String nome;

    @Column(nullable = false)
    private String comentario;

    @Column()
    private LocalDate data_comentario;

    public TabelaComentario() {}

    public long getId_comentario() {
        return id_comentario;
    }

    public String getNome() {
        return nome;
    }

    public String getComentario() {
        return comentario;
    }
    public LocalDate getData_comentario() {
        return data_comentario;
    }

    public void setData_comentario(LocalDate data_comentario) {
        this.data_comentario = data_comentario;
    }

    public void setComentario(String comentario) {
        this.comentario = comentario;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

}
