-- --------------------------------------------------------
-- Hostitel:                     209.38.206.192
-- Verze serveru:                10.11.14-MariaDB-0+deb12u2 - Debian 12
-- OS serveru:                   debian-linux-gnu
-- HeidiSQL Verze:               11.3.0.6295
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Exportování struktury databáze pro
CREATE DATABASE IF NOT EXISTS `c1kliknetezdecz` /*!40100 DEFAULT CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci */;
USE `c1kliknetezdecz`;

-- Exportování struktury pro tabulka c1kliknetezdecz.emailerlists
CREATE TABLE IF NOT EXISTS `emailerlists` (
  `Id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `From` varchar(512) NOT NULL,
  `To` varchar(512) NOT NULL,
  `ReplyTo` varchar(512) DEFAULT NULL,
  `Subject` varchar(512) NOT NULL,
  `HtmlContent` text NOT NULL,
  `TimeStamp` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`Id`),
  KEY `IX_From` (`From`),
  KEY `IX_To` (`To`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Exportování dat pro tabulku c1kliknetezdecz.emailerlists: ~3 rows (přibližně)
/*!40000 ALTER TABLE `emailerlists` DISABLE KEYS */;
REPLACE INTO `emailerlists` (`Id`, `From`, `To`, `ReplyTo`, `Subject`, `HtmlContent`, `TimeStamp`) VALUES
	(3, 'web@kliknetezde.cz', 'libor.svoboda@kliknetezde.cz', NULL, 'test', '<div>test</div>', '2026-05-18 16:05:02'),
	(4, 'web@kliknetezde.cz', 'string', NULL, 'string', 'string', '2026-05-18 17:58:35'),
	(5, 'web@kliknetezde.cz', 'libor.svoboda@kliknetezde.cz', NULL, 'Subject', 'Data', '2026-05-18 18:00:00');
/*!40000 ALTER TABLE `emailerlists` ENABLE KEYS */;

-- Exportování struktury pro tabulka c1kliknetezdecz.errorlists
CREATE TABLE IF NOT EXISTS `errorlists` (
  `Id` int(11) NOT NULL AUTO_INCREMENT,
  `Route` varchar(512) NOT NULL,
  `ErrorMessage` text DEFAULT NULL,
  `SolvedMessage` text DEFAULT NULL,
  `TimeStamp` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`Id`),
  KEY `IX_Route` (`Route`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Exportování dat pro tabulku c1kliknetezdecz.errorlists: ~0 rows (přibližně)
/*!40000 ALTER TABLE `errorlists` DISABLE KEYS */;
/*!40000 ALTER TABLE `errorlists` ENABLE KEYS */;

-- Exportování struktury pro tabulka c1kliknetezdecz.portalmenulists
CREATE TABLE IF NOT EXISTS `portalmenulists` (
  `Guid` varchar(50) NOT NULL,
  `ParentGuid` varchar(50) NOT NULL,
  `Icon` varchar(50) NOT NULL,
  `MenuType` varchar(50) NOT NULL,
  `Sequence` int(11) NOT NULL,
  `Name` varchar(50) NOT NULL,
  `Description` text DEFAULT NULL,
  `HtmlContent` text DEFAULT NULL,
  `JsContent` text DEFAULT NULL,
  `CssContent` text DEFAULT NULL,
  `AllowedUserRoles` varchar(1024) NOT NULL,
  `AllowedUsers` varchar(4096) NOT NULL,
  `UserId` int(11) NOT NULL,
  `TimeStamp` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`Guid`),
  UNIQUE KEY `UQ_Name` (`Name`),
  KEY `IX_ParentGuid` (`ParentGuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Exportování dat pro tabulku c1kliknetezdecz.portalmenulists: ~0 rows (přibližně)
/*!40000 ALTER TABLE `portalmenulists` DISABLE KEYS */;
/*!40000 ALTER TABLE `portalmenulists` ENABLE KEYS */;

-- Exportování struktury pro tabulka c1kliknetezdecz.rolelists
CREATE TABLE IF NOT EXISTS `rolelists` (
  `Id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `Name` varchar(50) NOT NULL,
  `Description` text DEFAULT NULL,
  `UserId` int(10) unsigned NOT NULL,
  `TimeStamp` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`Id`),
  UNIQUE KEY `UQ_Name` (`Name`) USING BTREE,
  KEY `UK_UserId` (`UserId`) USING BTREE,
  CONSTRAINT `FK_rolelists_userlists` FOREIGN KEY (`UserId`) REFERENCES `userlists` (`Id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Exportování dat pro tabulku c1kliknetezdecz.rolelists: ~2 rows (přibližně)
/*!40000 ALTER TABLE `rolelists` DISABLE KEYS */;
REPLACE INTO `rolelists` (`Id`, `Name`, `Description`, `UserId`, `TimeStamp`) VALUES
	(1, 'admin', 'Administrator Role', 1, '2026-05-18 05:40:59'),
	(2, 'user', 'User Role', 1, '2026-05-18 05:41:13');
/*!40000 ALTER TABLE `rolelists` ENABLE KEYS */;

-- Exportování struktury pro tabulka c1kliknetezdecz.userlists
CREATE TABLE IF NOT EXISTS `userlists` (
  `Id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `RoleName` varchar(50) NOT NULL,
  `UserName` varchar(50) NOT NULL,
  `FirstName` varchar(150) NOT NULL,
  `SurName` varchar(150) NOT NULL,
  `Email` varchar(512) NOT NULL,
  `Verified` bit(1) NOT NULL DEFAULT b'0',
  `Password` varchar(512) NOT NULL,
  `Token` varchar(1024) DEFAULT NULL,
  `TimeStamp` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`Id`),
  UNIQUE KEY `UQ_UserName` (`UserName`) USING BTREE,
  UNIQUE KEY `UQ_Email` (`Email`) USING BTREE,
  KEY `FK_UserList_RoleList` (`RoleName`),
  KEY `IX_Token` (`Token`),
  CONSTRAINT `FK_UserList_RoleList` FOREIGN KEY (`RoleName`) REFERENCES `rolelists` (`Name`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

-- Exportování dat pro tabulku c1kliknetezdecz.userlists: ~1 rows (přibližně)
/*!40000 ALTER TABLE `userlists` DISABLE KEYS */;
REPLACE INTO `userlists` (`Id`, `RoleName`, `UserName`, `FirstName`, `SurName`, `Email`, `Verified`, `Password`, `Token`, `TimeStamp`) VALUES
	(1, 'user', 'test', 'Test', 'Tester', 'test@kliknetezde.cz', b'0', '$2b$10$9qFsLx0yKf76eNS9oaQYRumzQPeovzcMasvn3ujVN1TJN5K23zTS2', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJJZCI6MSwiUm9sZU5hbWUiOiJ1c2VyIiwiVXNlck5hbWUiOiJ0ZXN0IiwiRmlyc3ROYW1lIjoiVGVzdCIsIlN1ck5hbWUiOiJUZXN0ZXIiLCJFbWFpbCI6InRlc3RAa2xpa25ldGV6ZGUuY3oiLCJpYXQiOjE3NzkxMjc3MTh9.HEf3LLfjoHiXK9tAnw1lmeOMgW-ZdmDJl1k68WUqiv0', '2026-05-18 18:08:38');
/*!40000 ALTER TABLE `userlists` ENABLE KEYS */;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
