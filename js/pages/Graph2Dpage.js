function Graph2DPage() {

    const WIN = {
        LEFT: -5,
        BOTTOM: -5,
        WIDTH: 10,
        HEIGHT: 10
    }
    
    const canvas = new Canvas({
        id: 'canvas2D',
        WIN
    });

    // функции для построения графика
    functions = {
        sin: { evaluate: Math.sin },
        cos: { evaluate: Math.cos },
        tg: { evaluate: Math.tan, firstAsymptote: Math.PI / 2 },
        cotg: { evaluate: x => 1 / Math.tan(x), firstAsymptote: 0 }
    };
    const buttons = document.querySelectorAll('.graph-function');

    function printFunction({ evaluate, firstAsymptote }) {
        const { LEFT, WIDTH } = WIN;
        const steps = 700;
        for (let i = 0; i < steps; i++) {
            const x1 = LEFT + i * WIDTH / steps;
            const x2 = LEFT + (i + 1) * WIDTH / steps;
            // Не соединять ветви tg и cotg через асимптоту
            if (firstAsymptote !== undefined) {
                const branch1 = Math.floor((x1 - firstAsymptote) / Math.PI);
                const branch2 = Math.floor((x2 - firstAsymptote) / Math.PI);
                if (branch1 !== branch2) {
                    continue;
                }
            }

            const y1 = evaluate(x1);
            const y2 = evaluate(x2);
            if (Number.isFinite(y1) && Number.isFinite(y2)) {
                canvas.line(x1, y1, x2, y2, 'red', 1);
            }
        }
    }

    function printOXY() {
        const { LEFT, WIDTH, BOTTOM, HEIGHT } = WIN;
        const RIGHT = WIDTH + LEFT;
        const TOP = HEIGHT + BOTTOM;

        // сетка
        let xed = LEFT;
        while (xed <= RIGHT) {
            canvas.line(xed, BOTTOM, xed, TOP, 'grey', 1);
            xed++
        }

        let yed = BOTTOM;
        while (yed <= TOP) {
            canvas.line(LEFT, yed, RIGHT, yed, 'grey', 1);
            yed++
        }

        // Оси
        canvas.line(LEFT, 0, RIGHT, 0);
        canvas.line(0, BOTTOM, 0, TOP);

        // Стрелка Ox
        canvas.line(RIGHT, 0, RIGHT - WIDTH / 40,  WIDTH / 40);
        canvas.line(RIGHT, 0, RIGHT - WIDTH / 40, -WIDTH / 40);

        // Стрелка Oy
        canvas.line(0, TOP, - WIDTH / 40, TOP - WIDTH / 40);
        canvas.line(0, TOP,  WIDTH / 40, TOP - WIDTH / 40);

        const h = 0.1;

        // Еденичные отрезки на OX
        xed = LEFT;
        while (xed <= RIGHT){
            if (xed !== 0) {
                canvas.line(xed, -h, xed, h);
            }
            xed++
        }

        // Единичные отрезки на OY
        yed = BOTTOM;
        while (yed <= TOP){
            if (yed !== 0) {
                canvas.line(-h, yed, h, yed);
            }
            yed++
        }    
    }

    function render(name) {
        canvas.clear();
        printOXY();
        printFunction(functions[name]);
    }

    function selectFunction(event) {     // Переключить функцию и перерисовать график
        const selected = event.currentTarget;
        for (const button of buttons) {
            const active = button === selected;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        }
        render(selected.dataset.function);
    }

    this.init = function() {
        for (const button of buttons) {
            button.addEventListener('click', selectFunction);
        }
        render('sin');
    };
}


