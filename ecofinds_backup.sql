-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: ecofinds_db
-- ------------------------------------------------------
-- Server version	9.2.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cart`
--

DROP TABLE IF EXISTS `cart`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart` (
  `cart_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `product_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`cart_id`),
  KEY `user_id` (`user_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `cart_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart`
--

LOCK TABLES `cart` WRITE;
/*!40000 ALTER TABLE `cart` DISABLE KEYS */;
INSERT INTO `cart` VALUES (2,4,5,'2025-09-06 12:59:26'),(3,4,6,'2025-09-06 12:59:29'),(4,2,5,'2025-09-06 13:06:14'),(5,2,6,'2025-09-06 13:06:17'),(7,5,8,'2025-09-06 13:51:45'),(8,5,9,'2025-09-06 13:51:55'),(9,5,7,'2025-09-06 13:55:28'),(10,5,10,'2025-09-06 13:57:03');
/*!40000 ALTER TABLE `cart` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `seller_id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text,
  `category` varchar(100) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `seller_id` (`seller_id`),
  CONSTRAINT `products_ibfk_1` FOREIGN KEY (`seller_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (5,2,'Iphone 13','Best in Internet','Phone',15001.00,'https://m.media-amazon.com/images/I/71xb2xkN5qL._UF1000,1000_QL80_.jpg','2025-09-06 12:16:58'),(6,4,'BookShelf','Wooden BookShelf','Furniture',5000.00,'https://pritihome.com/wp-content/uploads/2024/03/1-18-1.webp','2025-09-06 12:29:34'),(7,1,'Classic Denim Jacket','Branded Made in India','Clothes',500.00,'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQfkxQLga59HAE4b0sT06TIeWUXJ6IP5kAQAiQ5T20mVfXSAZrE5pdv6I4w3p7TmS7pOg_AJkTW8dM1PZeI4ZaD9RvIggIWAsxYfsba9q2HG6t0PyiTNThLhkGnOP4gT0fUpMsvSnk&usqp=CAc','2025-09-06 13:17:02'),(8,1,'Rolex Watch','Best for Men','Watch',1500.00,'https://m.media-amazon.com/images/I/81qHL1VCb+L._UF1000,1000_QL80_.jpg','2025-09-06 13:20:06'),(9,4,'Study Table','Best for Cozy Coding','Furniture',250.00,'https://m.media-amazon.com/images/I/61okssN3Y6L.jpg','2025-09-06 13:22:05'),(10,2,'Lenovo Ideapad','Best for Professional Work','Laptops',50000.00,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLHc_d5CQVpEnPf-Mid-fox8rkNgt4C8Pweg&s','2025-09-06 13:25:44'),(11,5,'Apple Macbook','Just Like New One','Laptops',250000.00,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF1YAucjWvgOQVwkRCtpXtOEjS3IYBvBUwBA&s','2025-09-06 13:50:00');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `userpaymentinfo`
--

DROP TABLE IF EXISTS `userpaymentinfo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `userpaymentinfo` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `account_holder_name` varchar(255) DEFAULT NULL,
  `bank_name` varchar(255) DEFAULT NULL,
  `account_number` varchar(255) DEFAULT NULL,
  `ifsc_code` varchar(50) DEFAULT NULL,
  `upi_id` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `user_id` (`user_id`),
  CONSTRAINT `userpaymentinfo_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `userpaymentinfo`
--

LOCK TABLES `userpaymentinfo` WRITE;
/*!40000 ALTER TABLE `userpaymentinfo` DISABLE KEYS */;
INSERT INTO `userpaymentinfo` VALUES (1,2,'Shivam','RBI of India','123789254','RBIIFSC0001','shivamRBI@okRBI'),(2,1,'test User','RBI of India','149875632','RBIIFSC0012','testuserRBI@okRBI'),(3,4,'Test User2','International Bank','4578965221','International0000147','TestUser@okInternational'),(4,5,'Test User 3','International Bank','4567825462','International002548','TestUser3@okInternationalRBI');
/*!40000 ALTER TABLE `userpaymentinfo` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'testuser','testuser@example.com','$2b$10$tkz13tkAOwBmQ/IGkCtSDuaBYlOvdjRfvWz30CrjqrDNe16.3Anfm','2025-09-06 09:09:37'),(2,'Shivam','shivamkate@gmail.com','$2b$10$Ztmw6JRirFz6JyfurJYxi.QZeJVwvUT2TDX3dls4lv2SEloeeVfQa','2025-09-06 11:48:08'),(3,'TestUser1','testuser1@gmail.com','$2b$10$ILVLXPEYZ1qfeeVg.CF94OuAiQt2rDl7rRjlUT2Al2dN.rvlXd5ae','2025-09-06 12:20:43'),(4,'TestUser2','testuser2@gmail.com','$2b$10$KNLGM9Q8WPw4taG8DZnu3eZ5pJFq07zEigdCDQJYS2DKINZMRYfwO','2025-09-06 12:28:08'),(5,'Test User 3','testuser3@gmail.com','$2b$10$ZkS.wMbSSMtBVRlJOXEJnO/x5NdkU2q9lkoIQ7yUn7NGtqPlbGDNm','2025-09-06 13:46:03');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-09-06 21:10:19
