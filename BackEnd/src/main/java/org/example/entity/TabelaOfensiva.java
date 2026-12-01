package org.example.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "tabela_ofensiva")
public class TabelaOfensiva {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    public TabelaOfensiva () {}

    public long getId() {
        return id;
    }

}
