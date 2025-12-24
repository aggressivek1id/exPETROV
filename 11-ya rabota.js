//11. Реализуйте сортировку массива чисел с использованием алгоритма пузырька при помощи JavaScript.
function bubbleSort(arr) {
    let n = arr.length;
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Меняем местами
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    
    return arr;
}

// Пример
console.log(bubbleSort([5, 3, 8, 1, 2])); // [1, 2, 3, 5, 8]