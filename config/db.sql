-- Active: 1755599654148@@127.0.0.1@3306@power_tools
CREATE DATABASE IF NOT EXISTS power_tools;

USE power_tools;


CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    role ENUM('client', 'owner'),
    address VARCHAR(100) NOT NULL
);



CREATE TABLE IF NOT EXISTS district (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);


CREATE TABLE IF NOT EXISTS shop (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    owner_id INT,
    phone_number VARCHAR(20) NOT NULL,
    district_id INT,
    address VARCHAR(100),
    location VARCHAR(100),
    FOREIGN KEY (owner_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (district_id) REFERENCES district (id) ON DELETE SET NULL
);


CREATE TABLE IF NOT EXISTS tool (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    tool_price DECIMAL(10, 2)
);

CREATE TABLE IF NOT EXISTS shop_tool (
    id INT AUTO_INCREMENT PRIMARY KEY,
    shop_id INT,
    tool_id INT,
    rent_price DECIMAL(10, 2),
    FOREIGN KEY (shop_id) REFERENCES shop (id) ON DELETE CASCADE,
    FOREIGN KEY (tool_id) REFERENCES tool (id) ON DELETE CASCADE
);


CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT,
    shop_tool_id INT,
    order_date DATE,
    periods INT,
    total_price DECIMAL(10, 2),
    FOREIGN KEY (client_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (shop_tool_id) REFERENCES shop_tool (id) ON DELETE CASCADE
);