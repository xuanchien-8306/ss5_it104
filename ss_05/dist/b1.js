"use strict";
class Vehicle {
    name;
    year;
    company;
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
let Vehicle1 = new Vehicle("Chiến", 2025, "PTIT");
console.log(`Tên: ${Vehicle1.name}  |   Năm: ${Vehicle1.year}   |   Company: ${Vehicle1.company}`);
