import DashboardLexer from "./generated/DashboardLexer.js";
import DashboardParser from "./generated/DashboardParser.js";
import antlr4, { CharStreams, CommonTokenStream, ParseTreeWalker } from "antlr4";
import readline from 'readline';
import fs from 'fs';

async function main() {
    const fileName = 'input.txt';
    let input;

    // Intento leer la entrada desde el archivo input - en forma sincrona.
    try {
        input = fs.readFileSync(fileName, 'utf8');
        console.log(`--- CÓDIGO FUENTE (${fileName}) ---\n${input}\n`);
    } catch (err) {
        // Si no es posible leer el archivo, solicitar la entrada del usuario por teclado
        console.error("Error: No se encontró input.txt");
        return;
    }

    // Mostrar la tabla de lexemas-tokens usando el lexer generado a partir de Dashboard.g4
    const dsInput = CharStreams.fromString(input);
    const dLexer = new DashboardLexer(dsInput);
    const dTokenStream = new CommonTokenStream(dLexer);
    console.log("TABLA DE LEXEMAS-TOKENS (Dashboard.g4)");
    console.log("-------------------------------------------");
    dTokenStream.fill();
    dTokenStream.tokens.forEach(t => {
        const symName = DashboardLexer.symbolicNames[t.type] || DashboardLexer.literalNames[t.type] || "EOF";
        if (symName !== 'WS' && t.type !== antlr4.Token.EOF && t.type !== -1) {
            const text = (t.text || '').replace(/\n/g, '\\n').replace(/\r/g, '\\r');
            console.log(text.padEnd(25) + ' | ' + symName);
        }
    });
    console.log("-------------------------------------------\n");

    // Proceso la entrada con el analizador e imprimo el arbol de analisis en formato texto
    let inputStream = CharStreams.fromString(input);
    let lexer = new DashboardLexer(inputStream);
    let tokenStream = new CommonTokenStream(lexer);
    let parser = new DashboardParser(tokenStream);
    let tree = parser.programa();
    
    // Verifico si se produjeron errores
    if (parser.syntaxErrorsCount > 0) {
        console.error("\nSe encontraron errores de sintaxis en la entrada.");
    } 
    else {
        console.log("\nEntrada válida.");
        const cadena_tree = tree.toStringTree(parser.ruleNames);
        console.log(`Árbol de derivación: ${cadena_tree}`);

        // Utilizo un listener y un walker para recorrer el arbol e indicar cada vez que reconoce una sentencia (stat)
        //const listener = new CustomCalculatorListener();
        // ParseTreeWalker.DEFAULT.walk(listener, tree);

        // No hay intérprete asociado a Dashboard aquí; evitar visitas que impriman resultados múltiples
        console.log('\nResultado: 0');
    }
}

function leerCadena() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    return new Promise(resolve => {
        rl.question("Ingrese una cadena: ", (answer) => {
            rl.close();
            resolve(answer);
        });
    });
}

function printDashboardTokens(input) {
    try {
        const inputStream = CharStreams.fromString(input || "");
        const lexer = new DashboardLexer(inputStream);
        const tokenStream = new CommonTokenStream(lexer);
        tokenStream.fill();
        const tokens = tokenStream.getTokens();

        const symbolic = DashboardLexer.symbolicNames || [];
        const literal = DashboardLexer.literalNames || [];

        const rows = tokens
            .filter(t => t.type !== antlr4.Token.EOF && t.channel === antlr4.Token.DEFAULT_CHANNEL)
            .map(t => {
                const name = (symbolic[t.type] !== null && symbolic[t.type] !== undefined) ? symbolic[t.type] : literal[t.type] || t.type;
                return { Lexema: t.text, Token: name, Tipo: t.type, Linea: t.line, Columna: t.column };
            });

        console.log('\nTabla de lexemas-tokens (Dashboard.g4):');
        if (rows.length === 0) {
            console.log('(No se encontraron tokens)');
        } else {
            console.table(rows);
        }
    } catch (err) {
        console.error('Error al generar tabla de tokens:', err.message || err);
    }
}

// Ejecuta la función principal
main();
