// 1. boolean 타입 변수 isCompleted 만들기 (false)
// 2. boolean 타입 변수 hasPermission 만들기 (true)
// 3. 두 값을 템플릿 문자열로 출력하기
// 출력: 완료 여부: false
// 출력: 권한 있음: true

let isCompleted:boolean=false
let hasPermission:boolean=true

console.log(`완료 여부 ${isCompleted}`)
console.log(`권한 있음 ${true}`)

// 1. 역할(string)을 받아 "admin"인지 boolean으로 돌려주는 함수 checkAccess 만들기
// 2. string 타입 변수 role 만들기 ("admin")
// 3. checkAccess(role) 결과 출력하기
// 출력: Access granted: true

function checkAccess(userRole:string):boolean{
    return userRole==='admin'
}
let role:string="admin"
console.log(`승인 여부 ${checkAccess(role)}`)


// 1. 숫자(number)를 받아 0보다 큰지 boolean으로 돌려주는 함수 isPositive 만들기
// 2. 변수 value 만들기 (-3)
// 3. isPositive(value) 결과 출력하기
// 출력: 양수인가요? false

function isPositive(num:number):boolean{
    return num > 0
}
let value:number=5
console.log(`양수인가요? ${isPositive(value)}`)