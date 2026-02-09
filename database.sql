-- Database: peminjaman_alat
CREATE DATABASE IF NOT EXISTS peminjaman_alat;
USE peminjaman_alat;

-- Table Structure for table `users`
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nama` varchar(100) DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('admin','petugas','peminjam') DEFAULT 'peminjam',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dumping data for table `users`
-- Password is '123456' (hashed)
INSERT INTO `users` (`nama`, `username`, `password`, `role`) VALUES
('Administrator', 'admin', '$2b$10$8iwljCz0g5R8M1JCRoilqukNKrlLiLB/YFSYw9r4AKE5x.Hjj/Uk', 'admin'),
('Petugas 1', 'petugas', '$2b$10$8iwljCz0g5R8M1JCRoilqukNKrlLiLB/YFSYw9r4AKE5x.Hjj/Uk', 'petugas'),
('Siswa 1', 'siswa', '$2b$10$8iwljCz0g5R8M1JCRoilqukNKrlLiLB/YFSYw9r4AKE5x.Hjj/Uk', 'peminjam');

-- Table Structure for table `kategori`
DROP TABLE IF EXISTS `kategori`;
CREATE TABLE `kategori` (
  `id_kategori` int(11) NOT NULL AUTO_INCREMENT,
  `nama_kategori` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id_kategori`),
  UNIQUE KEY `nama_kategori` (`nama_kategori`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dumping data for table `kategori`
INSERT INTO `kategori` (`nama_kategori`) VALUES
('Elektronik'),
('Mesin'),
('Perkakas Tangan');

-- Table Structure for table `alat`
DROP TABLE IF EXISTS `alat`;
CREATE TABLE `alat` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nama_alat` varchar(100) DEFAULT NULL,
  `deskripsi` text,
  `id_kategori` int(11) DEFAULT NULL,
  `stok` int(11) DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `id_kategori` (`id_kategori`),
  CONSTRAINT `alat_ibfk_1` FOREIGN KEY (`id_kategori`) REFERENCES `kategori` (`id_kategori`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dumping data for table `alat`
-- Assuming categories IDs are 1, 2, 3 respectively
INSERT INTO `alat` (`nama_alat`, `deskripsi`, `id_kategori`, `stok`) VALUES
('Laptop ASUS', 'Laptop Core i5', 1, 5),
('Projector Epson', 'Projector HDMI', 1, 2),
('Bor Listrik', 'Bor tangan', 2, 10);

-- Table Structure for table `peminjaman`
DROP TABLE IF EXISTS `peminjaman`;
CREATE TABLE `peminjaman` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_user` int(11) DEFAULT NULL,
  `id_alat` int(11) DEFAULT NULL,
  `tanggal_pinjam` datetime DEFAULT CURRENT_TIMESTAMP,
  `tanggal_kembali_rencana` date DEFAULT NULL,
  `tanggal_kembali_real` datetime DEFAULT NULL,
  `denda` int(11) DEFAULT '0',
  `status` enum('menunggu','disetujui','ditolak','dikembalikan') DEFAULT 'menunggu',
  PRIMARY KEY (`id`),
  KEY `id_user` (`id_user`),
  KEY `id_alat` (`id_alat`),
  CONSTRAINT `peminjaman_ibfk_1` FOREIGN KEY (`id_user`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `peminjaman_ibfk_2` FOREIGN KEY (`id_alat`) REFERENCES `alat` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table Structure for table `logs`
DROP TABLE IF EXISTS `logs`;
CREATE TABLE `logs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `action` varchar(50) DEFAULT NULL,
  `description` text,
  `timestamp` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Stored Procedures and Functions
DELIMITER $$

CREATE PROCEDURE `sp_pinjam_alat`(
    IN p_id_user INT,
    IN p_id_alat INT,
    IN p_tanggal_kembali_rencana DATE
)
BEGIN
    DECLARE v_stok INT;
    
    START TRANSACTION;

    SELECT stok INTO v_stok FROM alat WHERE id = p_id_alat FOR UPDATE;
    
    IF v_stok > 0 THEN
        UPDATE alat SET stok = stok - 1 WHERE id = p_id_alat;
        
        INSERT INTO peminjaman (id_user, id_alat, tanggal_kembali_rencana, status)
        VALUES (p_id_user, p_id_alat, p_tanggal_kembali_rencana, 'menunggu');
        
        COMMIT;
    ELSE
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Stok habis';
    END IF;
END$$

CREATE FUNCTION `hitung_denda`(tgl_rencana DATE, tgl_real DATETIME) RETURNS int(11)
    DETERMINISTIC
BEGIN
    DECLARE denda INT DEFAULT 0;
    DECLARE selisih_hari INT;
    
    IF tgl_real > tgl_rencana THEN
        SET selisih_hari = DATEDIFF(tgl_real, tgl_rencana);
        SET denda = selisih_hari * 1000;
    END IF;
    
    RETURN denda;
END$$

CREATE TRIGGER `after_peminjaman_insert` AFTER INSERT ON `peminjaman` FOR EACH ROW BEGIN
    INSERT INTO logs (action, description)
    VALUES ('PEMINJAMAN', CONCAT('User ', NEW.id_user, ' meminjam alat ', NEW.id_alat));
END$$

DELIMITER ;
