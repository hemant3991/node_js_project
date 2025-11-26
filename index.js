const BookStoreAPI = require('./apiClient');
const AsyncBookStoreMethods = require('./asyncMethods');

// Initialize API clients
const api = new BookStoreAPI();
const asyncMethods = new AsyncBookStoreMethods();

// Demo function to showcase all tasks
async function demonstrateAllTasks() {
    console.log('=== Book Store API Demonstration ===\n');

    try {
        // Task 1: Get all books
        console.log('Task 1: Getting all books...');
        try {
            const allBooks = await api.getAllBooks();
            console.log('✓ All books retrieved successfully');
            console.log('Sample books:', allBooks.slice(0, 3));
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 2: Get book by ISBN
        console.log('Task 2: Getting book by ISBN...');
        try {
            const bookByISBN = await api.getBookByISBN('978-3-16-148410-0');
            console.log('✓ Book by ISBN retrieved successfully');
            console.log('Book:', bookByISBN);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 3: Get books by author
        console.log('Task 3: Getting books by author...');
        try {
            const booksByAuthor = await api.getBooksByAuthor('J.K. Rowling');
            console.log('✓ Books by author retrieved successfully');
            console.log('Books:', booksByAuthor);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 4: Get books by title
        console.log('Task 4: Getting books by title...');
        try {
            const booksByTitle = await api.getBooksByTitle('Harry Potter');
            console.log('✓ Books by title retrieved successfully');
            console.log('Books:', booksByTitle);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 5: Get book review
        console.log('Task 5: Getting book review...');
        try {
            const review = await api.getBookReview('978-3-16-148410-0');
            console.log('✓ Book review retrieved successfully');
            console.log('Review:', review);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 6: Register new user
        console.log('Task 6: Registering new user...');
        try {
            const newUser = await api.registerUser({
                username: 'testuser123',
                email: 'test@example.com',
                password: 'password123'
            });
            console.log('✓ User registered successfully');
            console.log('User:', newUser);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 7: Login user
        console.log('Task 7: Logging in user...');
        try {
            const loginResult = await api.loginUser({
                username: 'testuser123',
                password: 'password123'
            });
            console.log('✓ User logged in successfully');
            console.log('Login result:', loginResult);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 8: Add/Modify review (requires auth token)
        console.log('Task 8: Adding/modifying review...');
        try {
            const reviewResult = await api.addModifyReview(
                '978-3-16-148410-0',
                { rating: 5, comment: 'Excellent book!' },
                'mock_token_here'
            );
            console.log('✓ Review added/modified successfully');
            console.log('Review result:', reviewResult);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 9: Delete review
        console.log('Task 9: Deleting review...');
        try {
            const deleteResult = await api.deleteReview(
                '978-3-16-148410-0',
                'mock_token_here'
            );
            console.log('✓ Review deleted successfully');
            console.log('Delete result:', deleteResult);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 10: Get all books using async callback
        console.log('Task 10: Getting all books using async callback...');
        asyncMethods.getAllBooksAsync((error, data) => {
            if (error) {
                console.log('✗ Error:', error.message);
            } else {
                console.log('✓ All books retrieved using callback');
                console.log('Sample books:', data.slice(0, 3));
            }
        });
        console.log('');

        // Task 11: Search by ISBN using Promises
        console.log('Task 11: Searching by ISBN using Promises...');
        asyncMethods.searchByISBNPromise('978-3-16-148410-0')
            .then(data => {
                console.log('✓ Book by ISBN retrieved using Promise');
                console.log('Book:', data);
            })
            .catch(error => {
                console.log('✗ Error:', error.message);
            });
        console.log('');

        // Task 12: Search by Author using async/await
        console.log('Task 12: Searching by author using async/await...');
        try {
            const authorBooks = await asyncMethods.searchByAuthorAsync('J.K. Rowling');
            console.log('✓ Books by author retrieved using async/await');
            console.log('Books:', authorBooks);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

        // Task 13: Search by Title using async/await
        console.log('Task 13: Searching by title using async/await...');
        try {
            const titleBooks = await asyncMethods.searchByTitleAsync('Harry Potter');
            console.log('✓ Books by title retrieved using async/await');
            console.log('Books:', titleBooks);
        } catch (error) {
            console.log('✗ Error:', error.message);
        }
        console.log('');

    } catch (error) {
        console.error('Unexpected error in demonstration:', error.message);
    }
}

// Run demonstration
demonstrateAllTasks();

module.exports = { api, asyncMethods, demonstrateAllTasks };
