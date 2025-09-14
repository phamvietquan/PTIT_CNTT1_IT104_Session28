type Callback03 = (value: number) => void;
function processArray(arr: number[], callback: Callback03): void {
  arr.forEach((value, index) => {
    setTimeout(() => {
      callback(value);
    }, index * 1000);
  });
}
processArray([1, 2, 3, 4, 5], (value: number) => {
  console.log(`Phẩn tử thứ ${value}`);
});
