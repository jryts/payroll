-- MySQL dump 10.13  Distrib 8.0.28, for macos11 (x86_64)
--
-- Host: 127.0.0.1    Database: payroll
-- ------------------------------------------------------
-- Server version	8.0.28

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
-- Table structure for table `spms`
--

DROP TABLE IF EXISTS `spms`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `spms` (
  `count` int NOT NULL AUTO_INCREMENT,
  `fkType` int NOT NULL,
  `mfoPap` varchar(255) NOT NULL,
  `successIndicators` varchar(255) NOT NULL,
  `actualAccomplishments` varchar(255) NOT NULL,
  `ratingQ` decimal(12,4) NOT NULL DEFAULT '0.0000',
  `ratingE` decimal(12,4) NOT NULL DEFAULT '0.0000',
  `ratingT` decimal(12,4) NOT NULL DEFAULT '0.0000',
  `ratingAve` decimal(12,4) NOT NULL DEFAULT '0.0000',
  `ramarks` varchar(45) DEFAULT NULL,
  `summaryRating` decimal(12,4) NOT NULL DEFAULT '0.0000',
  `finalRating` decimal(12,4) DEFAULT '0.0000',
  `finalWordRating` varchar(100) DEFAULT NULL,
  `fkEmpNumber` varchar(45) NOT NULL,
  `appliedDate` datetime DEFAULT NULL,
  `fkStatus` int NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `spms`
--

LOCK TABLES `spms` WRITE;
/*!40000 ALTER TABLE `spms` DISABLE KEYS */;
/*!40000 ALTER TABLE `spms` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2022-06-20 21:53:31
