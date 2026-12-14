function Calculator() {
    let a = 0;
    let operand = null;

    function factorial(n) {
        let result = 1;
        for (let i = 1; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    this.clear = function() {
        a = 0;
        operand = null;
        return '';
    };

    function calculateBinary(b) {
        switch (operand) {
            case 'add': return a + b;
            case 'sub': return a - b;
            case 'mult': return a * b;
            case 'div': return a / b;
            case 'degree': return Math.pow(a, b);
            default: return b;
        }
    }

    this.selectOperand = function(operation, value) {
        // Сначала посчитать предыдущую операцию, если уже введено второе число
        if (value !== '') {
            a = calculateBinary(Number(value));
        }
        operand = operation;
    };

    this.calculateResult = function(value) {
        if (value !== '') {
            a = calculateBinary(Number(value));
        }
        operand = null;
        return a;
    };

    this.calculateUnary = function(operation, value) {
        const d = Number(value);

        switch (operation) {
            case 'sqrt': return Math.sqrt(d);
            case 'square': return d ** 2;
            case 'percent': return d / 100;
            case 'factorial': return factorial(d);
            case 'cos': return Math.cos(d);
            case 'sin': return Math.sin(d);
            case 'module': return Math.abs(d);
            case 'switch': return -d;
            default: return d;
        }
    };
}
