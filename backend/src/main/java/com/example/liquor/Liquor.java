package com.example.liquor;

import java.math.BigDecimal;

public class Liquor {
    private int id;
    private String name;
    private String containerType;
    private BigDecimal abv;
    private int quantity;
    private BigDecimal price;

    public Liquor(){
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setContainerType(String containerType) {
        this.containerType = containerType;
    }

    public void setAbv(BigDecimal abv) {
        this.abv = abv;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public Liquor(int a, String b, String c, BigDecimal d, int e, BigDecimal f){

        id=a;
        name=b;
        containerType=c;
        abv=d;
        quantity=e;
        price=f;

    }

    public int getId(){
        return id;
    }

    public String getName(){
        return name;
    }

    public String getContainerType(){
        return containerType;
    }

    public BigDecimal getAbv(){
        return abv;
    }

    public int getQuantity(){
        return quantity;
    }

    public BigDecimal getPrice(){
        return price;
    }


}
