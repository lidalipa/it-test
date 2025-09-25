WITH RecursiveSubdivisions AS (
    SELECT s.id, s.name, s.parent_id, 0 as sub_level
    FROM subdivisions s
    WHERE s.id = (SELECT subdivision_id FROM collaborators WHERE id = 710253)
    
    UNION ALL
    
    SELECT s.id, s.name, s.parent_id, rs.sub_level + 1 as sub_level
    FROM subdivisions s
    INNER JOIN RecursiveSubdivisions rs ON s.parent_id = rs.id
    WHERE s.id NOT IN (100055, 100059) 
),
EmployeeCounts AS (
    SELECT subdivision_id, COUNT(*) as colls_count
    FROM collaborators
    GROUP BY subdivision_id
)

SELECT c.id, c.name, s.name as sub_name, c.subdivision_id as sub_id, rs.sub_level, ec.colls_count
FROM collaborators c
INNER JOIN RecursiveSubdivisions rs ON c.subdivision_id = rs.id
INNER JOIN subdivisions s ON c.subdivision_id = s.id
INNER JOIN EmployeeCounts ec ON c.subdivision_id = ec.subdivision_id
WHERE c.age < 40 AND c.subdivision_id NOT IN (100055, 100059)
ORDER BY rs.sub_level ASC;