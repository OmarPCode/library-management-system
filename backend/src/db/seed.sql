-- Categories
INSERT OR IGNORE INTO categories (id, name, description) VALUES
  (1, 'Computer Science', 'Books about programming, algorithms and systems'),
  (2, 'Mathematics', 'Algebra, calculus and statistics'),
  (3, 'Literature', 'Novels, short stories and poetry'),
  (4, 'History', 'World and local history');

-- Books
INSERT OR IGNORE INTO books (id, title, author, isbn, year, available, category_id) VALUES
  (1, 'Clean Code', 'Robert C. Martin', '9780132350884', 2008, 1, 1),
  (2, 'The Pragmatic Programmer', 'David Thomas', '9780201616224', 1999, 1, 1),
  (3, 'Introduction to Algorithms', 'Thomas H. Cormen', '9780262033848', 2009, 1, 1),
  (4, 'Calculus', 'James Stewart', '9781285741550', 2015, 1, 2),
  (5, 'One Hundred Years of Solitude', 'Gabriel García Márquez', '9780307474728', 1967, 1, 3),
  (6, 'Don Quixote', 'Miguel de Cervantes', '9788467021872', 1605, 1, 3),
  (7, 'Sapiens', 'Yuval Noah Harari', '9780062316097', 2011, 1, 4),
  (8, 'Design Patterns', 'Gang of Four', '9780201633610', 1994, 1, 1);

-- Users
INSERT OR IGNORE INTO users (id, name, email, password, role) VALUES
  (1, 'Library Admin', 'admin@library.edu', 'hashed_password_admin', 'admin'),
  (2, 'María López', 'maria.lopez@student.edu', 'hashed_password_1', 'reader'),
  (3, 'Carlos Mendoza', 'carlos.mendoza@student.edu', 'hashed_password_2', 'reader');

-- Sample loans
INSERT OR IGNORE INTO loans (id, user_id, book_id, status) VALUES
  (1, 2, 3, 'active'),
  (2, 3, 5, 'active');

-- Mark borrowed books as unavailable
UPDATE books SET available = 0 WHERE id IN (3, 5);
