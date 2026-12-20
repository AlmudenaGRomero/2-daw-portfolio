/*
BLOQUE 1: Consultas (SELECT) — Nivel Básico
Proyección de columnas, filtros simples (WHERE), operadores LIKE/IS NULL, ordenación y límites.
*/


-- 01. Obtener el nombre, apellidos y correo de todos los profesores ordenados alfabéticamente por apellidos

SELECT nombre, apellidos, correo 
	FROM profesores	
	ORDER BY apellidos ASC;



-- 02. Listar todas las titulaciones mostrando su código y su nombre.

SELECT nombre, codigo 
	FROM titulaciones;


-- 03. Mostrar todos los datos de los alumnos nacidos antes del 1 de enero de 2000.

SELECT * 
	FROM alumnos
	WHERE fecha_nacimiento
        BETWEEN '2000-01-01'
            AND '2026-12-18';
/*
SELECT * 
	FROM alumnos
	WHERE fecha_nacimiento < '2000-01-01';
*/


-- 04. Obtener el nombre y las horas semanales de los módulos que tienen exactamente 6 horas semanales

SELECT nombre, horas_semanales 
	FROM modulos
	WHERE horas_semanales=6;


-- 05. Listar los alumnos cuyo primer apellido sea “López” (es decir, que sus apellidos empiecen por “López”)

SELECT * 
	FROM alumnos
	WHERE apellidos
    		LIKE  'López%';

/*
SELECT CONCANT (nombre, apellidos) AS nombre_completo
	FROM alumnos
	WHERE apellidos LIKE  'López%';
*/

-- 06. Mostrar los módulos cuyo nombre contenga la palabra “datos” (sin importar mayúsculas o minúsculas).

SELECT * FROM modulos
	WHERE nombre LIKE '%datos%';


-- 07. Obtener los 5 alumnos más jóvenes del instituto (mostrando nombre, apellidos y fecha de nacimiento).

SELECT nombre, apellidos, fecha_nacimiento 
	FROM alumnos
	ORDER BY fecha_nacimiento DESC
    	LIMIT 5;

/*
SELECT CONCANT(nombre,' ', apellidos) AS nombre_completo,  fecha_nacimiento
	FROM alumnos
	ORDER BY fecha_nacimiento DESC
    	LIMIT 5;

*/


-- 08. Listar las matrículas (tabla alumnos_modulos) que aún no tienen calificación asignada (NULL).

SELECT * 
	FROM alumnos_modulos
	WHERE calificacion IS NULL;


-- 09. Mostrar los códigos de módulo distintos que existen en la base de datos (sin repeticiones), ordenados de menor a mayor.

SELECT DISTINCT codigo 
	FROM modulos
    	ORDER BY codigo ASC;

/*

*/


-- 10. Obtener los alumnos cuyo teléfono empiece por “61” o por “62”

SELECT CONCAT (nombre,' ', apellidos) AS nombre_completo, telefono 
	FROM alumnos
	WHERE telefono 
	LIKE '61%' OR telefono LIKE '62%';


