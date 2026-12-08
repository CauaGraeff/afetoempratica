package org.example.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "fontes")
public class TabelaFonte {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_fonte;

    @Column(nullable = false, length = 250)
    private String titulo;

    @Column(length = 200)
    private String autor_instituicao;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String url;

    @Column(nullable = false)
    private LocalDate data_acesso;

    public TabelaFonte() {}

    public Long getId_fonte() { return id_fonte; }
    public String getTitulo() { return titulo; }
    public String getAutor_instituicao() { return autor_instituicao; }
    public String getUrl() { return url; }
    public LocalDate getData_acesso() { return data_acesso; }
}