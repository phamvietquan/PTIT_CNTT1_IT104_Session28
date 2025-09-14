type Callback04 = (value: number) => void;
function displayNumbers(callback: Callback04, delay: number) {
  let count: number = 1;
  setInterval(() => {
    callback(count);
    count++;
  }, delay);
}
displayNumbers((value: number) => {
  console.log(`Số thứ tự ${value}`);
}, 1000);
