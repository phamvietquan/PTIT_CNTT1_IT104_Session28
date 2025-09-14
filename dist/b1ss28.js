"use strict";
function calculate(a, b, callback) {
    const sum = a + b;
    callback(sum);
}
function printfResult(result) {
    console.log("Tổng là:", result);
}
calculate(5, 7, printfResult);
