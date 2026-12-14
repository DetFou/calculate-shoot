window.onload = function() {
    initTabs();
    console.log("window.onload");
    shotPage = new ShotPage();
    matrixPage = new MatrixPage();
    calculatorPage = new CalculatorPage();
    graph2DPage = new Graph2DPage();

    shotPage.init();
    matrixPage.init();
    calculatorPage.init();
    graph2DPage.init();
    new LighthousePage().init();
}
