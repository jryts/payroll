CREATE DATABASE  IF NOT EXISTS `payroll` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `payroll`;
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
-- Table structure for table `department`
--

DROP TABLE IF EXISTS `department`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `department` (
  `count` int NOT NULL AUTO_INCREMENT,
  `departmentName` varchar(100) NOT NULL,
  `status` varchar(10) NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `department`
--

LOCK TABLES `department` WRITE;
/*!40000 ALTER TABLE `department` DISABLE KEYS */;
INSERT INTO `department` VALUES (1,'IT','Active'),(2,'EDUC','Active'),(3,'CRIM','Active'),(4,'HM','Active'),(5,'HRD','Active'),(6,'REGISTRAR','Active'),(7,'CASHIER','Active');
/*!40000 ALTER TABLE `department` ENABLE KEYS */;
UNLOCK TABLES;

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
INSERT INTO `employeeDetails` VALUES (23,37,'superadmin','admin','2014-02-11','Kanlimba',11,1,'1','1','ss','sss','[\"37/1655343094289.jpeg\"]','admin','admin@admin.com',NULL),(24,38,'HR','R','2014-02-11','HR address',9,1,'1','1','1','ss1','[\"38/1655791044780.jpeg\"]','H','hrd@bcc.com',NULL),(25,39,'Gerry','Logrosa','2000-02-11','Liloan Sur',1,1,'tin1','p1','ph1','sss1','[\"39/1654755709661.jpeg\"]','A','g.logrosa@gmail.com','139881'),(26,40,'Ritchie','Melgar','2000-01-01','Panasagan',1,2,'','','','',NULL,'C','ritchie@bcc.com',NULL),(27,41,'Alex','Celmar','2014-02-11','Liloan Sur',6,1,'','','','',NULL,'C','alex@bcc.com',NULL),(28,42,'Cosme','Melgar','2014-02-11','Panasagansdf',4,3,'','','','',NULL,'ddd','aaa@aaa.com',NULL),(29,43,'Mauresia','kono','2014-02-11','macaban city',15,2,'t111','pag111','ph111','ss1',NULL,'gwapa ','gwapapod@kono.com',NULL);
/*!40000 ALTER TABLE `employeeDetails` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `employees`
--

DROP TABLE IF EXISTS `employees`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employees` (
  `count` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(200) NOT NULL,
  `status` varchar(10) NOT NULL,
  `empNumber` varchar(255) NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=44 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employees`
--

LOCK TABLES `employees` WRITE;
/*!40000 ALTER TABLE `employees` DISABLE KEYS */;
INSERT INTO `employees` VALUES (37,'superadmin','$2a$08$mheUaGgokwWC4lPiubSKhuqEUv47WS02tjeZraMD9X/QtFfV9Trre','Active','superadmin'),(38,'hr','$2a$08$kBK1KO1tqVUpMRfxyeZrQ.LlVH1wywDTHJa6d5KTif8uzUxVUxqz2','Active','hr'),(39,'jryts','$2a$08$h8oTp0LLsugJCn3x2OrFE.0I6VifRIcCbJdU0opqj5fJJvr3jyfxe','Active','jryts'),(40,'2206-4413','$2a$08$rZzIb/ae9fll/dwnHGwxw.m1lJlZ6gIRar9gaXVA3L2y3YXNrIR0e','Active','2206-4413'),(41,'2206-1143','$2a$08$k1oXMa6p9Auwi9Jv/t2EP.C9NhCDlMggMJyBC6CIzYPJQmghsGytS','Active','2206-1143'),(42,'2206-5090','$2a$08$HILEAGjXnziKqfhd0m.o8.FMmtLABnVEs0M0m4F4dPF2FPT5wMjXa','Active','2206-5090'),(43,'2206-3470','$2a$08$x3RERxSIRzOfAqiKJwb8LekOOnMVYfGlmCfoCi7ZqAvubdipaSDmu','Active','2206-3470');
/*!40000 ALTER TABLE `employees` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `employeeType`
--

DROP TABLE IF EXISTS `employeeType`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employeeType` (
  `count` int NOT NULL AUTO_INCREMENT,
  `type` varchar(100) NOT NULL,
  `status` varchar(10) NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employeeType`
--

LOCK TABLES `employeeType` WRITE;
/*!40000 ALTER TABLE `employeeType` DISABLE KEYS */;
INSERT INTO `employeeType` VALUES (1,'Regular','Active'),(2,'Temporary Regular','Active'),(3,'Plantillas','Active'),(4,'Job Order','Active'),(5,'Casual','Active');
/*!40000 ALTER TABLE `employeeType` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `forms`
--

DROP TABLE IF EXISTS `forms`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `forms` (
  `count` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `file` varchar(100) DEFAULT NULL,
  `status` varchar(50) NOT NULL,
  `fkEmpNumber` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `forms`
--

LOCK TABLES `forms` WRITE;
/*!40000 ALTER TABLE `forms` DISABLE KEYS */;
INSERT INTO `forms` VALUES (31,'1','\"31/\"','Deleted','jecelle'),(32,'2',NULL,'Deleted','jecelle'),(33,'3','[\"33/1654825270558.png\"]','Deleted','jecelle'),(34,'4','34/1654825373010.png','Active','jecelle'),(35,'pdf','35/1654826067461.pdf','Active','jecelle'),(36,'3',NULL,'Deleted','jecelle'),(37,'mau',NULL,'Deleted','jecelle'),(39,'mauresia','39/1655343156992.jpeg','Active','jecelle'),(41,'sdfs','41/1655904798381.png','Deleted','jecelle'),(45,'xlsx',NULL,'Deleted','jecelle'),(46,'xlsx','46/1655978293444.xlsx','Active','jecelle');
/*!40000 ALTER TABLE `forms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leaveDetails`
--

DROP TABLE IF EXISTS `leaveDetails`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leaveDetails` (
  `count` int NOT NULL AUTO_INCREMENT,
  `appliedDate` datetime NOT NULL,
  `fkLeaveType` varchar(45) NOT NULL,
  `reason` varchar(450) NOT NULL,
  `fkStatus` varchar(45) NOT NULL,
  `reviewedBy` varchar(45) DEFAULT NULL,
  `reviewedDate` datetime DEFAULT NULL,
  `dateFrom` datetime NOT NULL,
  `dateTo` datetime NOT NULL,
  `fkCount` int NOT NULL,
  `noOfDays` int NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `commutation` varchar(100) NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leaveDetails`
--

LOCK TABLES `leaveDetails` WRITE;
/*!40000 ALTER TABLE `leaveDetails` DISABLE KEYS */;
INSERT INTO `leaveDetails` VALUES (20,'2022-06-09 14:17:49','2','visit','3','superadmin admin','2022-06-10 18:21:17','2022-06-13 00:00:00','2022-06-17 00:00:00',31,5,'','Not Requested');
/*!40000 ALTER TABLE `leaveDetails` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leaveMonthly`
--

DROP TABLE IF EXISTS `leaveMonthly`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leaveMonthly` (
  `count` int NOT NULL AUTO_INCREMENT,
  `period` varchar(255) NOT NULL,
  `particulars` varchar(255) DEFAULT NULL,
  `vlEarned` decimal(12,4) NOT NULL,
  `vlUsed` decimal(12,4) DEFAULT NULL,
  `vlBalance` decimal(12,4) NOT NULL,
  `slEarned` decimal(12,4) NOT NULL,
  `slUsed` decimal(12,4) DEFAULT NULL,
  `slBalance` decimal(12,4) NOT NULL,
  `fkEmpNo` varchar(45) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=59 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leaveMonthly`
--

LOCK TABLES `leaveMonthly` WRITE;
/*!40000 ALTER TABLE `leaveMonthly` DISABLE KEYS */;
INSERT INTO `leaveMonthly` VALUES (53,'6-2022','',1.2500,0.0000,1.2500,1.2500,0.0000,1.2500,'2206-4413',''),(54,'6-2022','',1.2500,0.0000,1.2500,1.2500,0.0000,1.2500,'hr',''),(55,'6-2022','',1.2500,0.0000,1.2500,1.2500,0.0000,1.2500,'2206-1143',''),(56,'6-2022','',1.2500,0.0000,1.2500,1.2500,0.0000,1.2500,'superadmin',''),(57,'6-2022','',1.2500,0.0000,1.2500,1.2500,0.0000,1.2500,'jryts',''),(58,'6-2022','',0.5000,0.0000,0.5000,0.5000,0.0000,0.5000,'2206-5090','');
/*!40000 ALTER TABLE `leaveMonthly` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leaves`
--

DROP TABLE IF EXISTS `leaves`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leaves` (
  `count` int NOT NULL AUTO_INCREMENT,
  `fkEmpNumber` varchar(45) NOT NULL,
  `vlCredit` decimal(24,4) DEFAULT '0.0000',
  `vlBalance` decimal(24,4) DEFAULT '0.0000',
  `vlUsed` decimal(24,4) DEFAULT '0.0000',
  `vlEarned` decimal(24,4) DEFAULT '0.0000',
  `slCredit` decimal(24,4) DEFAULT '0.0000',
  `slBalance` decimal(24,4) DEFAULT '0.0000',
  `slUsed` decimal(24,4) DEFAULT '0.0000',
  `slEarned` decimal(24,4) DEFAULT '0.0000',
  `flCredit` decimal(24,4) DEFAULT '0.0000',
  `flBalance` decimal(24,4) DEFAULT '0.0000',
  `privCredit` decimal(24,4) DEFAULT '0.0000',
  `privBalance` decimal(24,4) DEFAULT '0.0000',
  `spCredit` decimal(24,4) DEFAULT '0.0000',
  `spBalance` decimal(24,4) DEFAULT '0.0000',
  `others` decimal(24,4) DEFAULT '0.0000',
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leaves`
--

LOCK TABLES `leaves` WRITE;
/*!40000 ALTER TABLE `leaves` DISABLE KEYS */;
INSERT INTO `leaves` VALUES (2,'superadmin',15.0000,15.0000,0.0000,0.0000,15.0000,15.0000,0.0000,0.0000,5.0000,5.0000,3.0000,3.0000,7.0000,7.0000,0.0000),(30,'2206-5116',15.0000,15.0000,0.0000,0.0000,15.0000,15.0000,0.0000,0.0000,5.0000,5.0000,3.0000,3.0000,7.0000,7.0000,0.0000),(31,'jryts',15.0000,10.0000,10.0000,0.0000,15.0000,15.0000,0.0000,0.0000,5.0000,5.0000,3.0000,3.0000,7.0000,7.0000,0.0000),(32,'2206-4413',15.0000,15.0000,0.0000,0.0000,15.0000,15.0000,0.0000,0.0000,5.0000,5.0000,3.0000,3.0000,7.0000,7.0000,0.0000),(33,'2206-1143',15.0000,15.0000,0.0000,0.0000,15.0000,15.0000,0.0000,0.0000,5.0000,5.0000,3.0000,3.0000,7.0000,7.0000,0.0000),(34,'2206-5090',0.0000,0.0000,0.0000,0.0000,0.0000,0.0000,0.0000,0.0000,0.0000,0.0000,0.0000,0.0000,0.0000,0.0000,0.0000),(35,'2206-3470',15.0000,15.0000,0.0000,0.0000,15.0000,15.0000,0.0000,0.0000,5.0000,5.0000,3.0000,3.0000,7.0000,7.0000,0.0000);
/*!40000 ALTER TABLE `leaves` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leaveStatus`
--

DROP TABLE IF EXISTS `leaveStatus`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leaveStatus` (
  `count` int NOT NULL AUTO_INCREMENT,
  `statusName` varchar(45) NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leaveStatus`
--

LOCK TABLES `leaveStatus` WRITE;
/*!40000 ALTER TABLE `leaveStatus` DISABLE KEYS */;
INSERT INTO `leaveStatus` VALUES (1,'Applied'),(2,'For approval'),(3,'Approved'),(4,'Disapproved'),(5,'Cancelled'),(6,'Deleted');
/*!40000 ALTER TABLE `leaveStatus` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leaveTypes`
--

DROP TABLE IF EXISTS `leaveTypes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leaveTypes` (
  `count` int NOT NULL AUTO_INCREMENT,
  `type` varchar(450) NOT NULL,
  `status` varchar(45) NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leaveTypes`
--

LOCK TABLES `leaveTypes` WRITE;
/*!40000 ALTER TABLE `leaveTypes` DISABLE KEYS */;
INSERT INTO `leaveTypes` VALUES (1,'Sick','Active'),(2,'Vacation','Active'),(3,'Maternity','Active'),(4,'Paternity','Active'),(5,'Emergency','Active'),(6,'Undertime','Active'),(7,'Force Leave','Active'),(8,'Priveledge','Active'),(9,'Solo Parent','Active'),(10,'Study','Active'),(11,'Spcecial Illness','Active'),(12,'Others','Active');
/*!40000 ALTER TABLE `leaveTypes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Roles`
--

DROP TABLE IF EXISTS `Roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Roles` (
  `count` int NOT NULL AUTO_INCREMENT,
  `roleName` varchar(100) NOT NULL,
  `status` varchar(20) NOT NULL,
  `fkDepartment` int NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Roles`
--

LOCK TABLES `Roles` WRITE;
/*!40000 ALTER TABLE `Roles` DISABLE KEYS */;
INSERT INTO `Roles` VALUES (1,'DB Admin','Active',1),(2,'Help Desk','Active',1),(3,'Programmer','Active',1),(4,'Professor','Active',1),(5,'Professor','Active',2),(6,'Professor','Active',3),(7,'Professor','Active',4),(8,'Staff','Active',5),(9,'Supervisor','Active',5),(10,'Assistant','Active',5),(11,'President','Active',5),(12,'Registar','Active',6),(13,'Assistant Registrar','Active',6),(14,'Staff','Active',6),(15,'Cashier','Active',7),(16,'Assistant Cashier','Active',7),(17,'Staff','Active',7),(18,'Dean','Active',1),(19,'Dean','Active',2),(20,'Dean','Active',3),(21,'Dean','Active',4);
/*!40000 ALTER TABLE `Roles` ENABLE KEYS */;
UNLOCK TABLES;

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
  `remarks` varchar(45) DEFAULT NULL,
  `summaryRating` decimal(12,4) NOT NULL DEFAULT '0.0000',
  `finalRating` decimal(12,4) DEFAULT '0.0000',
  `finalWordRating` varchar(100) DEFAULT NULL,
  `fkEmpNumber` varchar(45) NOT NULL,
  `appliedDate` datetime DEFAULT NULL,
  `fkStatus` int NOT NULL,
  `reviewedBy` varchar(255) DEFAULT NULL,
  `reviewedDate` datetime DEFAULT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `spms`
--

LOCK TABLES `spms` WRITE;
/*!40000 ALTER TABLE `spms` DISABLE KEYS */;
INSERT INTO `spms` VALUES (1,1,'MFO1','test','test',4.0000,4.0000,5.0000,4.3333,'remarks',3.9000,3.9000,'Satisfactory','superadmin','2022-06-21 08:41:20',2,'hr','2022-06-23 18:36:09'),(6,1,'MFO1','sa1','sa1',5.0000,3.0000,2.0000,3.3333,'remas',3.0000,3.4667,'Satisfactory','jryts','2022-06-22 18:51:15',2,'jryts','2022-06-23 19:22:07'),(7,2,'MFO2','sa2','sa2',5.0000,5.0000,4.0000,4.6667,'re',0.4667,3.4667,'Satisfactory','jryts','2022-06-22 18:51:42',3,'superadmin','2022-06-24 07:18:51');
/*!40000 ALTER TABLE `spms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `spmsRatings`
--

DROP TABLE IF EXISTS `spmsRatings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `spmsRatings` (
  `count` int NOT NULL AUTO_INCREMENT,
  `ratingName` varchar(255) NOT NULL,
  `status` varchar(45) NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `spmsRatings`
--

LOCK TABLES `spmsRatings` WRITE;
/*!40000 ALTER TABLE `spmsRatings` DISABLE KEYS */;
INSERT INTO `spmsRatings` VALUES (1,'Inactive','Inactive'),(2,'Unsatisfactory','Active'),(3,'Satisfactory','Active'),(4,'Very Satisfactory','Active'),(5,'Outstanding','Active');
/*!40000 ALTER TABLE `spmsRatings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `spmsStatus`
--

DROP TABLE IF EXISTS `spmsStatus`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `spmsStatus` (
  `count` int NOT NULL AUTO_INCREMENT,
  `statusName` varchar(225) NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `spmsStatus`
--

LOCK TABLES `spmsStatus` WRITE;
/*!40000 ALTER TABLE `spmsStatus` DISABLE KEYS */;
INSERT INTO `spmsStatus` VALUES (1,'Applied'),(2,'For approval'),(3,'Approved'),(4,'Disapproved'),(5,'Cancelled'),(6,'Deleted');
/*!40000 ALTER TABLE `spmsStatus` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `spmsTypes`
--

DROP TABLE IF EXISTS `spmsTypes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `spmsTypes` (
  `count` int NOT NULL AUTO_INCREMENT,
  `typeName` varchar(200) NOT NULL,
  `status` varchar(45) NOT NULL,
  PRIMARY KEY (`count`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `spmsTypes`
--

LOCK TABLES `spmsTypes` WRITE;
/*!40000 ALTER TABLE `spmsTypes` DISABLE KEYS */;
INSERT INTO `spmsTypes` VALUES (1,'Strategic or Core Function','Active'),(2,'Support Function','Active');
/*!40000 ALTER TABLE `spmsTypes` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2022-06-24 16:18:33
