// Mock API responses for demonstration
const mockData = {
    allBooks: [
        { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0-7432-7356-5", price: 12.99 },
        { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0-06-112008-4", price: 14.99 },
        { id: 3, title: "1984", author: "George Orwell", isbn: "978-0-452-28423-4", price: 13.99 },
        { id: 4, title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", isbn: "978-0-439-70818-8", price: 15.99 },
        { id: 5, title: "The Catcher in the Rye", author: "J.D. Salinger", isbn: "978-0-316-76948-0", price: 11.99 }
    ],
    reviews: {
        "978-0-7432-7356-5": { rating: 4.5, comment: "Classic American literature", user: "bookworm123" },
        "978-0-06-112008-4": { rating: 5, comment: "Powerful and moving story", user: "reader456" },
        "978-0-452-28423-4": { rating: 4.8, comment: "Dystopian masterpiece", user: "scifi789" }
    }
};

// Utility function to display results
function displayResult(elementId, data, type = 'info') {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.className = `result ${type}`;
    if (typeof data === 'object') {
        element.textContent = JSON.stringify(data, null, 2);
    } else {
        element.textContent = data;
    }
}

// Utility function to show loading
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.className = 'result info';
        element.innerHTML = '<div class="loading"></div> Loading...';
    }
}

// Task 1: Get All Books
async function getAllBooks() {
    showLoading('all-books-result');
    
    // Simulate API call
    setTimeout(() => {
        displayResult('all-books-result', mockData.allBooks, 'success');
    }, 1000);
}

// Task 2: Get Book by ISBN
async function getBookByISBN() {
    const isbn = document.getElementById('isbn-input').value;
    if (!isbn) {
        displayResult('isbn-result', 'Please enter an ISBN', 'error');
        return;
    }
    
    showLoading('isbn-result');
    
    // Simulate API call
    setTimeout(() => {
        const book = mockData.allBooks.find(b => b.isbn === isbn);
        if (book) {
            displayResult('isbn-result', book, 'success');
        } else {
            displayResult('isbn-result', 'Book not found', 'error');
        }
    }, 1000);
}

// Task 3: Get Books by Author
async function getBooksByAuthor() {
    const author = document.getElementById('author-input').value;
    if (!author) {
        displayResult('author-result', 'Please enter an author name', 'error');
        return;
    }
    
    showLoading('author-result');
    
    // Simulate API call
    setTimeout(() => {
        const books = mockData.allBooks.filter(b => 
            b.author.toLowerCase().includes(author.toLowerCase())
        );
        if (books.length > 0) {
            displayResult('author-result', books, 'success');
        } else {
            displayResult('author-result', 'No books found by this author', 'error');
        }
    }, 1000);
}

// Task 4: Get Books by Title
async function getBooksByTitle() {
    const title = document.getElementById('title-input').value;
    if (!title) {
        displayResult('title-result', 'Please enter a title', 'error');
        return;
    }
    
    showLoading('title-result');
    
    // Simulate API call
    setTimeout(() => {
        const books = mockData.allBooks.filter(b => 
            b.title.toLowerCase().includes(title.toLowerCase())
        );
        if (books.length > 0) {
            displayResult('title-result', books, 'success');
        } else {
            displayResult('title-result', 'No books found with this title', 'error');
        }
    }, 1000);
}

// Task 5: Get Book Review
async function getBookReview() {
    const isbn = document.getElementById('review-isbn-input').value;
    if (!isbn) {
        displayResult('review-result', 'Please enter an ISBN', 'error');
        return;
    }
    
    showLoading('review-result');
    
    // Simulate API call
    setTimeout(() => {
        const review = mockData.reviews[isbn];
        if (review) {
            displayResult('review-result', review, 'success');
        } else {
            displayResult('review-result', 'No review found for this book', 'error');
        }
    }, 1000);
}

// Task 6: Register New User
async function registerUser() {
    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    
    if (!username || !email || !password) {
        displayResult('register-result', 'Please fill all fields', 'error');
        return;
    }
    
    showLoading('register-result');
    
    // Simulate API call
    setTimeout(() => {
        const result = {
            success: true,
            message: 'User registered successfully',
            user: { username, email, id: Math.floor(Math.random() * 1000) }
        };
        displayResult('register-result', result, 'success');
        
        // Clear form
        document.getElementById('reg-username').value = '';
        document.getElementById('reg-email').value = '';
        document.getElementById('reg-password').value = '';
    }, 1500);
}

// Task 7: Login User
async function loginUser() {
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    if (!username || !password) {
        displayResult('login-result', 'Please enter username and password', 'error');
        return;
    }
    
    showLoading('login-result');
    
    // Simulate API call
    setTimeout(() => {
        const result = {
            success: true,
            message: 'Login successful',
            token: 'mock_jwt_token_' + Math.random().toString(36).substr(2, 9),
            user: { username, id: Math.floor(Math.random() * 1000) }
        };
        displayResult('login-result', result, 'success');
        
        // Store token for other operations
        localStorage.setItem('authToken', result.token);
        
        // Clear form
        document.getElementById('login-username').value = '';
        document.getElementById('login-password').value = '';
    }, 1500);
}

// Task 8: Add/Modify Review
async function addModifyReview() {
    const isbn = document.getElementById('review-isbn-modify').value;
    const rating = document.getElementById('review-rating').value;
    const comment = document.getElementById('review-comment').value;
    const token = document.getElementById('review-token').value || localStorage.getItem('authToken');
    
    if (!isbn || !rating || !comment) {
        displayResult('modify-review-result', 'Please fill all required fields', 'error');
        return;
    }
    
    showLoading('modify-review-result');
    
    // Simulate API call
    setTimeout(() => {
        const result = {
            success: true,
            message: 'Review added/modified successfully',
            review: {
                isbn,
                rating: parseInt(rating),
                comment,
                user: 'current_user',
                timestamp: new Date().toISOString()
            }
        };
        displayResult('modify-review-result', result, 'success');
        
        // Clear form
        document.getElementById('review-isbn-modify').value = '';
        document.getElementById('review-rating').value = '';
        document.getElementById('review-comment').value = '';
    }, 1500);
}

// Task 9: Delete Review
async function deleteReview() {
    const isbn = document.getElementById('delete-review-isbn').value;
    const token = document.getElementById('delete-review-token').value || localStorage.getItem('authToken');
    
    if (!isbn) {
        displayResult('delete-review-result', 'Please enter ISBN', 'error');
        return;
    }
    
    showLoading('delete-review-result');
    
    // Simulate API call
    setTimeout(() => {
        const result = {
            success: true,
            message: 'Review deleted successfully',
            deletedReview: { isbn, user: 'current_user' }
        };
        displayResult('delete-review-result', result, 'success');
        
        // Clear form
        document.getElementById('delete-review-isbn').value = '';
    }, 1500);
}

// Task 10: Get All Books (Async Callback)
function getAllBooksCallback() {
    showLoading('callback-result');
    
    // Simulate async callback function
    setTimeout(() => {
        const callback = (error, data) => {
            if (error) {
                displayResult('callback-result', error, 'error');
            } else {
                displayResult('callback-result', data, 'success');
            }
        };
        
        // Simulate async operation
        setTimeout(() => {
            callback(null, mockData.allBooks);
        }, 500);
    }, 1000);
}

// Task 11: Search by ISBN (Promise)
async function searchByISBPromise() {
    const isbn = document.getElementById('promise-isbn').value;
    if (!isbn) {
        displayResult('promise-result', 'Please enter an ISBN', 'error');
        return;
    }
    
    showLoading('promise-result');
    
    // Simulate Promise-based API call
    const searchByISBNPromise = new Promise((resolve, reject) => {
        setTimeout(() => {
            const book = mockData.allBooks.find(b => b.isbn === isbn);
            if (book) {
                resolve(book);
            } else {
                reject(new Error('Book not found'));
            }
        }, 1500);
    });
    
    try {
        const result = await searchByISBNPromise;
        displayResult('promise-result', result, 'success');
    } catch (error) {
        displayResult('promise-result', error.message, 'error');
    }
}

// Task 12: Search by Author (Async/Await)
async function searchByAuthorAsync() {
    const author = document.getElementById('async-author').value;
    if (!author) {
        displayResult('async-author-result', 'Please enter an author name', 'error');
        return;
    }
    
    showLoading('async-author-result');
    
    // Simulate async/await API call
    const searchByAuthor = async (authorName) => {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
        return mockData.allBooks.filter(b => 
            b.author.toLowerCase().includes(authorName.toLowerCase())
        );
    };
    
    try {
        const result = await searchByAuthor(author);
        if (result.length > 0) {
            displayResult('async-author-result', result, 'success');
        } else {
            displayResult('async-author-result', 'No books found by this author', 'error');
        }
    } catch (error) {
        displayResult('async-author-result', error.message, 'error');
    }
}

// Task 13: Search by Title (Async/Await)
async function searchByTitleAsync() {
    const title = document.getElementById('async-title').value;
    if (!title) {
        displayResult('async-title-result', 'Please enter a title', 'error');
        return;
    }
    
    showLoading('async-title-result');
    
    // Simulate async/await API call
    const searchByTitle = async (titleName) => {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
        return mockData.allBooks.filter(b => 
            b.title.toLowerCase().includes(titleName.toLowerCase())
        );
    };
    
    try {
        const result = await searchByTitle(title);
        if (result.length > 0) {
            displayResult('async-title-result', result, 'success');
        } else {
            displayResult('async-title-result', 'No books found with this title', 'error');
        }
    } catch (error) {
        displayResult('async-title-result', error.message, 'error');
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Book Store API Demo loaded');
    console.log('All 13 tasks are ready to test!');
});
