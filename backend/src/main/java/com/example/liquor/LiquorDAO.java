package com.example.liquor;
import java.sql.ResultSet;
import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository; //if you are reading this we are only testing the backend interacts properly through a mapping to the html page.

@Repository //spring  will only auto-scan @Component/@Repository classes under our application’s root package, i.e. where it is located.
public class LiquorDAO { //data access object

    private final JdbcTemplate jdbc;

    public LiquorDAO(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final RowMapper<Liquor> MAPPER = (ResultSet rs, int rowNum) ->
    new Liquor(
      rs.getInt("id"),
      rs.getString("name"),
      rs.getString("container_type"),
      rs.getBigDecimal("abv"),
      rs.getInt("quantity"),
      rs.getBigDecimal("price")
    );

    public List<Liquor> findAll() {
        return jdbc.query(
        "SELECT id,name,container_type,abv,quantity,price FROM liquor",
        MAPPER
        );
    }

    public int insert(Liquor liquor) {
        return jdbc.update(
            "INSERT INTO liquor (name, container_type, abv, quantity, price) VALUES (?, ?, ?, ?, ?)",
            liquor.getName(),
            liquor.getContainerType(),
            liquor.getAbv(),
            liquor.getQuantity(),
            liquor.getPrice()
        );
    }

    public int update(Liquor liquor) {
        return jdbc.update(
            "UPDATE liquor SET name = ?, container_type = ?, abv = ?, quantity = ?, price = ? WHERE id = ?",
            liquor.getName(),
            liquor.getContainerType(),
            liquor.getAbv(),
            liquor.getQuantity(),
            liquor.getPrice(),
            liquor.getId()
        );
    }

    public int delete(int id) {
        return jdbc.update("DELETE FROM liquor WHERE id = ?", id);
    }

}
