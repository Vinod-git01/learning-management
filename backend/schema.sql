-- CREATE DATABASE IF NOT EXISTS lms2_db;
-- USE lms2_db;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'instructor', 'student') NOT NULL DEFAULT 'student',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Courses Table
CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  thumbnail VARCHAR(255),
  instructor_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (instructor_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Enrollments Table
CREATE TABLE IF NOT EXISTS enrollments (
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Lessons Table
CREATE TABLE IF NOT EXISTS lessons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  video_url VARCHAR(500),
  video_type ENUM('upload', 'youtube') DEFAULT 'upload',
  video_file VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Course Progress Table
CREATE TABLE IF NOT EXISTS course_progress (
  student_id INT NOT NULL,
  lesson_id INT NOT NULL,
  completed BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (student_id, lesson_id),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Study Materials Table
CREATE TABLE IF NOT EXISTS study_materials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lesson_id INT NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Seed default users (Password: 'password123')
-- Bcrypt Hash of 'password123': $2b$10$oXf0Fp.iPpy5iHj/zKz.kOswc24QZ5c5J8lCjMvqB3NFe9t8fK5/y
INSERT IGNORE INTO users (id, name, email, password, role) VALUES
(1, 'System Admin', 'admin@lms.com', '$2b$10$oXf0Fp.iPpy5iHj/zKz.kOswc24QZ5c5J8lCjMvqB3NFe9t8fK5/y', 'admin'),
(2, 'Jane Doe (Instructor)', 'instructor@lms.com', '$2b$10$oXf0Fp.iPpy5iHj/zKz.kOswc24QZ5c5J8lCjMvqB3NFe9t8fK5/y', 'instructor'),
(3, 'John Doe (Student)', 'student@lms.com', '$2b$10$oXf0Fp.iPpy5iHj/zKz.kOswc24QZ5c5J8lCjMvqB3NFe9t8fK5/y', 'student');
