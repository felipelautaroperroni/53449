// Generated from c:/Users/felip/OneDrive/Documentos/UTN/ssl-antlr-calculator-main/Dashboard.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import DashboardListener from './DashboardListener.js';
import DashboardVisitor from './DashboardVisitor.js';

const serializedATN = [4,1,42,113,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,
1,0,1,0,1,0,1,0,5,0,31,8,0,10,0,12,0,34,9,0,1,0,1,0,1,0,1,1,1,1,1,1,1,1,
1,1,1,1,3,1,45,8,1,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,3,1,3,1,4,1,4,1,4,1,
4,1,4,1,4,1,4,1,4,1,4,1,5,1,5,1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,
6,1,6,1,6,1,7,1,7,1,8,1,8,1,8,1,8,1,8,1,8,1,9,1,9,1,10,1,10,1,10,1,10,1,
10,1,10,1,10,1,10,1,10,1,11,1,11,1,11,5,11,103,8,11,10,11,12,11,106,9,11,
1,12,1,12,1,12,3,12,111,8,12,1,12,0,0,13,0,2,4,6,8,10,12,14,16,18,20,22,
24,0,4,1,0,8,10,1,0,15,19,1,0,22,25,1,0,27,32,108,0,26,1,0,0,0,2,44,1,0,
0,0,4,46,1,0,0,0,6,54,1,0,0,0,8,56,1,0,0,0,10,65,1,0,0,0,12,67,1,0,0,0,14,
80,1,0,0,0,16,82,1,0,0,0,18,88,1,0,0,0,20,90,1,0,0,0,22,99,1,0,0,0,24,110,
1,0,0,0,26,27,5,1,0,0,27,28,5,38,0,0,28,32,5,2,0,0,29,31,3,2,1,0,30,29,1,
0,0,0,31,34,1,0,0,0,32,30,1,0,0,0,32,33,1,0,0,0,33,35,1,0,0,0,34,32,1,0,
0,0,35,36,5,3,0,0,36,37,5,0,0,1,37,1,1,0,0,0,38,45,3,4,2,0,39,45,3,8,4,0,
40,45,3,12,6,0,41,45,3,16,8,0,42,45,3,20,10,0,43,45,5,41,0,0,44,38,1,0,0,
0,44,39,1,0,0,0,44,40,1,0,0,0,44,41,1,0,0,0,44,42,1,0,0,0,44,43,1,0,0,0,
45,3,1,0,0,0,46,47,5,4,0,0,47,48,5,38,0,0,48,49,5,5,0,0,49,50,3,6,3,0,50,
51,5,6,0,0,51,52,5,39,0,0,52,53,5,7,0,0,53,5,1,0,0,0,54,55,7,0,0,0,55,7,
1,0,0,0,56,57,5,11,0,0,57,58,5,38,0,0,58,59,5,12,0,0,59,60,3,10,5,0,60,61,
5,13,0,0,61,62,3,22,11,0,62,63,5,14,0,0,63,64,5,7,0,0,64,9,1,0,0,0,65,66,
7,1,0,0,66,11,1,0,0,0,67,68,5,20,0,0,68,69,5,38,0,0,69,70,5,2,0,0,70,71,
5,5,0,0,71,72,5,12,0,0,72,73,3,14,7,0,73,74,5,7,0,0,74,75,5,21,0,0,75,76,
5,12,0,0,76,77,5,38,0,0,77,78,5,7,0,0,78,79,5,3,0,0,79,13,1,0,0,0,80,81,
7,2,0,0,81,15,1,0,0,0,82,83,5,26,0,0,83,84,3,22,11,0,84,85,3,18,9,0,85,86,
3,24,12,0,86,87,5,7,0,0,87,17,1,0,0,0,88,89,7,3,0,0,89,19,1,0,0,0,90,91,
5,33,0,0,91,92,5,34,0,0,92,93,5,38,0,0,93,94,3,18,9,0,94,95,3,24,12,0,95,
96,5,35,0,0,96,97,5,39,0,0,97,98,5,7,0,0,98,21,1,0,0,0,99,104,5,38,0,0,100,
101,5,36,0,0,101,103,5,38,0,0,102,100,1,0,0,0,103,106,1,0,0,0,104,102,1,
0,0,0,104,105,1,0,0,0,105,23,1,0,0,0,106,104,1,0,0,0,107,111,5,39,0,0,108,
111,5,40,0,0,109,111,5,37,0,0,110,107,1,0,0,0,110,108,1,0,0,0,110,109,1,
0,0,0,111,25,1,0,0,0,4,32,44,104,110];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class DashboardParser extends antlr4.Parser {

    static grammarFileName = "Dashboard.g4";
    static literalNames = [ null, "'tablero'", "'{'", "'}'", "'fuente'", 
                            "'tipo'", "'ruta'", "';'", "'csv'", "'api'", 
                            "'json'", "'metrica'", "'='", "'('", "')'", 
                            "'suma'", "'promedio'", "'maximo'", "'minimo'", 
                            "'contar'", "'grafico'", "'usar'", "'barras'", 
                            "'lineas'", "'torta'", "'tabla'", "'filtro'", 
                            "'=='", "'!='", "'>'", "'<'", "'>='", "'<='", 
                            "'alerta'", "'si'", "'entonces'", "'.'" ];
    static symbolicNames = [ null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, "BOOLEANO", "ID", 
                             "CADENA", "NUMERO", "NEWLINE", "WS" ];
    static ruleNames = [ "programa", "elemento", "fuente", "tipo_fuente", 
                         "metrica", "agregacion", "grafico", "tipo_grafico", 
                         "filtro", "operador", "alerta", "campo", "valor" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = DashboardParser.ruleNames;
        this.literalNames = DashboardParser.literalNames;
        this.symbolicNames = DashboardParser.symbolicNames;
    }



	programa() {
	    let localctx = new ProgramaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, DashboardParser.RULE_programa);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 26;
	        this.match(DashboardParser.T__0);
	        this.state = 27;
	        this.match(DashboardParser.ID);
	        this.state = 28;
	        this.match(DashboardParser.T__1);
	        this.state = 32;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while((((_la) & ~0x1f) === 0 && ((1 << _la) & 68159504) !== 0) || _la===33 || _la===41) {
	            this.state = 29;
	            this.elemento();
	            this.state = 34;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 35;
	        this.match(DashboardParser.T__2);
	        this.state = 36;
	        this.match(DashboardParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	elemento() {
	    let localctx = new ElementoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, DashboardParser.RULE_elemento);
	    try {
	        this.state = 44;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 4:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 38;
	            this.fuente();
	            break;
	        case 11:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 39;
	            this.metrica();
	            break;
	        case 20:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 40;
	            this.grafico();
	            break;
	        case 26:
	            this.enterOuterAlt(localctx, 4);
	            this.state = 41;
	            this.filtro();
	            break;
	        case 33:
	            this.enterOuterAlt(localctx, 5);
	            this.state = 42;
	            this.alerta();
	            break;
	        case 41:
	            this.enterOuterAlt(localctx, 6);
	            this.state = 43;
	            this.match(DashboardParser.NEWLINE);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	fuente() {
	    let localctx = new FuenteContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, DashboardParser.RULE_fuente);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 46;
	        this.match(DashboardParser.T__3);
	        this.state = 47;
	        this.match(DashboardParser.ID);
	        this.state = 48;
	        this.match(DashboardParser.T__4);
	        this.state = 49;
	        this.tipo_fuente();
	        this.state = 50;
	        this.match(DashboardParser.T__5);
	        this.state = 51;
	        this.match(DashboardParser.CADENA);
	        this.state = 52;
	        this.match(DashboardParser.T__6);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	tipo_fuente() {
	    let localctx = new Tipo_fuenteContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, DashboardParser.RULE_tipo_fuente);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 54;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 1792) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	metrica() {
	    let localctx = new MetricaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, DashboardParser.RULE_metrica);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 56;
	        this.match(DashboardParser.T__10);
	        this.state = 57;
	        this.match(DashboardParser.ID);
	        this.state = 58;
	        this.match(DashboardParser.T__11);
	        this.state = 59;
	        this.agregacion();
	        this.state = 60;
	        this.match(DashboardParser.T__12);
	        this.state = 61;
	        this.campo();
	        this.state = 62;
	        this.match(DashboardParser.T__13);
	        this.state = 63;
	        this.match(DashboardParser.T__6);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	agregacion() {
	    let localctx = new AgregacionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, DashboardParser.RULE_agregacion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 65;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 1015808) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	grafico() {
	    let localctx = new GraficoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, DashboardParser.RULE_grafico);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 67;
	        this.match(DashboardParser.T__19);
	        this.state = 68;
	        this.match(DashboardParser.ID);
	        this.state = 69;
	        this.match(DashboardParser.T__1);
	        this.state = 70;
	        this.match(DashboardParser.T__4);
	        this.state = 71;
	        this.match(DashboardParser.T__11);
	        this.state = 72;
	        this.tipo_grafico();
	        this.state = 73;
	        this.match(DashboardParser.T__6);
	        this.state = 74;
	        this.match(DashboardParser.T__20);
	        this.state = 75;
	        this.match(DashboardParser.T__11);
	        this.state = 76;
	        this.match(DashboardParser.ID);
	        this.state = 77;
	        this.match(DashboardParser.T__6);
	        this.state = 78;
	        this.match(DashboardParser.T__2);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	tipo_grafico() {
	    let localctx = new Tipo_graficoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, DashboardParser.RULE_tipo_grafico);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 80;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 62914560) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	filtro() {
	    let localctx = new FiltroContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, DashboardParser.RULE_filtro);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 82;
	        this.match(DashboardParser.T__25);
	        this.state = 83;
	        this.campo();
	        this.state = 84;
	        this.operador();
	        this.state = 85;
	        this.valor();
	        this.state = 86;
	        this.match(DashboardParser.T__6);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	operador() {
	    let localctx = new OperadorContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 18, DashboardParser.RULE_operador);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 88;
	        _la = this._input.LA(1);
	        if(!(((((_la - 27)) & ~0x1f) === 0 && ((1 << (_la - 27)) & 63) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	alerta() {
	    let localctx = new AlertaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 20, DashboardParser.RULE_alerta);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 90;
	        this.match(DashboardParser.T__32);
	        this.state = 91;
	        this.match(DashboardParser.T__33);
	        this.state = 92;
	        this.match(DashboardParser.ID);
	        this.state = 93;
	        this.operador();
	        this.state = 94;
	        this.valor();
	        this.state = 95;
	        this.match(DashboardParser.T__34);
	        this.state = 96;
	        this.match(DashboardParser.CADENA);
	        this.state = 97;
	        this.match(DashboardParser.T__6);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	campo() {
	    let localctx = new CampoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 22, DashboardParser.RULE_campo);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 99;
	        this.match(DashboardParser.ID);
	        this.state = 104;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===36) {
	            this.state = 100;
	            this.match(DashboardParser.T__35);
	            this.state = 101;
	            this.match(DashboardParser.ID);
	            this.state = 106;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	valor() {
	    let localctx = new ValorContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 24, DashboardParser.RULE_valor);
	    try {
	        this.state = 110;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 39:
	            localctx = new ValCadenaContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 107;
	            this.match(DashboardParser.CADENA);
	            break;
	        case 40:
	            localctx = new ValNumeroContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 108;
	            this.match(DashboardParser.NUMERO);
	            break;
	        case 37:
	            localctx = new ValBooleanoContext(this, localctx);
	            this.enterOuterAlt(localctx, 3);
	            this.state = 109;
	            this.match(DashboardParser.BOOLEANO);
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

DashboardParser.EOF = antlr4.Token.EOF;
DashboardParser.T__0 = 1;
DashboardParser.T__1 = 2;
DashboardParser.T__2 = 3;
DashboardParser.T__3 = 4;
DashboardParser.T__4 = 5;
DashboardParser.T__5 = 6;
DashboardParser.T__6 = 7;
DashboardParser.T__7 = 8;
DashboardParser.T__8 = 9;
DashboardParser.T__9 = 10;
DashboardParser.T__10 = 11;
DashboardParser.T__11 = 12;
DashboardParser.T__12 = 13;
DashboardParser.T__13 = 14;
DashboardParser.T__14 = 15;
DashboardParser.T__15 = 16;
DashboardParser.T__16 = 17;
DashboardParser.T__17 = 18;
DashboardParser.T__18 = 19;
DashboardParser.T__19 = 20;
DashboardParser.T__20 = 21;
DashboardParser.T__21 = 22;
DashboardParser.T__22 = 23;
DashboardParser.T__23 = 24;
DashboardParser.T__24 = 25;
DashboardParser.T__25 = 26;
DashboardParser.T__26 = 27;
DashboardParser.T__27 = 28;
DashboardParser.T__28 = 29;
DashboardParser.T__29 = 30;
DashboardParser.T__30 = 31;
DashboardParser.T__31 = 32;
DashboardParser.T__32 = 33;
DashboardParser.T__33 = 34;
DashboardParser.T__34 = 35;
DashboardParser.T__35 = 36;
DashboardParser.BOOLEANO = 37;
DashboardParser.ID = 38;
DashboardParser.CADENA = 39;
DashboardParser.NUMERO = 40;
DashboardParser.NEWLINE = 41;
DashboardParser.WS = 42;

DashboardParser.RULE_programa = 0;
DashboardParser.RULE_elemento = 1;
DashboardParser.RULE_fuente = 2;
DashboardParser.RULE_tipo_fuente = 3;
DashboardParser.RULE_metrica = 4;
DashboardParser.RULE_agregacion = 5;
DashboardParser.RULE_grafico = 6;
DashboardParser.RULE_tipo_grafico = 7;
DashboardParser.RULE_filtro = 8;
DashboardParser.RULE_operador = 9;
DashboardParser.RULE_alerta = 10;
DashboardParser.RULE_campo = 11;
DashboardParser.RULE_valor = 12;

class ProgramaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_programa;
    }

	ID() {
	    return this.getToken(DashboardParser.ID, 0);
	};

	EOF() {
	    return this.getToken(DashboardParser.EOF, 0);
	};

	elemento = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ElementoContext);
	    } else {
	        return this.getTypedRuleContext(ElementoContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterPrograma(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitPrograma(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitPrograma(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ElementoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_elemento;
    }

	fuente() {
	    return this.getTypedRuleContext(FuenteContext,0);
	};

	metrica() {
	    return this.getTypedRuleContext(MetricaContext,0);
	};

	grafico() {
	    return this.getTypedRuleContext(GraficoContext,0);
	};

	filtro() {
	    return this.getTypedRuleContext(FiltroContext,0);
	};

	alerta() {
	    return this.getTypedRuleContext(AlertaContext,0);
	};

	NEWLINE() {
	    return this.getToken(DashboardParser.NEWLINE, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterElemento(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitElemento(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitElemento(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class FuenteContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_fuente;
    }

	ID() {
	    return this.getToken(DashboardParser.ID, 0);
	};

	tipo_fuente() {
	    return this.getTypedRuleContext(Tipo_fuenteContext,0);
	};

	CADENA() {
	    return this.getToken(DashboardParser.CADENA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterFuente(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitFuente(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitFuente(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Tipo_fuenteContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_tipo_fuente;
    }


	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterTipo_fuente(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitTipo_fuente(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitTipo_fuente(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class MetricaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_metrica;
    }

	ID() {
	    return this.getToken(DashboardParser.ID, 0);
	};

	agregacion() {
	    return this.getTypedRuleContext(AgregacionContext,0);
	};

	campo() {
	    return this.getTypedRuleContext(CampoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterMetrica(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitMetrica(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitMetrica(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AgregacionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_agregacion;
    }


	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterAgregacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitAgregacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitAgregacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class GraficoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_grafico;
    }

	ID = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(DashboardParser.ID);
	    } else {
	        return this.getToken(DashboardParser.ID, i);
	    }
	};


	tipo_grafico() {
	    return this.getTypedRuleContext(Tipo_graficoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterGrafico(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitGrafico(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitGrafico(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Tipo_graficoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_tipo_grafico;
    }


	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterTipo_grafico(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitTipo_grafico(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitTipo_grafico(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class FiltroContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_filtro;
    }

	campo() {
	    return this.getTypedRuleContext(CampoContext,0);
	};

	operador() {
	    return this.getTypedRuleContext(OperadorContext,0);
	};

	valor() {
	    return this.getTypedRuleContext(ValorContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterFiltro(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitFiltro(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitFiltro(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class OperadorContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_operador;
    }


	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterOperador(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitOperador(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitOperador(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AlertaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_alerta;
    }

	ID() {
	    return this.getToken(DashboardParser.ID, 0);
	};

	operador() {
	    return this.getTypedRuleContext(OperadorContext,0);
	};

	valor() {
	    return this.getTypedRuleContext(ValorContext,0);
	};

	CADENA() {
	    return this.getToken(DashboardParser.CADENA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterAlerta(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitAlerta(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitAlerta(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CampoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_campo;
    }

	ID = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(DashboardParser.ID);
	    } else {
	        return this.getToken(DashboardParser.ID, i);
	    }
	};


	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterCampo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitCampo(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitCampo(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ValorContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = DashboardParser.RULE_valor;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class ValBooleanoContext extends ValorContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	BOOLEANO() {
	    return this.getToken(DashboardParser.BOOLEANO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterValBooleano(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitValBooleano(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitValBooleano(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DashboardParser.ValBooleanoContext = ValBooleanoContext;

class ValNumeroContext extends ValorContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	NUMERO() {
	    return this.getToken(DashboardParser.NUMERO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterValNumero(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitValNumero(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitValNumero(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DashboardParser.ValNumeroContext = ValNumeroContext;

class ValCadenaContext extends ValorContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	CADENA() {
	    return this.getToken(DashboardParser.CADENA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.enterValCadena(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof DashboardListener ) {
	        listener.exitValCadena(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof DashboardVisitor ) {
	        return visitor.visitValCadena(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

DashboardParser.ValCadenaContext = ValCadenaContext;


DashboardParser.ProgramaContext = ProgramaContext; 
DashboardParser.ElementoContext = ElementoContext; 
DashboardParser.FuenteContext = FuenteContext; 
DashboardParser.Tipo_fuenteContext = Tipo_fuenteContext; 
DashboardParser.MetricaContext = MetricaContext; 
DashboardParser.AgregacionContext = AgregacionContext; 
DashboardParser.GraficoContext = GraficoContext; 
DashboardParser.Tipo_graficoContext = Tipo_graficoContext; 
DashboardParser.FiltroContext = FiltroContext; 
DashboardParser.OperadorContext = OperadorContext; 
DashboardParser.AlertaContext = AlertaContext; 
DashboardParser.CampoContext = CampoContext; 
DashboardParser.ValorContext = ValorContext; 
