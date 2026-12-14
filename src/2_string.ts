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
