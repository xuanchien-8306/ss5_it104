"use strict";
class Book {
    title;
    author;
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getBook() {
        return `${this.title} - ${this.author}`;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        if (this.books.length === 0) {
            console.log("Chưa có sách nào");
        }
        else {
            console.log("Danh sách trong thư viện: ");
            this.books.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getBook()}`);
            });
        }
    }
}
let book1 = new Book("Lập trình tyscript", "Chiến");
let book2 = new Book("Lập c++", "Khánh");
let book3 = new Book("Lập trình Nhúng", "mạnh");
let book4 = new Book("Lập trình cơ bản", "kiên");
let library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.viewBooks();
