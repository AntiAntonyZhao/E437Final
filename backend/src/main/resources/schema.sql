-- Create the liquor table for the liquor store inventory
DROP TABLE IF EXISTS liquor;
CREATE TABLE liquor (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    container_type VARCHAR(50) NOT NULL,
    abv DECIMAL(5,2) NOT NULL,
    quantity INTEGER NOT NULL,
    price DECIMAL(10,2) NOT NULL DEFAULT 0.00
);

-- Insert sample data for the liquor inventory (only if table is empty)
MERGE INTO liquor (id, name, container_type, abv, quantity, price) KEY(id) VALUES
(1, 'Heineken Can 500mL', 'can', 5.0, 48, 3.50),
(2, 'Heineken Can 330mL', 'can', 5.0, 72, 2.50),
(3, 'Heineken Bottle', 'bottle', 5.0, 30, 3.00),
(4, 'Heineken Bottle Pack 12', 'pack', 5.0, 10, 28.00),
(5, 'Heineken Bottle Pack 6', 'pack', 5.0, 15, 15.00),
(6, 'Heineken Can Pack 12', 'pack', 5.0, 8, 25.00),
(7, 'Corona Bottle', 'bottle', 4.5, 25, 3.25),
(8, 'Corona Can 355mL', 'can', 4.5, 60, 2.75),
(9, 'Corona Can 473mL', 'can', 4.5, 40, 3.75),
(10, 'Corona Bottle Pack 6', 'pack', 4.5, 12, 16.00),
(11, 'Corona Can 473mL Pack 4', 'pack', 4.5, 10, 14.00),
(12, 'Corona Can 355mL Pack 6', 'pack', 4.5, 14, 15.50),
(13, 'Budweiser Can 355mL', 'can', 5.0, 50, 2.25),
(14, 'Budweiser Can 500mL', 'can', 5.0, 45, 3.00),
(15, 'Budweiser Can 740mL', 'can', 5.0, 30, 4.50),
(16, 'Budweiser Can Pack 6', 'pack', 5.0, 16, 12.00),
(17, 'Budweiser Can Pack 12', 'pack', 5.0, 9, 22.00),
(18, 'Stella Artois Bottle 355mL', 'bottle', 5.0, 20, 3.50),
(19, 'Bavaria Holland Bottle 660mL', 'bottle', 5.0, 15, 4.00),
(20, 'Sapporo Can 330mL', 'can', 4.7, 35, 3.00),
(21, 'Sapporo Can 500mL', 'can', 4.7, 28, 4.00),
(22, 'Sapporo Can Pack 4 500mL', 'pack', 4.7, 11, 15.00);
