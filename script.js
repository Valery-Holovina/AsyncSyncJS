let btnText = document.querySelector("#btnText")
let output = document.querySelector("#output")
let btnJSON = document.querySelector("#btnJSON")
/**
 * Sync AJAX - запит отримання тексту 
 * XMLHttpRequest
 */
btnText.addEventListener('click', function(){
    /**
     * 1. Створити об'єкт як запит
     */
    const request = new XMLHttpRequest()
    /** 2. Налаштування(відкрити запит) 
     * метод GET (url), POST
     * файл .txt, .json, .xml
     * вид запиту (false- sync; true-async)
     * 
    */
   request.open('GET','data.txt',false)
   /** Опрацювати відправку данних */
   try {
    //відправити запит
    request.send();
    //Перевіряємо Статус відповіді
    if(request.status === 200){
        //Обробка отриманих данних
         output.textContent = `Answer: ${request.responseText}`
    }
    else{
         output.textContent = `Error (Server) ${request.status}`
    }
   } catch (error) {
    output.textContent = `Error`
   }
})


/**
 * Async AJAX - запит отримання тексту 
 * 
 */
// btnJSON.addEventListener('click', function(){
//     const request = new XMLHttpRequest();
//     request.open("GET", "user.json",true);
//     //Підключити обробку події зміни статусу запиту
//     request.onreadystatechange = function(){
//         if(request.readyState === 4) // запит завершений
//         {
//             if(request.status === 200){
//                 //Обробка JSON
//                 try {
//                     //parse
//                     const data = JSON.parse(request.responseText);
//                      output.textContent = `Name: ${data.name}, age: ${data.age}, city: ${data.city}`
//                 } catch (error) {
//                 output.textContent = `Error file`

//                 } 

//             }else{
//              output.textContent = `Error (Server) ${request.status}`

//             }
//         }
//     }
//     //відправити запит
//     // try {
//     //       request.send();
//     // } catch (error) {
//     //      output.textContent = `Error`
//     // }
//          request.send();
  
// })

function sendAjax(method,url,callback){
    //callback - функція яка опрацьовує результати запиту

    const request = new XMLHttpRequest();
    request.open(method, url,true);
    request.onreadystatechange = function(){
        if(request.readyState === 4 && request.status === 200){
            try {
                const data = JSON.parse(request.responseText)
                callback(data)
            } catch (error) {
                 console.log("Error")
            }
        }
    }
    request.send();
}


btnJSON.addEventListener('click', function(){
    sendAjax("GET", "user.json", function(user){
        output.textContent = `Name: ${user.name}, age: ${user.age}, city: ${user.city}`
    })
})