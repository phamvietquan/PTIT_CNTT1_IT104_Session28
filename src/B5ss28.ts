type Callback05 = (result: boolean) => void;
function checkCondition(boolean: boolean, callback: Callback05): void {
  setTimeout(() => {
    callback(boolean);
  }, 1000);
}
checkCondition(false, (result: boolean) => {
  console.log(`Điều kiện trả về: ${result}`);
});
