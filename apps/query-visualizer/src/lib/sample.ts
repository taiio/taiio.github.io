export const SAMPLE_SQL = `
CREATE TABLE users (id int PRIMARY KEY, name text, city text);
CREATE TABLE orders (id int PRIMARY KEY, user_id int REFERENCES users, total int);
INSERT INTO users SELECT i, 'user_' || i, (ARRAY['Hanoi','Hue','Saigon'])[1 + i % 3]
  FROM generate_series(1, 2000) i;
INSERT INTO orders SELECT i, 1 + (i * 7) % 2000, (i * 37) % 1000
  FROM generate_series(1, 10000) i;
`

export const SAMPLE_QUERY = `SELECT u.city, count(*) AS orders, sum(o.total) AS revenue
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.total > 500
GROUP BY u.city
ORDER BY revenue DESC;`
