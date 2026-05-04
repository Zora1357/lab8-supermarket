
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";



CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `stock` int(11) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;



INSERT INTO `products` (`id`, `name`, `category`, `price`, `stock`, `image`, `created_at`) VALUES
(1, 'bouquet', 'ช่อดอกไม้', 60.00, 0, '1777873111830.jpg', '2026-05-04 05:38:31'),
(2, 'rose', 'กุหลาบ', 20.00, 5, '1777876312825.jpg', '2026-05-04 06:31:52'),
(3, 'tomato', 'มะเขือเทศ', 20.00, 8, 'tomato.jpg', '2026-05-04 06:36:34'),
(4, 'cat', 'สิ่อบันเทิง', 200.00, 11, 'Scuba Scuba.gif', '2026-05-04 06:42:30');





ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);


ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
COMMIT;

