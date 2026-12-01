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
-- Table structure for table `employeeDetails`
--

DROP TABLE IF EXISTS `employeeDetails`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employeeDetails` (
  `count` int NOT NULL AUTO_INCREMENT,
  `fkCount` int NOT NULL,
  `firstname` varchar(100) NOT NULL,
  `lastname` varchar(100) NOT NULL,
  `birthdate` varchar(100) NOT NULL,
  `address` longtext NOT NULL,
  `fkRole` int NOT NULL,
  `fkEmpType` int NOT NULL,
  `tin` varchar(100) DEFAULT NULL,
  `pagibig` varchar(100) DEFAULT NULL,
  `philhealth` varchar(100) DEFAULT NULL,
  `sss` varchar(100) DEFAULT NULL,
  `Image` longtext,
  `middlename` varchar(255) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `forgotpasscode` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employeeDetails`
--

LOCK TABLES `employeeDetails` WRITE;
/*!40000 ALTER TABLE `employeeDetails` DISABLE KEYS */;
INSERT INTO `employeeDetails` VALUES (23,37,'superadmin','admin','2014-02-11','Kanlimba',11,1,'1','1','ss','sss','[\"37/1655343094289.jpeg\"]','admin','admin@admin.com',NULL),(24,38,'HR','R','2014-02-11','HR address',9,1,'1','1','1','',NULL,'H','hrd@bcc.com',NULL),(25,39,'Gerry','Logrosa','2000-02-11','Liloan Sur',1,1,'tin1','p1','ph1','sss1','[\"39/1654755709661.jpeg\"]','A','jryt@cute.ok',NULL),(26,40,'Ritchie','Melgar','2000-01-01','Panasagan',1,2,'','','','',NULL,'C','ritchie@bcc.com',NULL),(27,41,'Alex','Celmar','2014-02-11','Liloan Sur',6,1,'','','','',NULL,'C','alex@bcc.com',NULL),(28,42,'Cosme','Melgar','2014-02-11','Panasagansdf',4,3,'','','','',NULL,'ddd','aaa@aaa.com',NULL),(29,43,'Mauresia','kono','2014-02-11','macaban city',15,2,'t111','pag111','ph111','ss1',NULL,'gwapa ','gwapapod@kono.com',NULL);
/*!40000 ALTER TABLE `employeeDetails` ENABLE KEYS */;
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
