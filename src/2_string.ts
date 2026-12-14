// 1. string 타입 변수 firstName, lastName 만들기 ("John", "Doe")
// 2. 템플릿 리터럴(백틱)로 두 이름을 합쳐 fullName 만들기
// 3. fullName 출력하기
// 출력: John Doe

let firstName:string="john"
let lastName:string="Doe"

let fullname:string=`${firstName} ${lastName}`

console.log(fullname)


// 1. 이름(string)을 받아 인사 문장(string)을 돌려주는 함수 greet 만들기
// 2. string 타입 변수 userName 만들기 ("Alice")
// 3. greet(userName) 결과 출력하기
// 출력: Hello, Alice!

function greet(name:string):string{
    return `Hello, ${name}`
}

let userName:string="Alice"
console.log(greet(userName))

// 1. string 타입 변수 message 만들기 ("TypeScript is fun!")
// 2. 문자열 길이(length) 출력하기
// 3. 대문자로 바꾼 결과 출력하기 (toUpperCase)
// 출력: 메시지 길이: 18
// 출력: 대문자 변환: TYPESCRIPT IS FUN!

let message:string="TypeScript is fun!"
console.log(`메시지 길이: ${message.length}`)
console.log(`대문자로 바꾸기: ${message.toUpperCase()}`)
