-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 13-12-2026 a las 08:28:11
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `instituto`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `alumnos`
--

CREATE TABLE `alumnos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `apellidos` varchar(50) NOT NULL,
  `correo` varchar(50) NOT NULL,
  `fecha_nacimiento` date NOT NULL,
  `telefono` char(9) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `alumnos`
--

INSERT INTO `alumnos` (`id`, `nombre`, `apellidos`, `correo`, `fecha_nacimiento`, `telefono`) VALUES
(1, 'Paco', 'Alcaraz', 'paco@dwes.com', '1996-12-01', '611222333'),
(2, 'Almudena', 'Moreno', 'almudena@dwes.com', '1996-12-01', '622333444'),
(3, 'Santiago', 'Arriola', 'santiago@dwes.com', '1998-04-04', '633444555'),
(4, 'Abrahán', 'Rincón', 'abrahan@dwes.com', '2006-12-01', '644555666'),
(7, 'Marta', 'Domínguez Alonso', 'marta.dominguez001@alumnos.edu.es', '2008-08-19', '724294633'),
(8, 'Lucía', 'Pérez Rodríguez', 'lucia.perez002@alumnos.edu.es', '2006-04-11', '759070741'),
(9, 'Iván', 'Fernández García', 'ivan.fernandez003@alumnos.edu.es', '2004-02-24', '786413878'),
(10, 'Elena', 'Díaz Domínguez', 'elena.diaz004@alumnos.edu.es', '2008-01-09', '765992897'),
(11, 'Vega', 'Gómez García', 'vega.gomez005@alumnos.edu.es', '2008-10-26', '793927158'),
(12, 'Sergio', 'López Torres', 'sergio.lopez006@alumnos.edu.es', '2004-04-04', '604029357'),
(13, 'Eva', 'Hernández Ramírez', 'eva.hernandez007@alumnos.edu.es', '2005-09-04', '776614912'),
(14, 'Gabriel', 'Rodríguez Fernández', 'gabriel.rodriguez008@alumnos.edu.es', '2007-05-25', '691177836'),
(15, 'Noa', 'Muñoz Ortiz', 'noa.munoz009@alumnos.edu.es', '2008-03-01', '626068938'),
(16, 'Manuel', 'Suárez López', 'manuel.suarez010@alumnos.edu.es', '2006-02-13', '796910688'),
(17, 'Raúl', 'Serrano Hernández', 'raul.serrano011@alumnos.edu.es', '2005-09-26', '716721973'),
(18, 'Nicolás', 'Muñoz Molina', 'nicolas.munoz012@alumnos.edu.es', '2007-11-28', '757844939'),
(19, 'Pablo', 'Ramírez Ramos', 'pablo.ramirez013@alumnos.edu.es', '2008-10-20', '778440952'),
(20, 'Nerea', 'Sanz Muñoz', 'nerea.sanz014@alumnos.edu.es', '2008-08-24', '698804948'),
(21, 'Nicolás', 'Domínguez López', 'nicolas.dominguez015@alumnos.edu.es', '2004-02-18', '721666855'),
(22, 'Candela', 'Molina Moreno', 'candela.molina016@alumnos.edu.es', '2009-02-03', '677197197'),
(23, 'Alejandro', 'Martín Ruiz', 'alejandro.martin017@alumnos.edu.es', '2005-06-04', '764051255'),
(24, 'Manuel', 'López Sánchez', 'manuel.lopez018@alumnos.edu.es', '2009-08-14', '755794812'),
(25, 'Gabriel', 'Ortega García', 'gabriel.ortega019@alumnos.edu.es', '2009-10-13', '770321729'),
(26, 'Ana', 'Ortiz Ramírez', 'ana.ortiz020@alumnos.edu.es', '2005-09-03', '647862830'),
(27, 'Jaime', 'García Torres', 'jaime.garcia021@alumnos.edu.es', '2006-03-17', '625671903'),
(28, 'Sara', 'Moreno Gil', 'sara.moreno022@alumnos.edu.es', '2007-06-22', '731569842'),
(29, 'Diego', 'Navarro Pérez', 'diego.navarro023@alumnos.edu.es', '2008-12-10', '697438215'),
(30, 'Claudia', 'Romero Díaz', 'claudia.romero024@alumnos.edu.es', '2005-05-08', '762815934'),
(31, 'Hugo', 'Castro Molina', 'hugo.castro025@alumnos.edu.es', '2006-07-14', '615937284'),
(32, 'Paula', 'Sánchez Blanco', 'paula.sanchez026@alumnos.edu.es', '2009-01-19', '783624951'),
(33, 'Andrés', 'Ortiz Fernández', 'andres.ortiz027@alumnos.edu.es', '2004-11-25', '648295173'),
(34, 'Julia', 'Muñoz García', 'julia.munoz028@alumnos.edu.es', '2007-04-12', '719483625'),
(35, 'Marcos', 'Ruiz Moreno', 'marcos.ruiz029@alumnos.edu.es', '2008-09-21', '756193842'),
(36, 'Alba', 'González Ramos', 'alba.gonzalez030@alumnos.edu.es', '2006-02-16', '632847195'),
(37, 'Mario', 'Díaz Sánchez', 'mario.diaz031@alumnos.edu.es', '2005-08-03', '794621835'),
(38, 'Irene', 'López Romero', 'irene.lopez032@alumnos.edu.es', '2009-06-27', '671938425'),
(39, 'Álvaro', 'Martínez Gil', 'alvaro.martinez033@alumnos.edu.es', '2004-03-09', '729485163'),
(40, 'Carla', 'Fernández Ortega', 'carla.fernandez034@alumnos.edu.es', '2007-10-18', '653192847'),
(41, 'Daniel', 'Vázquez Torres', 'daniel.vazquez035@alumnos.edu.es', '2006-12-05', '781634295'),
(42, 'Aitana', 'Pérez Molina', 'aitana.perez036@alumnos.edu.es', '2008-04-23', '619283746'),
(43, 'Rubén', 'Alonso Serrano', 'ruben.alonso037@alumnos.edu.es', '2005-01-14', '745829316'),
(44, 'Inés', 'Gómez Navarro', 'ines.gomez038@alumnos.edu.es', '2009-11-02', '687451923'),
(45, 'Miguel', 'Ramírez Castro', 'miguel.ramirez039@alumnos.edu.es', '2004-07-29', '763918254'),
(46, 'Celia', 'Morales Jiménez', 'celia.morales040@alumnos.edu.es', '2007-02-11', '628374915'),
(47, 'Javier', 'Blanco Ruiz', 'javier.blanco041@alumnos.edu.es', '2006-10-07', '795183624'),
(48, 'Lola', 'Torres Sánchez', 'lola.torres042@alumnos.edu.es', '2008-05-16', '641729583'),
(49, 'Fernando', 'Sanz Moreno', 'fernando.sanz043@alumnos.edu.es', '2005-12-20', '718293645'),
(50, 'Vega', 'Delgado Martín', 'vega.delgado044@alumnos.edu.es', '2009-03-06', '674829315'),
(51, 'Pedro', 'Iglesias Gómez', 'pedro.iglesias045@alumnos.edu.es', '2004-09-13', '752918364'),
(52, 'Nerea', 'Ortega Díaz', 'nerea.ortega046@alumnos.edu.es', '2007-07-24', '638192745'),
(53, 'Adrián', 'Molina Pérez', 'adrian.molina047@alumnos.edu.es', '2006-01-30', '786429153'),
(54, 'Rocío', 'Suárez Fernández', 'rocio.suarez048@alumnos.edu.es', '2008-11-09', '659283741'),
(55, 'Nicolás', 'Gil Romero', 'nicolas.gil049@alumnos.edu.es', '2005-04-26', '723819456'),
(56, 'Marta', 'Hernández López', 'marta.hernandez050@alumnos.edu.es', '2009-08-15', '694183725'),
(57, 'Pablo', 'Gutiérrez Díaz', 'pablo.gutierrez051@alumnos.edu.es', '2004-06-18', '761294835'),
(58, 'Valeria', 'Navarro Sánchez', 'valeria.navarro052@alumnos.edu.es', '2007-12-03', '647183925'),
(59, 'Iván', 'Moreno García', 'ivan.moreno053@alumnos.edu.es', '2006-05-21', '789234615'),
(60, 'Eva', 'Castro Martín', 'eva.castro054@alumnos.edu.es', '2008-02-08', '635918274'),
(61, 'Manuel', 'Serrano Ruiz', 'manuel.serrano055@alumnos.edu.es', '2005-10-12', '714829563'),
(62, 'Claudia', 'Díaz Torres', 'claudia.diaz056@alumnos.edu.es', '2009-04-17', '682394751'),
(63, 'Jaime', 'Rodríguez Molina', 'jaime.rodriguez057@alumnos.edu.es', '2004-12-22', '758192634'),
(64, 'Alba', 'Martín Ortega', 'alba.martin058@alumnos.edu.es', '2007-03-14', '621839475'),
(65, 'Diego', 'Pérez Gil', 'diego.perez059@alumnos.edu.es', '2006-08-26', '796183542'),
(66, 'Sara', 'López Fernández', 'sara.lopez060@alumnos.edu.es', '2008-06-11', '653829174'),
(67, 'Hugo', 'González Romero', 'hugo.gonzalez061@alumnos.edu.es', '2005-02-19', '739182645'),
(68, 'Ana', 'Muñoz Sánchez', 'ana.munoz062@alumnos.edu.es', '2009-10-04', '684291735'),
(69, 'Marcos', 'Ruiz Navarro', 'marcos.ruiz063@alumnos.edu.es', '2004-05-27', '712938456'),
(70, 'Elena', 'Ramírez Moreno', 'elena.ramirez064@alumnos.edu.es', '2007-09-08', '625183947'),
(71, 'Gabriel', 'Sánchez Torres', 'gabriel.sanchez065@alumnos.edu.es', '2006-11-16', '781293645'),
(72, 'Noa', 'Fernández Díaz', 'noa.fernandez066@alumnos.edu.es', '2008-01-25', '649182735'),
(73, 'Andrés', 'Gómez Castro', 'andres.gomez067@alumnos.edu.es', '2005-07-06', '753918264'),
(74, 'Paula', 'Morales López', 'paula.morales068@alumnos.edu.es', '2009-05-13', '697182534'),
(75, 'Mario', 'Alonso Pérez', 'mario.alonso069@alumnos.edu.es', '2004-10-29', '728391645'),
(76, 'Irene', 'Ortega García', 'irene.ortega070@alumnos.edu.es', '2007-01-12', '614829375'),
(77, 'Ángel', 'Blanco Sánchez', 'angel.blanco071@alumnos.edu.es', '2006-06-24', '782193546'),
(78, 'Julia', 'Torres Ruiz', 'julia.torres072@alumnos.edu.es', '2008-12-07', '638291745'),
(79, 'Sergio', 'Navarro Romero', 'sergio.navarro073@alumnos.edu.es', '2005-03-20', '759183624'),
(80, 'Marta', 'García Molina', 'marta.garcia074@alumnos.edu.es', '2009-09-14', '671829354'),
(81, 'David', 'Serrano Pérez', 'david.serrano075@alumnos.edu.es', '2004-04-02', '794183625'),
(82, 'Carmen', 'Díaz Moreno', 'carmen.diaz076@alumnos.edu.es', '2007-08-19', '625918374'),
(83, 'Alejandro', 'Martínez López', 'alejandro.martinez077@alumnos.edu.es', '2006-02-28', '748192635'),
(84, 'Lola', 'Gutiérrez Sánchez', 'lola.gutierrez078@alumnos.edu.es', '2008-07-15', '693182745'),
(85, 'Francisco', 'Romero Gil', 'francisco.romero079@alumnos.edu.es', '2005-11-23', '716293845'),
(86, 'Vega', 'Hernández Castro', 'vega.hernandez080@alumnos.edu.es', '2009-03-11', '682913574'),
(87, 'Nicolás', 'Pérez Navarro', 'nicolas.perez081@alumnos.edu.es', '2004-08-05', '751839264'),
(88, 'Lucía', 'Moreno Díaz', 'lucia.moreno082@alumnos.edu.es', '2007-05-17', '629183745'),
(89, 'Rubén', 'Sánchez Ruiz', 'ruben.sanchez083@alumnos.edu.es', '2006-09-22', '784291635'),
(90, 'Ariadna', 'López Torres', 'ariadna.lopez084@alumnos.edu.es', '2008-03-04', '653918274'),
(91, 'Pedro', 'Gómez Fernández', 'pedro.gomez085@alumnos.edu.es', '2005-06-16', '729183645'),
(92, 'Claudia', 'Molina García', 'claudia.molina086@alumnos.edu.es', '2009-12-01', '641928375'),
(93, 'Miguel', 'Ruiz Sánchez', 'miguel.ruiz087@alumnos.edu.es', '2004-02-13', '798213645'),
(94, 'Sara', 'Ortega Moreno', 'sara.ortega088@alumnos.edu.es', '2007-10-26', '617293845'),
(95, 'Daniel', 'Castro Martín', 'daniel.castro089@alumnos.edu.es', '2006-04-09', '753182946'),
(96, 'Inés', 'Ramírez López', 'ines.ramirez090@alumnos.edu.es', '2008-09-18', '689213745'),
(97, 'Álvaro', 'Sanz Díaz', 'alvaro.sanz091@alumnos.edu.es', '2005-01-07', '724918365'),
(98, 'Carla', 'Jiménez Romero', 'carla.jimenez092@alumnos.edu.es', '2009-07-21', '662918374'),
(99, 'Javier', 'Morales Pérez', 'javier.morales093@alumnos.edu.es', '2004-11-14', '781629345'),
(100, 'Alba', 'Vázquez Sánchez', 'alba.vazquez094@alumnos.edu.es', '2007-04-28', '638192475'),
(101, 'Raúl', 'Delgado García', 'raul.delgado095@alumnos.edu.es', '2006-12-16', '759281634'),
(102, 'Noa', 'Iglesias Martín', 'noa.iglesias096@alumnos.edu.es', '2008-05-03', '692183745'),
(103, 'Pablo', 'Navarro Ruiz', 'pablo.navarro097@alumnos.edu.es', '2005-09-25', '713829465'),
(104, 'Elena', 'González Torres', 'elena.gonzalez098@alumnos.edu.es', '2009-02-10', '647291835'),
(105, 'Adrián', 'Fernández Molina', 'adrian.fernandez099@alumnos.edu.es', '2004-07-19', '785192634'),
(106, 'Rocío', 'Martínez Castro', 'rocio.martinez100@alumnos.edu.es', '2007-11-06', '621938475');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `alumnos_modulos`
--

CREATE TABLE `alumnos_modulos` (
  `alumno_id` int(11) NOT NULL,
  `modulo_id` int(11) NOT NULL,
  `calificacion` decimal(4,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `alumnos_modulos`
--

INSERT INTO `alumnos_modulos` (`alumno_id`, `modulo_id`, `calificacion`) VALUES
(1, 1, 8.51),
(1, 2, 7.95),
(1, 5, 4.21),
(2, 8, NULL),
(2, 10, 5.23),
(2, 13, NULL),
(3, 16, 3.51),
(3, 18, 9.86),
(3, 21, 1.76),
(4, 32, 5.24),
(4, 35, 1.91),
(4, 38, 1.83),
(7, 50, 2.42),
(7, 53, NULL),
(7, 56, 5.61),
(8, 58, 1.81),
(8, 61, 9.20),
(8, 64, 3.59),
(9, 66, NULL),
(9, 69, 7.32),
(9, 72, 6.84),
(10, 74, 2.24),
(10, 77, 7.69),
(10, 80, NULL),
(11, 1, 3.71),
(11, 4, NULL),
(11, 7, 3.47),
(12, 8, NULL),
(12, 9, 5.24),
(12, 12, 5.77),
(12, 15, 3.16),
(13, 16, 6.46),
(13, 17, NULL),
(13, 20, 3.82),
(13, 23, 7.73),
(14, 32, 8.21),
(14, 34, 7.84),
(14, 37, 4.59),
(14, 40, 7.44),
(15, 24, 4.39),
(15, 27, 7.67),
(15, 30, NULL),
(16, 41, 6.15),
(16, 44, NULL),
(16, 47, 6.75),
(17, 50, 5.32),
(17, 52, 5.33),
(17, 55, 9.71),
(18, 58, 4.56),
(18, 60, 1.66),
(18, 63, 2.62),
(19, 66, NULL),
(19, 68, 7.11),
(19, 71, NULL),
(20, 74, 8.69),
(20, 76, 3.11),
(20, 79, 6.48),
(20, 82, 4.06),
(21, 1, 8.88),
(21, 3, 4.22),
(21, 6, 2.47),
(22, 8, NULL),
(22, 11, 7.68),
(22, 14, 2.99),
(23, 16, 8.93),
(23, 19, 7.67),
(23, 22, NULL),
(24, 32, 1.55),
(24, 33, 1.75),
(24, 36, NULL),
(24, 39, 3.09),
(25, 24, 9.19),
(25, 26, 8.69),
(25, 29, 5.88),
(26, 41, 2.33),
(26, 43, 1.99),
(26, 46, 1.99),
(26, 49, NULL),
(27, 50, 2.97),
(27, 51, 7.87),
(27, 54, 2.45),
(27, 57, 5.65),
(28, 58, 1.90),
(28, 59, 9.54),
(28, 62, NULL),
(28, 65, 5.02),
(29, 66, NULL),
(29, 67, 4.49),
(29, 70, 6.35),
(29, 73, 8.32),
(30, 74, 3.52),
(30, 75, NULL),
(30, 78, 9.66),
(30, 81, 9.75),
(31, 1, 9.77),
(31, 2, 9.60),
(31, 5, 8.71),
(32, 8, NULL),
(32, 10, 4.71),
(32, 13, NULL),
(33, 16, 5.44),
(33, 18, 3.07),
(33, 21, 7.01),
(34, 32, 6.84),
(34, 35, 3.16),
(34, 38, 3.31),
(35, 24, 6.04),
(35, 25, NULL),
(35, 28, 1.28),
(35, 31, 5.29),
(36, 41, 3.62),
(36, 42, 1.22),
(36, 45, 3.22),
(36, 48, 2.46),
(37, 50, 1.63),
(37, 53, NULL),
(37, 56, 8.75),
(38, 58, 1.89),
(38, 61, 9.19),
(38, 64, 3.26),
(39, 66, NULL),
(39, 69, 5.76),
(39, 72, 9.02),
(40, 74, 8.80),
(40, 77, 6.93),
(40, 80, NULL),
(41, 1, 7.28),
(41, 4, NULL),
(41, 7, 5.60),
(42, 8, NULL),
(42, 9, 5.16),
(42, 12, 8.01),
(42, 15, 5.57),
(43, 16, 2.81),
(43, 17, NULL),
(43, 20, 5.35),
(43, 23, 8.32),
(44, 32, 6.56),
(44, 34, 6.82),
(44, 37, 4.45),
(44, 40, 9.76),
(45, 24, 7.48),
(45, 27, 7.11),
(45, 30, NULL),
(46, 41, 3.11),
(46, 44, NULL),
(46, 47, 2.21),
(47, 50, 9.75),
(47, 52, 5.08),
(47, 55, 4.19),
(48, 58, 4.68),
(48, 60, 9.84),
(48, 63, 7.15),
(49, 66, NULL),
(49, 68, 5.25),
(49, 71, NULL),
(50, 74, 3.81),
(50, 76, 2.29),
(50, 79, 8.02),
(50, 82, 5.23),
(51, 1, 1.07),
(51, 3, 6.67),
(51, 6, 2.13),
(52, 8, NULL),
(52, 11, 7.64),
(52, 14, 3.83),
(53, 16, 4.24),
(53, 19, 8.69),
(53, 22, NULL),
(54, 32, 2.73),
(54, 33, 4.60),
(54, 36, NULL),
(54, 39, 4.79),
(55, 24, 9.17),
(55, 26, 3.49),
(55, 29, 6.90),
(56, 41, 5.07),
(56, 43, 3.63),
(56, 46, 1.95),
(56, 49, NULL),
(57, 50, 6.86),
(57, 51, 9.45),
(57, 54, 7.65),
(57, 57, 8.91),
(58, 58, 2.61),
(58, 59, 3.33),
(58, 62, NULL),
(58, 65, 7.81),
(59, 66, NULL),
(59, 67, 1.08),
(59, 70, 7.95),
(59, 73, 8.50),
(60, 74, 8.67),
(60, 75, NULL),
(60, 78, 7.83),
(60, 81, 3.13),
(61, 1, 9.17),
(61, 2, 8.44),
(61, 5, 4.71),
(62, 8, NULL),
(62, 10, 6.23),
(62, 13, NULL),
(63, 16, 7.03),
(63, 18, 6.44),
(63, 21, 1.12),
(64, 32, 3.26),
(64, 35, 2.96),
(64, 38, 4.01),
(65, 24, 1.16),
(65, 25, NULL),
(65, 28, 1.77),
(65, 31, 4.37),
(66, 41, 6.53),
(66, 42, 9.56),
(66, 45, 9.21),
(66, 48, 7.38),
(67, 50, 8.24),
(67, 53, NULL),
(67, 56, 9.07),
(68, 58, 1.62),
(68, 61, 6.90),
(68, 64, 1.62),
(69, 66, NULL),
(69, 69, 4.41),
(69, 72, 7.20),
(70, 74, 3.77),
(70, 77, 5.24),
(70, 80, NULL),
(71, 1, 4.88),
(71, 4, NULL),
(71, 7, 7.70),
(72, 8, NULL),
(72, 9, 4.86),
(72, 12, 9.19),
(72, 15, 3.39),
(73, 16, 6.38),
(73, 17, NULL),
(73, 20, 2.73),
(73, 23, 2.50),
(74, 32, 3.31),
(74, 34, 8.07),
(74, 37, 2.39),
(74, 40, 4.77),
(75, 24, 6.67),
(75, 27, 9.05),
(75, 30, NULL),
(76, 41, 6.24),
(76, 44, NULL),
(76, 47, 3.06),
(77, 50, 4.56),
(77, 52, 3.62),
(77, 55, 3.42),
(78, 58, 5.26),
(78, 60, 6.04),
(78, 63, 4.41),
(79, 66, NULL),
(79, 68, 2.92),
(79, 71, NULL),
(80, 74, 9.37),
(80, 76, 1.09),
(80, 79, 3.34),
(80, 82, 3.45),
(81, 1, 6.21),
(81, 3, 1.71),
(81, 6, 6.91),
(82, 8, NULL),
(82, 11, 1.41),
(82, 14, 3.31),
(83, 16, 2.35),
(83, 19, 9.80),
(83, 22, NULL),
(84, 32, 4.97),
(84, 33, 3.43),
(84, 36, NULL),
(84, 39, 1.27),
(85, 24, 4.02),
(85, 26, 6.33),
(85, 29, 9.56),
(86, 41, 9.80),
(86, 43, 1.35),
(86, 46, 3.34),
(86, 49, NULL),
(87, 50, 2.67),
(87, 51, 2.29),
(87, 54, 2.48),
(87, 57, 4.49),
(88, 58, 5.05),
(88, 59, 1.76),
(88, 62, NULL),
(88, 65, 1.64),
(89, 66, NULL),
(89, 67, 1.92),
(89, 70, 3.70),
(89, 73, 2.73),
(90, 74, 1.54),
(90, 75, NULL),
(90, 78, 7.50),
(90, 81, 4.88),
(91, 1, 9.92),
(91, 2, 6.95),
(91, 5, 4.00),
(92, 8, NULL),
(92, 10, 7.14),
(92, 13, NULL),
(93, 16, 4.72),
(93, 18, 1.17),
(93, 21, 8.67),
(94, 32, 2.86),
(94, 35, 5.30),
(94, 38, 7.93),
(95, 24, 4.73),
(95, 25, NULL),
(95, 28, 7.86),
(95, 31, 6.10),
(96, 41, 5.92),
(96, 42, 1.30),
(96, 45, 5.76),
(96, 48, 5.90),
(97, 50, 2.23),
(97, 53, NULL),
(97, 56, 1.45),
(98, 58, 8.57),
(98, 61, 1.48),
(98, 64, 7.69),
(99, 66, NULL),
(99, 69, 6.00),
(99, 72, 5.93),
(100, 74, 1.64),
(100, 77, 7.42),
(100, 80, NULL),
(101, 1, 4.20),
(101, 4, NULL),
(101, 7, 6.73),
(102, 8, NULL),
(102, 9, 2.06),
(102, 12, 7.08),
(102, 15, 1.24),
(103, 16, 1.94),
(103, 17, NULL),
(103, 20, 5.01),
(103, 23, 9.21),
(104, 32, 3.00),
(104, 34, 4.40),
(104, 37, 3.01),
(104, 40, 9.85),
(105, 24, 3.19),
(105, 27, 3.41),
(105, 30, NULL),
(106, 41, 6.50),
(106, 44, NULL),
(106, 47, 3.25);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `especialidades`
--

CREATE TABLE `especialidades` (
  `id` int(11) NOT NULL,
  `nombre` varchar(200) NOT NULL,
  `codigo` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `especialidades`
--

INSERT INTO `especialidades` (`id`, `nombre`, `codigo`) VALUES
(1, 'Informática', 'INF'),
(2, 'Sistemas y Aplicaciones Informáticas', 'SAI'),
(3, 'Inglés', 'ING'),
(4, 'Formación y Orientación Laboral', 'FOL');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `grupos`
--

CREATE TABLE `grupos` (
  `id` int(11) NOT NULL,
  `curso` char(1) NOT NULL,
  `codigo` varchar(10) NOT NULL,
  `tutor_id` int(11) NOT NULL,
  `titulacion_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `grupos`
--

INSERT INTO `grupos` (`id`, `curso`, `codigo`, `tutor_id`, `titulacion_id`) VALUES
(1, '1', 'SMR1', 2, 1),
(2, '2', 'SMR2', 6, 1),
(3, '1', 'ASIR1M', 1, 2),
(4, '2', 'ASIR2M', 3, 2),
(5, '1', 'ASIR1T', 7, 2),
(6, '2', 'ASIR2T', 8, 2),
(7, '1', 'DAW1', 4, 3),
(8, '2', 'DAW2', 5, 3),
(9, '1', 'DAM1', 3, 4),
(10, '2', 'DAM2', 6, 4);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `modulos`
--

CREATE TABLE `modulos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `codigo` varchar(10) NOT NULL,
  `horas_semanales` int(11) NOT NULL,
  `profesor_id` int(11) NOT NULL,
  `grupo_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `modulos`
--

INSERT INTO `modulos` (`id`, `nombre`, `codigo`, `horas_semanales`, `profesor_id`, `grupo_id`) VALUES
(1, 'Montaje y mantenimiento de equipo', '0221', 6, 2, 1),
(2, 'Sistemas operativos monopuesto', '0222', 5, 6, 1),
(3, 'Redes locales', '0225', 6, 7, 1),
(4, 'Aplicaciones web', '0228', 5, 8, 1),
(5, 'Itinerario personal para la empleabilidad I', '1709', 3, 10, 1),
(6, 'Digitalización aplicada a los sectores productivos (GM)', '1664', 1, 1, 1),
(7, 'Sostenibilidad aplicada al sistema productivo', '1708', 1, 10, 1),
(8, 'Aplicaciones ofimáticas', '0223', 6, 2, 2),
(9, 'Sistemas operativos en red', '0224', 6, 6, 2),
(10, 'Seguridad informática', '0226', 4, 7, 2),
(11, 'Servicios en red', '0227', 6, 8, 2),
(12, 'Inglés profesional (GM)', '0156', 2, 9, 2),
(13, 'Itinerario personal para la empleabilidad II', '1710', 3, 10, 2),
(14, 'Proyecto intermodular de Sistemas Microinformáticos y Redes', '1713', 1, 2, 2),
(15, 'Módulo profesional optativo (GM)', '9992', 3, 6, 2),
(16, 'Implantación de sistemas operativos', '0369', 7, 7, 3),
(17, 'Planificación y administración de redes', '0370', 5, 3, 3),
(18, 'Fundamentos de hardware', '0371', 3, 8, 3),
(19, 'Gestión de bases de datos', '0372', 5, 4, 3),
(20, 'Lenguajes de marcas y sistemas de gestión de información', '0373', 4, 5, 3),
(21, 'Itinerario personal para la empleabilidad I', '1709', 3, 10, 3),
(22, 'Digitalización aplicada a los sectores productivos (GS)', '1665', 1, 1, 3),
(23, 'Sostenibilidad aplicada al sistema productivo', '1708', 1, 10, 3),
(24, 'Implantación de sistemas operativos', '0369', 7, 2, 5),
(25, 'Planificación y administración de redes', '0370', 5, 3, 5),
(26, 'Fundamentos de hardware', '0371', 3, 6, 5),
(27, 'Gestión de bases de datos', '0372', 5, 4, 5),
(28, 'Lenguajes de marcas y sistemas de gestión de información', '0373', 4, 5, 5),
(29, 'Itinerario personal para la empleabilidad I', '1709', 3, 10, 5),
(30, 'Digitalización aplicada a los sectores productivos (GS)', '1665', 1, 1, 5),
(31, 'Sostenibilidad aplicada al sistema productivo', '1708', 1, 10, 5),
(32, 'Administración de sistemas operativos', '0374', 6, 7, 4),
(33, 'Servicios de red e Internet', '0375', 5, 8, 4),
(34, 'Implantación de aplicaciones web', '0376', 5, 2, 4),
(35, 'Administración de sistemas gestores de bases de datos', '0377', 3, 3, 4),
(36, 'Seguridad y alta disponibilidad', '0378', 4, 6, 4),
(37, 'Inglés profesional (GS)', '0179', 2, 9, 4),
(38, 'Itinerario personal para la empleabilidad II', '1710', 3, 10, 4),
(39, 'Módulo profesional optativo (GS)', '9993', 3, 4, 4),
(40, 'Proyecto intermodular de Administración de Sistemas Informáticos en Red', '0379', 1, 7, 4),
(41, 'Administración de sistemas operativos', '0374', 6, 8, 6),
(42, 'Servicios de red e Internet', '0375', 5, 2, 6),
(43, 'Implantación de aplicaciones web', '0376', 5, 6, 6),
(44, 'Administración de sistemas gestores de bases de datos', '0377', 3, 5, 6),
(45, 'Seguridad y alta disponibilidad', '0378', 4, 7, 6),
(46, 'Inglés profesional (GS)', '0179', 2, 9, 6),
(47, 'Itinerario personal para la empleabilidad II', '1710', 3, 10, 6),
(48, 'Módulo profesional optativo (GS)', '9993', 3, 1, 6),
(49, 'Proyecto intermodular de Administración de Sistemas Informáticos en Red', '0379', 1, 8, 6),
(50, 'Sistemas informáticos', '0483', 5, 2, 7),
(51, 'Bases de datos', '0484', 5, 3, 7),
(52, 'Programación', '0485', 7, 4, 7),
(53, 'Lenguajes de marcas y sistemas de gestión de información', '0373', 4, 5, 7),
(54, 'Entornos de desarrollo', '0487', 3, 1, 7),
(55, 'Itinerario personal para la empleabilidad I', '1709', 3, 10, 7),
(56, 'Digitalización aplicada a los sectores productivos (GS)', '1665', 1, 3, 7),
(57, 'Sostenibilidad aplicada al sistema productivo', '1708', 1, 10, 7),
(58, 'Desarrollo web en entorno cliente', '0612', 6, 4, 8),
(59, 'Desarrollo web en entorno servidor', '0613', 8, 5, 8),
(60, 'Despliegue de aplicaciones web', '0614', 5, 6, 8),
(61, 'Diseño de interfaces web', '0615', 6, 7, 8),
(62, 'Inglés profesional (GS)', '0179', 2, 9, 8),
(63, 'Itinerario personal para la empleabilidad II', '1710', 3, 10, 8),
(64, 'Módulo profesional optativo (GS)', '9993', 3, 1, 8),
(65, 'Proyecto intermodular de Desarrollo de Aplicaciones Web', '0616', 1, 3, 8),
(66, 'Sistemas informáticos', '0483', 5, 8, 9),
(67, 'Bases de datos', '0484', 5, 4, 9),
(68, 'Programación', '0485', 7, 5, 9),
(69, 'Lenguajes de marcas y sistemas de gestión de información', '0373', 4, 1, 9),
(70, 'Entornos de desarrollo', '0487', 3, 3, 9),
(71, 'Itinerario personal para la empleabilidad I', '1709', 3, 10, 9),
(72, 'Digitalización aplicada a los sectores productivos (GS)', '1665', 1, 4, 9),
(73, 'Sostenibilidad aplicada al sistema productivo', '1708', 1, 10, 9),
(74, 'Acceso a datos', '0486', 5, 5, 10),
(75, 'Desarrollo de interfaces', '0488', 5, 1, 10),
(76, 'Programación multimedia y dispositivos móviles', '0489', 4, 3, 10),
(77, 'Programación de servicios y procesos', '0490', 4, 4, 10),
(78, 'Sistemas de gestión empresarial', '0491', 5, 5, 10),
(79, 'Inglés profesional (GS)', '0179', 2, 9, 10),
(80, 'Itinerario personal para la empleabilidad II', '1710', 3, 10, 10),
(81, 'Módulo profesional optativo (GS)', '9993', 3, 1, 10),
(82, 'Proyecto intermodular de Desarrollo de Aplicaciones Multiplataforma', '0492', 1, 3, 10);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `profesores`
--

CREATE TABLE `profesores` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellidos` varchar(100) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `especialidad_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `profesores`
--

INSERT INTO `profesores` (`id`, `nombre`, `apellidos`, `correo`, `especialidad_id`) VALUES
(1, 'José Luis', 'Pro', 'jlpro@profes.com', 1),
(2, 'Julio', 'Martínez', 'julio@profes.com', 2),
(3, 'Marta', 'Sánchez Romero', 'marta.sanchez@profes.com', 1),
(4, 'Antonio', 'Gómez Ruiz', 'antonio.gomez@profes.com', 1),
(5, 'Laura', 'Fernández Martín', 'laura.fernandez@profes.com', 1),
(6, 'Elena', 'Pérez Díaz', 'elena.perez@profes.com', 2),
(7, 'David', 'Moreno Torres', 'david.moreno@profes.com', 2),
(8, 'Carmen', 'López Navarro', 'carmen.lopez@profes.com', 2),
(9, 'Isabel', 'Ruiz García', 'isabel.ruiz@profes.com', 3),
(10, 'Francisco', 'Jiménez Ortega', 'francisco.jimenez@profes.com', 4);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `titulaciones`
--

CREATE TABLE `titulaciones` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `codigo` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `titulaciones`
--

INSERT INTO `titulaciones` (`id`, `nombre`, `codigo`) VALUES
(1, 'Sistemas Microinformáticos y Redes', 'SMR'),
(2, 'Administración de Sistemas Informáticos en Red', 'ASIR'),
(3, 'Desarrollo de Aplicaciones Web', 'DAW'),
(4, 'Desarrollo de Aplicaciones Multiplataforma', 'DAM');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `alumnos`
--
ALTER TABLE `alumnos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `alumnos_modulos`
--
ALTER TABLE `alumnos_modulos`
  ADD PRIMARY KEY (`alumno_id`,`modulo_id`),
  ADD KEY `FK_modulos` (`modulo_id`);

--
-- Indices de la tabla `especialidades`
--
ALTER TABLE `especialidades`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `grupos`
--
ALTER TABLE `grupos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK_tutores` (`tutor_id`),
  ADD KEY `FK_titulaciones` (`titulacion_id`);

--
-- Indices de la tabla `modulos`
--
ALTER TABLE `modulos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK_profesores` (`profesor_id`),
  ADD KEY `FK_grupos` (`grupo_id`);

--
-- Indices de la tabla `profesores`
--
ALTER TABLE `profesores`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK_especialidades` (`especialidad_id`);

--
-- Indices de la tabla `titulaciones`
--
ALTER TABLE `titulaciones`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `alumnos`
--
ALTER TABLE `alumnos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=107;

--
-- AUTO_INCREMENT de la tabla `especialidades`
--
ALTER TABLE `especialidades`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `grupos`
--
ALTER TABLE `grupos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `modulos`
--
ALTER TABLE `modulos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=83;

--
-- AUTO_INCREMENT de la tabla `profesores`
--
ALTER TABLE `profesores`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `titulaciones`
--
ALTER TABLE `titulaciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `alumnos_modulos`
--
ALTER TABLE `alumnos_modulos`
  ADD CONSTRAINT `FK_alumnos` FOREIGN KEY (`alumno_id`) REFERENCES `alumnos` (`id`),
  ADD CONSTRAINT `FK_modulos` FOREIGN KEY (`modulo_id`) REFERENCES `modulos` (`id`);

--
-- Filtros para la tabla `grupos`
--
ALTER TABLE `grupos`
  ADD CONSTRAINT `FK_titulaciones` FOREIGN KEY (`titulacion_id`) REFERENCES `titulaciones` (`id`),
  ADD CONSTRAINT `FK_tutores` FOREIGN KEY (`tutor_id`) REFERENCES `profesores` (`id`);

--
-- Filtros para la tabla `modulos`
--
ALTER TABLE `modulos`
  ADD CONSTRAINT `FK_grupos` FOREIGN KEY (`grupo_id`) REFERENCES `grupos` (`id`),
  ADD CONSTRAINT `FK_profesores` FOREIGN KEY (`profesor_id`) REFERENCES `profesores` (`id`);

--
-- Filtros para la tabla `profesores`
--
ALTER TABLE `profesores`
  ADD CONSTRAINT `FK_especialidades` FOREIGN KEY (`especialidad_id`) REFERENCES `especialidades` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
