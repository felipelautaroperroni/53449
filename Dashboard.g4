grammar Dashboard;

// --- REGLAS SINTÁCTICAS (PARSER RULES) ---

programa : 'tablero' ID '{' elemento* '}' EOF ;

elemento : fuente
         | metrica
         | grafico
         | filtro
         | alerta
         | NEWLINE // Permite líneas vacías dentro del bloque {}
         ;

fuente : 'fuente' ID 'tipo' tipo_fuente 'ruta' CADENA ';' ;

tipo_fuente : 'csv' | 'api' | 'json' ;

metrica : 'metrica' ID '=' agregacion '(' campo ')' ';' ;

agregacion : 'suma' | 'promedio' | 'maximo' | 'minimo' | 'contar' ;

grafico : 'grafico' ID '{' 'tipo' '=' tipo_grafico ';' 'usar' '=' ID ';' '}' ;

tipo_grafico : 'barras' | 'lineas' | 'torta' | 'tabla' ;

filtro : 'filtro' campo operador valor ';' ;

operador : '==' | '!=' | '>' | '<' | '>=' | '<=' ;

alerta : 'alerta' 'si' ID operador valor 'entonces' CADENA ';' ;

campo : ID ('.' ID)* ;

valor : CADENA   #valCadena
      | NUMERO   #valNumero
      | BOOLEANO #valBooleano
      ;


// --- REGLAS LÉXICAS (LEXER TOKENS) ---

BOOLEANO : 'verdadero' | 'falsos' | 'falso' ;

// Un identificador comienza con letra o guion bajo, seguido de letras, números o guiones bajos
ID : [a-zA-Z_] [a-zA-Z0-9_]* ;

// Soporta strings delimitados por comillas dobles
CADENA : '"' (~['"\r\n])* '"' ;

// Soporta enteros y decimales opcionales (ej: 100000 o 45.23)
NUMERO : [0-9]+ ('.' [0-9]+)? ;

// Manejo de fin de línea estándar
NEWLINE : ( '\r'? '\n' )+ ;

// Ignora los espacios en blanco y tabulaciones para no ensuciar el parser
WS : [ \t]+ -> skip ;