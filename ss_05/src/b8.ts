class Book1{
    constructor(
        private id: number,
        public title: string,
        public author: string,
        public year: number
    ){}

    getId(): number{
        return this.id;
    }
}

class Library1{
    private books: Book1[] = [];

    addBook(book: Book1): void{
        this.books.push(book);
    }

    searchBookByTitle(keyword: string): void{
        const lowerKeyword = keyword.toLowerCase();

        const foundBook = this.books.filter(book => book.title.toLowerCase().includes(lowerKeyword));
        if(foundBook.length > 0){
            console.log(`Da tim thay: `);
            foundBook.forEach(book => {
                console.log(`${book.title} - Tac gia: ${book.author} - Nam: ${book.year}`);
            });
        }else{
            console.log("Khong tim thay sach co tu khoa: ", keyword);
            
        }
    }
}

const library1 = new Library1();
library1.addBook(new Book1(1, "java", "Nguyen van a", 2024));
library1.addBook(new Book1(2, "ts", "Nguyen van h", 2022));
library1.addBook(new Book1(3, "node", "Nguyen van b", 2026));
library1.addBook(new Book1(4, "c", "Nguyen van c", 2023));

library1.searchBookByTitle("java");