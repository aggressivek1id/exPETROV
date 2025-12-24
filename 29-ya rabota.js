function isPalindrome(str) {
    // Убираем пробелы, приводим к нижнему регистру
    const clean = str.toLowerCase().replace(/\s/g, '');
    // Сравниваем с перевернутой строкой
    return clean === clean.split('').reverse().join('');
}

// Примеры
console.log(isPalindrome("шалаш")); // true
console.log(isPalindrome("дом")); // false