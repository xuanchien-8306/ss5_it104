"use strict";
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age,
            this.email = email;
    }
}
let students = [];
students.push(new Student(1, 20, "chien@gmail.com"));
students.push(new Student(2, 19, "thang@gmail.com"));
for (let i of students) {
    console.log(`Id: ${i.id}    |   Age: ${i.age}   |   email: ${i.email}`);
}
