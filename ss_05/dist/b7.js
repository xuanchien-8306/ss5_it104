"use strict";
class Books {
    id;
    title;
    author;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getBook() {
        return `${this.id} - ${this.title} - ${this.author}`;
    }
    getId() {
        return this.id;
    }
    updateId(newTitle, newAuthor) {
        this.title = newTitle;
        this.author = newAuthor;
    }
}
class Librarys {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    viewBook() {
        if (this.books.length === 0) {
            console.log("Chưa có sách");
        }
        else {
            console.log("Danh sách sách: ");
            this.books.forEach((book) => console.log(book.getBook()));
        }
    }
    updateByid(id, newTitle, newAuthor) {
        let found = false;
        for (let i of this.books) {
            if (i.getId() === id) {
                i.updateId(newTitle, newAuthor);
                found = true;
                console.log(`Đã cập nhật`);
                break;
            }
        }
        if (!found) {
            console.log("Khong tìm thấy sách");
        }
    }
}
let books1 = new Books(1, "Lập trình tyscript", "Chiến");
let books2 = new Books(2, "Lập c++", "Khánh");
let books3 = new Books(3, "Lập trình Nhúng", "mạnh");
let books4 = new Books(4, "Lập trình cơ bản", "kiên");
let librarys = new Librarys();
librarys.addBook(books1);
librarys.addBook(books2);
librarys.addBook(books3);
librarys.addBook(books4);
librarys.viewBook();
// cập nhật
librarys.updateByid(3, "Node", "Cập nhật");
console.log("Sau khi cập nhật");
librarys.viewBook();
