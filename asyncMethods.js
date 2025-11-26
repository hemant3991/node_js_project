const axios = require('axios');
const { BASE_URL, ENDPOINTS } = require('./config');

class AsyncBookStoreMethods {
    constructor() {
        this.client = axios.create({
            baseURL: BASE_URL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }

    // Task 10: Get all books – Using async callback function
    getAllBooksAsync(callback) {
        this.client.get(ENDPOINTS.BOOKS)
            .then(response => {
                callback(null, response.data);
            })
            .catch(error => {
                callback(error, null);
            });
    }

    // Task 11: Search by ISBN – Using Promises
    searchByISBNPromise(isbn) {
        return new Promise((resolve, reject) => {
            this.client.get(ENDPOINTS.BOOKS_BY_ISBN + isbn)
                .then(response => {
                    resolve(response.data);
                })
                .catch(error => {
                    reject(error);
                });
        });
    }

    // Task 12: Search by Author – Using async/await
    async searchByAuthorAsync(author) {
        try {
            const response = await this.client.get(ENDPOINTS.BOOKS_BY_AUTHOR + encodeURIComponent(author));
            return response.data;
        } catch (error) {
            console.error('Error searching by author:', error.message);
            throw error;
        }
    }

    // Task 13: Search by Title – Using async/await
    async searchByTitleAsync(title) {
        try {
            const response = await this.client.get(ENDPOINTS.BOOKS_BY_TITLE + encodeURIComponent(title));
            return response.data;
        } catch (error) {
            console.error('Error searching by title:', error.message);
            throw error;
        }
    }
}

module.exports = AsyncBookStoreMethods;
