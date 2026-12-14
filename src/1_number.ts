let age: number = 25
let pi: number = 3.14
let hex: number = 0xff
console.log(age, pi, hex)
// 1. 반지름(number)을 받아 원의 넓이(number)를 돌려주는 함수 calculate 만들기
// 2. 넓이 공식: Math.PI × 반지름 × 반지름
// 3. number 타입 변수 radius 만들기 (값 5)
// 4. 템플릿 문자열로 결과 출력하기
// 출력: Area: 78.53981633974483

function calculate(radius: number): number {
    return Math.PI * radius * radius
}

let radius: number = 5

console.log(`Area:${calculate(radius)}`)

function circleArea(radius: number): number {
    if (radius < 0) {
        throw new Error("반지름은 0보다 커야 한다")
    }
    return Math.PI * radius * radius
}
let radius2: number = 2

console.log(`Area:${circleArea(radius2)}`)