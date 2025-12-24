// 3. Напишите функцию, которая находит наибольший общий делитель (НОД) двух чисел используя JavaScript
function gcd(a, b) {
    if (b === 0) {
        return Math.abs(a);
    }
    return gcd(b, a % b);
}

console.log(gcd(48, 18)); 
