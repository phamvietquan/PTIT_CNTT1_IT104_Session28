type callback = (relust: number) => void;
function calculate(a: number, b: number, callback: callback): void {
  const sum = a + b;
  callback(sum);
}
function printfResult(result: number): void {
  console.log("Tổng là:", result);
}
calculate(5, 7, printfResult);
