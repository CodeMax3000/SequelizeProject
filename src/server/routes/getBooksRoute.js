const renderBooksPage = require('../views/renderBooksPage');

/**
 * Creates the Express route handler for GET /books.
 * Returns a readable HTML table for browsers and pretty-printed JSON for API clients.
 * @param {{ Author: import('sequelize').ModelStatic<any>, Book: import('sequelize').ModelStatic<any> }} models
 * @returns {import('express').RequestHandler}
 */
function createGetBooksRoute({ Book, Author }) {
  return async (req, res, next) => {
    try {
      const books = await Book.findAll({
        include: Author,
        order: [['year', 'ASC']],
      });
      const wantsHtml =
        req.query.format !== 'json' &&
        Boolean(req.headers.accept && req.headers.accept.includes('text/html'));

      if (wantsHtml) {
        res.type('html').send(renderBooksPage(books));
        return;
      }

      res.json(books);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = createGetBooksRoute;
