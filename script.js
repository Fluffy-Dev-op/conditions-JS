const number = 0

if (number > 0) {
    console.log('Число положительное')
} else if (number < 0) {
    console.log('Число отрицательное')
} else if (number === 0) {
    console.log('Число равно 0')
} else {
    console.log('Значения нет')
}


const height = prompt('Введите свой рост')
const weight = prompt('Введите свой вес')

const result = weight / ( ( height / 100 ) ** 2)

switch (true) {
    case result < 16:
        console.log(`Ваш результат: ${result}`);
        console.log('выраженный дефицит массы тела');
        break;
    case ( (result >= 16 ) && ( result <= 17.9 ) ):
        console.log(`Ваш результат: ${result}`);
        console.log('недостаточная масса тела');
        break;
    case ( ( result >= 18 ) && ( result <= 24.9 ) ):
        console.log(`Ваш результат: ${result}`);
        console.log('нормальный вес');
        break;
    case ( ( result >= 25 ) && ( result <= 29.9 ) ):
        console.log(`Ваш результат: ${result}`);
        console.log('избыточная масса тела (предожирение)');
        break;
    case ( ( result >= 30 ) && ( result <= 34.9 ) ):
        console.log(`Ваш результат: ${result}`);
        console.log('ожирение I степени');
        break;
    case ( ( result >= 35 ) && ( result <= 39.9 ) ):
        console.log(`Ваш результат: ${result}`);
        console.log('ожирение II степени');
        break;
    case result >= 40:
        console.log(`Ваш результат: ${result}`);
        console.log('ожирение III степени');
        break;
    default:
        console.log('Произошла ошибка');
}



const month = prompt('Введите число')

switch (Number(month)) {
    case 1:
        console.log('Январь');
        break;
    case 2:
        console.log('Февраль');
        break;
    case 3:
        console.log('Март');
        break;
    case 4:
        console.log('Апрель');
        break;
    case 5:
        console.log('Май');
        break;
    case 6:
        console.log('Июнь');
        break;
    case 7:
        console.log('Июль');
        break;
    case 8:
        console.log('Август');
        break;
    case 9:
        console.log('Сентябрь');
        break;
    case 10:
        console.log('Октябрь');
        break;
    case 11:
        console.log('Ноябрь');
        break;
    case 12:
        console.log('Декбарь');
        break;
    default:
        console.log('Произошла ошибка')
}