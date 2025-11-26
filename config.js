const BASE_URL = 'https://example-bookstore-api.com'; // Replace with actual API endpoint

module.exports = {
    BASE_URL,
    ENDPOINTS: {
        BOOKS: '/books',
        BOOKS_BY_ISBN: '/books/isbn/',
        BOOKS_BY_AUTHOR: '/books/author/',
        BOOKS_BY_TITLE: '/books/title/',
        REVIEWS: '/reviews/',
        REGISTER: '/users/register',
        LOGIN: '/users/login'
    }
};
