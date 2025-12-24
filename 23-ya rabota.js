function getLengths(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i].length);
    }
    return result;
}

// Пример
console.log(getLengths(["apple", "cat", "hello"])); // [5, 3, 5]