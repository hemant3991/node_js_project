const { api, asyncMethods } = require('./index');

// Test functions for individual tasks
const testTasks = {
    // Test Task 1
    async testTask1() {
        console.log('=== Testing Task 1: Get all books ===');
        try {
            const books = await api.getAllBooks();
            console.log('✓ Task 1 Passed: Retrieved', books.length, 'books');
            return true;
        } catch (error) {
            console.log('✗ Task 1 Failed:', error.message);
            return false;
        }
    },

    // Test Task 2
    async testTask2() {
        console.log('\n=== Testing Task 2: Get book by ISBN ===');
        try {
            const book = await api.getBookByISBN('978-3-16-148410-0');
            console.log('✓ Task 2 Passed: Book retrieved');
            return true;
        } catch (error) {
            console.log('✗ Task 2 Failed:', error.message);
            return false;
        }
    },

    // Test Task 3
    async testTask3() {
        console.log('\n=== Testing Task 3: Get books by author ===');
        try {
            const books = await api.getBooksByAuthor('J.K. Rowling');
            console.log('✓ Task 3 Passed: Books by author retrieved');
            return true;
        } catch (error) {
            console.log('✗ Task 3 Failed:', error.message);
            return false;
        }
    },

    // Test Task 4
    async testTask4() {
        console.log('\n=== Testing Task 4: Get books by title ===');
        try {
            const books = await api.getBooksByTitle('Harry Potter');
            console.log('✓ Task 4 Passed: Books by title retrieved');
            return true;
        } catch (error) {
            console.log('✗ Task 4 Failed:', error.message);
            return false;
        }
    },

    // Test Task 5
    async testTask5() {
        console.log('\n=== Testing Task 5: Get book review ===');
        try {
            const review = await api.getBookReview('978-3-16-148410-0');
            console.log('✓ Task 5 Passed: Book review retrieved');
            return true;
        } catch (error) {
            console.log('✗ Task 5 Failed:', error.message);
            return false;
        }
    },

    // Test Task 6
    async testTask6() {
        console.log('\n=== Testing Task 6: Register new user ===');
        try {
            const user = await api.registerUser({
                username: 'testuser' + Date.now(),
                email: 'test' + Date.now() + '@example.com',
                password: 'password123'
            });
            console.log('✓ Task 6 Passed: User registered');
            return true;
        } catch (error) {
            console.log('✗ Task 6 Failed:', error.message);
            return false;
        }
    },

    // Test Task 7
    async testTask7() {
        console.log('\n=== Testing Task 7: Login user ===');
        try {
            const login = await api.loginUser({
                username: 'testuser',
                password: 'password123'
            });
            console.log('✓ Task 7 Passed: User logged in');
            return true;
        } catch (error) {
            console.log('✗ Task 7 Failed:', error.message);
            return false;
        }
    },

    // Test Task 8
    async testTask8() {
        console.log('\n=== Testing Task 8: Add/Modify review ===');
        try {
            const result = await api.addModifyReview(
                '978-3-16-148410-0',
                { rating: 5, comment: 'Great book!' },
                'mock_token'
            );
            console.log('✓ Task 8 Passed: Review added/modified');
            return true;
        } catch (error) {
            console.log('✗ Task 8 Failed:', error.message);
            return false;
        }
    },

    // Test Task 9
    async testTask9() {
        console.log('\n=== Testing Task 9: Delete review ===');
        try {
            const result = await api.deleteReview('978-3-16-148410-0', 'mock_token');
            console.log('✓ Task 9 Passed: Review deleted');
            return true;
        } catch (error) {
            console.log('✗ Task 9 Failed:', error.message);
            return false;
        }
    },

    // Test Task 10
    async testTask10() {
        console.log('\n=== Testing Task 10: Get all books with callback ===');
        return new Promise((resolve) => {
            asyncMethods.getAllBooksAsync((error, data) => {
                if (error) {
                    console.log('✗ Task 10 Failed:', error.message);
                    resolve(false);
                } else {
                    console.log('✓ Task 10 Passed: Books retrieved with callback');
                    resolve(true);
                }
            });
        });
    },

    // Test Task 11
    async testTask11() {
        console.log('\n=== Testing Task 11: Search by ISBN with Promises ===');
        try {
            const book = await asyncMethods.searchByISBNPromise('978-3-16-148410-0');
            console.log('✓ Task 11 Passed: Book retrieved with Promise');
            return true;
        } catch (error) {
            console.log('✗ Task 11 Failed:', error.message);
            return false;
        }
    },

    // Test Task 12
    async testTask12() {
        console.log('\n=== Testing Task 12: Search by author with async/await ===');
        try {
            const books = await asyncMethods.searchByAuthorAsync('J.K. Rowling');
            console.log('✓ Task 12 Passed: Books by author retrieved with async/await');
            return true;
        } catch (error) {
            console.log('✗ Task 12 Failed:', error.message);
            return false;
        }
    },

    // Test Task 13
    async testTask13() {
        console.log('\n=== Testing Task 13: Search by title with async/await ===');
        try {
            const books = await asyncMethods.searchByTitleAsync('Harry Potter');
            console.log('✓ Task 13 Passed: Books by title retrieved with async/await');
            return true;
        } catch (error) {
            console.log('✗ Task 13 Failed:', error.message);
            return false;
        }
    }
};

// Run all tests
async function runAllTests() {
    console.log('Running all tests...\n');
    
    const results = [];
    for (let i = 1; i <= 13; i++) {
        const testMethod = testTasks[`testTask${i}`];
        if (testMethod) {
            const result = await testMethod();
            results.push({ task: i, passed: result });
        }
    }

    console.log('\n=== Test Summary ===');
    results.forEach(({ task, passed }) => {
        console.log(`Task ${task}: ${passed ? '✓ PASSED' : '✗ FAILED'}`);
    });

    const passedCount = results.filter(r => r.passed).length;
    console.log(`\nTotal: ${passedCount}/13 tests passed`);
}

// Run tests if this file is executed directly
if (require.main === module) {
    runAllTests();
}

module.exports = { testTasks, runAllTests };
