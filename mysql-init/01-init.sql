USE security_demo;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255),
  password VARCHAR(255)
);

INSERT INTO users (email, password) VALUES ('test@example.com', 'password123');
