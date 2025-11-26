const axios = require('axios');
const { BASE_URL, ENDPOINTS } = require('./config');

class BookStoreAPI {
    constructor() {
        this.client = axios.create({
            baseURL: BASE_URL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }

    // Task 1: Get the book list available in the shop
    async getAllBooks() {
        try {
            const response = await this.client.get(ENDPOINTS.BOOKS);
            return response.data;
        } catch (error) {
            console.error('Error fetching all books:', error.message);
            throw error;
        }
    }

    // Task 2: Get the books based on ISBN
    async getBookByISBN(isbn) {
        try {
            const response = await this.client.get(ENDPOINTS.BOOKS_BY_ISBN + isbn);
            return response.data;
        } catch (error) {
            console.error('Error fetching book by ISBN:', error.message);
            throw error;
        }
    }

    // Task 3: Get all books by Author
    async getBooksByAuthor(author) {
        try {
            const response = await this.client.get(ENDPOINTS.BOOKS_BY_AUTHOR + encodeURIComponent(author));
            return response.data;
        } catch (error) {
            console.error('Error fetching books by author:', error.message);
            throw error;
        }
    }

    // Task 4: Get all books based on Title
    async getBooksByTitle(title) {
        try {
            const response = await this.client.get(ENDPOINTS.BOOKS_BY_TITLE + encodeURIComponent(title));
            return response.data;
        } catch (error) {
            console.error('Error fetching books by title:', error.message);
            throw error;
        }
    }

    // Task 5: Get book Review
    async getBookReview(isbn) {
        try {
            const response = await this.client.get(ENDPOINTS.REVIEWS + isbn);
            return response.data;
        } catch (error) {
            console.error('Error fetching book review:', error.message);
            throw error;
        }
    }

    // Task 6: Register New user
    async registerUser(userData) {
        try {
            const response = await this.client.post(ENDPOINTS.REGISTER, userData);
            return response.data;
        } catch (error) {
            console.error('Error registering user:', error.message);
            throw error;
        }
    }

    // Task 7: Login as a Registered user
    async loginUser(credentials) {
        try {
            const response = await this.client.post(ENDPOINTS.LOGIN, credentials);
            return response.data;
        } catch (error) {
            console.error('Error logging in:', error.message);
            throw error;
        }
    }

    // Task 8: Add/Modify a book review
    async addModifyReview(isbn, reviewData, token) {
        try {
            const response = await this.client.post(ENDPOINTS.REVIEWS + isbn, reviewData, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error adding/modifying review:', error.message);
            throw error;
        }
    }

    // Task 9: Delete book review added by that particular user
    async deleteReview(isbn, token) {
        try {
            const response = await this.client.delete(ENDPOINTS.REVIEWS + isbn, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error deleting review:', error.message);
            throw error;
        }
    }
}

module.exports = BookStoreAPI;
