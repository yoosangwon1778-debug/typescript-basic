// 1. 타입[] 문법으로 숫자 배열 scores 만들기 (90, 85, 88)
// 2. Array<타입> 문법으로 문자열 배열 fruits 만들기 ("apple", "banana", "cherry")
// 3. scores의 첫 번째 값, fruits의 길이 출력하기
// 출력: 90
// 출력: 3

let scores:number[]=[90,85,88]
let fruits:Array<string>=["apple", "banana", "cherry"]

console.log(scores[1])
console.log(fruits.length)
console.log(fruits[0].length)

// 1. 숫자 배열을 받아 평균(number)을 돌려주는 함수 calculateAverage 만들기
// 2. reduce로 합계 구하기
// 3. 합계 ÷ 배열 길이로 평균 구하기
// 4. 소수 둘째 자리까지 맞춰서 return (힌트: toFixed()는 문자열을 돌려줘요)
// 5. 숫자 배열 marks 만들기 (75, 90, 80) → 평균 출력하기
// 출력: Average Score:81.67

function calculateAverage(scores:number[]):number{
    let total = scores.reduce((sum,scores)=>sum+scores,0)
    const result = total / scores.length
    return Number(result.toFixed(2))
}

let marks:number[]=[75,90,80]
// let marks:Array<number>=[75,90,80]

console.log(`평균 : ${calculateAverage(marks)}`)