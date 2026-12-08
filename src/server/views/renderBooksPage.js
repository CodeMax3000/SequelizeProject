const escapeHtml = require('./escapeHtml');

/**
 * Renders an HTML table row for a single book record.
 * @param {any} book
 * @returns {string}
 */
function renderBookRow(book) {
  const authorName = book.Author ? book.Author.name : 'Unknown Author';
  const statusClass = book.read ? 'read' : 'unread';
  const statusLabel = book.read ? 'Read' : 'Unread';

  return `<tr>
      <td>${escapeHtml(book.id)}</td>
      <td>${escapeHtml(book.title)}</td>
      <td>${escapeHtml(authorName)}</td>
      <td>${escapeHtml(book.year)}</td>
      <td><span class="badge ${statusClass}">${statusLabel}</span></td>
    </tr>`;
}

/**
 * Renders the books collection as a clean, readable HTML page.
 * @param {any[]} books
 * @returns {string}
 */
function renderBooksPage(books) {
  const rows = books.map(renderBookRow).join('\n    ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Book Library</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 780px; margin: 2.5rem auto; padding: 0 1rem; color: #1f2937; }
    header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 1rem; }
    h1 { margin: 0; font-size: 1.5rem; }
    a { color: #2563eb; text-decoration: none; font-size: 0.9rem; }
    a:hover { text-decoration: underline; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 0.65rem 0.75rem; border-bottom: 1px solid #e5e7eb; }
    th { font-weight: 600; background: #f9fafb; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.03em; color: #4b5563; }
    .badge { display: inline-block; padding: 0.15rem 0.5rem; border-radius: 999px; font-size: 0.8rem; font-weight: 500; }
    .read { background: #dcfce7; color: #166534; }
    .unread { background: #fef3c7; color: #92400e; }
  </style>
</head>
<body>
  <header>
    <h1>Book Library (${books.length})</h1>
    <a href="/books?format=json">View JSON</a>
  </header>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Title</th>
        <th>Author</th>
        <th>Year</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
    ${rows}
    </tbody>
  </table>
</body>
</html>`;
}

module.exports = renderBooksPage;
