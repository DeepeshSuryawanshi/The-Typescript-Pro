/* 
Linear Search is a simple searching algorithm used to find an element in an array.
It checks each element one by one, starting from the first element until the required element 
is found or the array ends. If the element matches the target value, it returns its index. 
Otherwise, it returns -1, meaning the element does not exist. Linear Search works on both sorted and unsorted arrays. 
It is easy to understand and implement but can be slow for large arrays 
because it may need to check every element.
*/
const array: number[] = [2, 5, 4, 6, 5, 6, 67, 6, 0];
function linerSearch(arr: number[], target: number): number | string {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return `value: ${arr[i]} on: ${i}`;
  }
  return -1;
}
console.log(linerSearch(array, 6));
