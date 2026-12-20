/*
BLOQUE 3: Consultas (SELECT) — Nivel Avanzado
Múltiples JOINs, combinaciones externas (LEFT JOIN), subconsultas correlacionadas.

*/


-- 21. Obtener un listado completo de las notas de los alumnos de “DAW1”: nombre y apellidos del alumno, nombre
-- del módulo y calificación (mostrando “Sin calificar” si es NULL).

SELECT  g.codigo AS curso, CONCAT (a.nombre,' ',a.apellidos) AS nombre_apellidos, 
		m.nombre, am.calificacion
        FROM grupos g 
        INNER JOIN modulos m
        		ON g.id=m.grupo_id
         LEFT JOIN alumnos_modulos am
         		ON m.id=am.modulo_id
        INNER JOIN alumnos a 
        		ON a.id=am.alumno_id
        WHERE g.codigo LIKE ('DAW1');




/*

22. Mostrar los profesores (nombre y apellidos) que NO son tutores de ningún grupo.
23. Obtener los alumnos (id, nombre, apellidos) que tienen todas sus matrículas evaluadas (es decir, que no tienen
ningún módulo con calificación NULL).
24. Listar los módulos que se imparten en más de un grupo distinto (por ejemplo, en turno de mañana y tarde o en
distintos ciclos), indicando el código del módulo, su nombre y en cuántos grupos aparece.
25. Obtener el nombre y apellidos de los alumnos cuya nota media individual sea superior a la nota media global
de todo el instituto.
26. Mostrar para cada titulación (nombre de la titulación) el número total de grupos, el número total de módulos y
la suma total de horas semanales que se imparten en ella.
27. Obtener el ranking de los 3 alumnos con mejor nota media en módulos de 1er curso (curso = '1'), mostrando
nombre, apellidos y nota media (solo alumnos con al menos 2 notas registradas).
28. Listar los profesores que imparten clase en el mismo grupo del que son tutores, indicando el nombre del
profesor, el código del grupo y el nombre del módulo.
29. Mostrar los alumnos que han suspendido (nota < 5) todos los módulos en los que tienen calificación registrada
(excluyendo a los que no tienen ninguna nota).
30. Utilizando una expresión de tabla común o subconsulta, mostrar por cada grupo su código, el alumno con la
nota más alta en ese grupo y cuál fue esa nota máxima.

*/