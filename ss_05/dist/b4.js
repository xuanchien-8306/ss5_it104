"use strict";
class Vehicles {
    id;
    name;
    year;
    company;
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    display() {
        console.log(this.id);
        console.log(this.name);
        console.log(this.year);
        console.log(this.company);
    }
}
let emps = new Vehicles(10, "admin", 2025, "randomAdmin");
emps.display();
