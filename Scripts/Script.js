let displayVal = '0';
    let operacion = '';
    let primerNum = null;
    let esperandoSegundo = false;

    const disp = document.getElementById('Resultados');
    const expr = document.getElementById('expresion');

    function updateDisplay(val) {
        let str = String(val);
        if (str.length > 12) str = parseFloat(val).toPrecision(8);
        disp.textContent = str;
    }

    function numero(n) {
        if (esperandoSegundo) { displayVal = n; esperandoSegundo = false; }
        else { displayVal = displayVal === '0' ? n : displayVal + n; }
        updateDisplay(displayVal);
    }

    function decimal() {
        if (esperandoSegundo) { displayVal = '0.'; esperandoSegundo = false; }
        else if (!displayVal.includes('.')) displayVal += '.';
        updateDisplay(displayVal);
    }

    function operador(op) {
        const sym = { '/':'÷', '*':'×', '-':'−', '+':'+' };
        if (primerNum !== null && !esperandoSegundo) {
            const res = calcOp(primerNum, parseFloat(displayVal), operacion);
            displayVal = String(res);
            primerNum = res;
            updateDisplay(displayVal);
        } else {
            primerNum = parseFloat(displayVal);
        }
        operacion = op;
        esperandoSegundo = true;
        expr.textContent = primerNum + ' ' + sym[op];
    }

    function calcOp(a, b, op) {
        if (op === '+') return a + b;
        if (op === '-') return a - b;
        if (op === '*') return a * b;
        if (op === '/') return b === 0 ? 'Error' : a / b;
    }

    function calcular() {
        if (primerNum === null || operacion === '') return;
        const sym = { '/':'÷', '*':'×', '-':'−', '+':'+' };
        const second = parseFloat(displayVal);
        const res = calcOp(primerNum, second, operacion);
        expr.textContent = primerNum + ' ' + sym[operacion] + ' ' + second + ' =';
        displayVal = String(res);
        updateDisplay(res);
        primerNum = null; operacion = ''; esperandoSegundo = false;
    }

    function limpiar() {
        displayVal = '0'; operacion = ''; primerNum = null; esperandoSegundo = false;
        updateDisplay('0'); expr.textContent = '';
    }

    function borrar() {
        displayVal = displayVal.length > 1 ? displayVal.slice(0, -1) : '0';
        updateDisplay(displayVal);
    }

    function porcentaje() {
        displayVal = String(parseFloat(displayVal) / 100);
        updateDisplay(displayVal);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') numero(e.key);
        else if (e.key === '.') decimal();
        else if (e.key === '+') operador('+');
        else if (e.key === '-') operador('-');
        else if (e.key === '*') operador('*');
        else if (e.key === '/') { e.preventDefault(); operador('/'); }
        else if (e.key === 'Enter' || e.key === '=') calcular();
        else if (e.key === 'Backspace') borrar();
        else if (e.key === 'Escape') limpiar();
        else if (e.key === '%') porcentaje();
    });
