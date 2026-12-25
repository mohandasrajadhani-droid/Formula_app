window.SHEETS.S=String.raw`
# 11 | B | 1 | Computer systems and number systems
Byte ;; ~1 byte = 8 bits
Kilobyte ;; ~1 KB = 1024 bytes
Megabyte and gigabyte ;; ~1 MB = 1024 KB, 1 GB = 1024 MB
Binary to decimal ;; ~Decimal value = sum of each bit × 2 raised to its position ;; Positions count from 0 on the right.
Decimal to binary ;; ~Binary = remainders of repeated division by 2, read from bottom to top
Values from n bits ;; ~Number of different values = 2ⁿ
One hexadecimal digit ;; ~1 hexadecimal digit = 4 bits
One octal digit ;; ~1 octal digit = 3 bits
# 11 | B | 2 | Boolean logic
De Morgan, NOT of OR ;; ~(A + B)' = A' · B'
De Morgan, NOT of AND ;; ~(A · B)' = A' + B'
Identity law ;; ~A + 0 = A, A · 1 = A
Null law ;; ~A + 1 = 1, A · 0 = 0
Complement law ;; ~A + A' = 1, A · A' = 0
Idempotent law ;; ~A + A = A, A · A = A
Absorption law ;; ~A + A · B = A
Distributive law ;; ~A + B · C = (A + B) · (A + C)
XOR gate ;; ~A XOR B = A · B' + A' · B
NAND gate ;; ~A NAND B = (A · B)'
# 11 | B | 3 | Python basics
True division ;; ~7 / 2 = 3.5
Floor division ;; ~7 // 2 = 3
Remainder operator ;; ~7 % 2 = 1
Power operator ;; ~2 ** 3 = 8
Range of numbers ;; ~range(1, 5) = 1, 2, 3, 4 ;; The stop value is left out.
String slice ;; ~"Python"[1:4] = "yth"
Negative index ;; ~"Python"[-1] = "n"
Length function ;; ~len([4, 5, 6]) = 3
# 12 | B | 1 | Functions, files and stacks
Stack order ;; ~Stack = last in, first out ;; push adds and pop removes at the same end.
Stack push in Python ;; ~s.append(x) = push x
Stack pop in Python ;; ~s.pop() = remove and return the top item
Read mode ;; ~open(name, 'r') = read ;; Error if the file does not exist.
Write mode ;; ~open(name, 'w') = write ;; Erases existing content.
Append mode ;; ~open(name, 'a') = add at the end
# 12 | B | 2 | Computer networks
Transfer time ;; ~Time = Size of data in bits ÷ Data rate in bits per second
HTTP and HTTPS ;; ~HTTPS = HTTP with encryption
DNS ;; ~DNS = translates a domain name to an IP address
IPv4 address length ;; ~IPv4 address = 32 bits
IPv6 address length ;; ~IPv6 address = 128 bits
MAC address length ;; ~MAC address = 48 bits
# 12 | B | 3 | Database and SQL
Select with a condition ;; ~SELECT columns FROM table WHERE condition = matching rows only
Sorting rows ;; ~ORDER BY column DESC = largest first
Grouping rows ;; ~GROUP BY column with HAVING = conditions on groups
Count all rows ;; ~COUNT(*) = number of rows, including NULL values
Count a column ;; ~COUNT(column) = number of values that are not NULL
Degree and cardinality ;; ~Degree = number of columns, Cardinality = number of rows
Size of a Cartesian product ;; ~Rows = m × n, Columns = a + b
`;
