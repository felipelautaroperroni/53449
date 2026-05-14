grammar Calculator;

// Gramática
prog: stat+ EOF; // Agregamos EOF para asegurar lectura completa

stat: expr NEWLINE?            #printExpr
    | ID EQ expr NEWLINE?      #assign
    | NEWLINE                  #blank
    ;

expr: expr op=(MUL|DIV) expr   #MulDiv
    | expr op=(ADD|SUB) expr   #AddSub
    | INT                      #int
    | ID                       #id
    | LPAREN expr RPAREN       #parens
    ;

// Lexemas
MUL : '*';
DIV : '/';
ADD : '+';
SUB : '-';
EQ  : '=';

// Soporta nombres como variable1 o _data
ID  : [a-zA-Z_][a-zA-Z0-9_]*; 

// Soporta números de cualquier longitud
INT : [0-9]+; 

LPAREN : '(';
RPAREN : ')';

// Maneja mejor los saltos de línea en diferentes SO
NEWLINE : ( '\r'? '\n' )+ ; 

// Ignora espacios y tabulaciones
WS : [ \t]+ -> skip;