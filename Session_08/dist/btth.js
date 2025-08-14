// CÁC BƯỚC LÀM 
// BƯỚC 1: Tạo class Book
class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
// BƯỚC 2: Tạo class Library và tạo các phương thức
class Library {
    constructor() {
        this.books = []; //Tạo 1 mảng để lưu trữ sách
    }
    // 1.Thêm sách vào thư viện
    addBook(book) {
        this.books.push(book);
    }
    // 2.Tìm sách theo ID
    getBookById(id) {
        return this.books.find(item => item.id === id);
    }
    // 3.Xóa sách khỏi thư viện
    removeBook(id) {
        let index = this.books.findIndex(item => item.id === id);
        if (index !== -1) {
            let comfirm = window.confirm(`Bạn có chắc chắn muốn xóa sách với ID ${id} không?`);
            if (comfirm) {
                this.books.splice(index, 1);
                console.log(`Sách với ID ${id} đã được xóa khỏi thư viện.`);
            }
        }
        else {
            console.log(`Không tìm thấy sách với ID ${id} trong thư viện.`);
        }
    }
}
// BƯỚC 3: Viết các phương thức triển khai
