/*
BLOQUE 2: Consultas (SELECT) — Nivel Intermedio
Funciones escalares y de agregación, agrupaciones (GROUP BY), filtros de grupo (HAVING) y combinaciones (JOIN).
*/

-- 11. Calcular cuántos alumnos hay registrados en total en la base de datos.

SELECT COUNT(*) AS total_alumnos
    FROM alumnos;


-- 12. Obtener la nota media, la nota máxima y la nota mínima de todas las calificaciones registradas en alumnos_modulos (redondeando la media a 2 decimales).

SELECT  ROUND(AVG(calificacion), 2) AS media_calificacion,
		MAX(calificacion) AS maxima_nota,
        MIN(calificacion) AS minima_nota
    FROM alumnos_modulos;



-- 13. Mostrar cuántos profesores pertenecen a cada especialidad, indicando el nombre de la especialidad y el total de profesores

SELECT COUNT(p.id) AS total_profesores, e.nombre
	FROM profesores p
    INNER JOIN especialidades e
        	ON p.especialidad_id = e.id
    GROUP BY e.id;


-- 14. Listar el código del grupo, el curso y el nombre completo (nombre y apellidos) de su tutor.

SELECT g.codigo, g.curso, p.nombre, p.apellidos
	FROM grupos g
    INNER JOIN profesores p
        	ON g.tutor_id= p.id;


-- 15. Obtener el nombre de cada módulo, su código, las horas semanales y el código del grupo al que pertenece,
-- ordenado por código de grupo y nombre de módulo.

SELECT m.nombre, m.codigo AS codigo_modulo, m.horas_semanales, g.codigo AS codigo_grupo
	FROM modulos m
    INNER JOIN grupos g
    		ON m.grupo_id=g.id
    ORDER BY g.codigo, m.nombre;


-- 16. Calcular el total de horas semanales de clase que tiene cada grupo (mostrando el código del grupo y la suma
-- de horas).

SELECT g.codigo, SUM(m.horas_semanales) AS horas
	FROM grupos g
    INNER JOIN modulos m 
    		ON m.grupo_id= g.id
    GROUP BY g.id, g.codigo 
    ORDER BY horas DESC;



-- 17. Mostrar aquellos profesores (nombre y apellidos) que imparten más de 25 horas semanales en total entre
-- todos sus módulos ordenando por número de horas desccendientes.

SELECT p.nombre, p.apellidos, SUM(m.horas_semanales) AS total_horas
	FROM profesores p 
    INNER JOIN modulos m 
    		ON p.id=m.profesor_id
    GROUP BY p.id
    HAVING total_horas >25      -- HAVING siempre se va detras del GROUP BY 
    ORDER BY total_horas DESC;




-- 18. Obtener la nota media de cada módulo (mostrando el id del módulo, su nombre y la nota media), ordenados
-- de mayor a menor media, pero solo para aquellos módulos que tengan una media superior a 6.50.

SELECT m.id, m.nombre, ROUND(AVG(a_m.calificacion), 2) AS nota_media_modulo
	FROM modulos m
    INNER JOIN alumnos_modulos a_m 
    		ON m.id= a_m.modulo_id
    GROUP BY m.id
    HAVING nota_media_modulo >6.5
    ORDER BY nota_media_modulo DESC;


-- 19. Listar todos los alumnos (nombre y apellidos) que están matriculados en el módulo con id 1, junto con la nota
-- obtenida en dicho módulo.


SELECT CONCAT(a.nombre, a.apellidos) AS nombre_alumno, am.calificacion
	FROM alumnos a 
    INNER JOIN alumnos_modulos am
    		ON a.id=am.alumno_id
    WHERE am.modulo_id = 1;


-- 20. Mostrar cuántos alumnos nacieron en cada año (año y cantidad), ordenado cronológicamente por año
    
SELECT COUNT(a.id) AS total_alumnos, YEAR (a.fecha_nacimiento) AS año
	FROM alumnos a
    GROUP BY año
    ORDER BY año;