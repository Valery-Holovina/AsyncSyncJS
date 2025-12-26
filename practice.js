let users = document.querySelector("#users")

document.addEventListener("DOMContentLoaded", function(){
        let url = 'https://jsonplaceholder.typicode.com/users';
    // виконуємо запит за допомогою Fetch API
    fetch(url)
    .then(response => response.json())
    /**
     * .then(response => {
     * якщо від 200 - 299(успішно)
     * if(!response.ok){
     *  throw new Error("Error")
     * return response.json()
     * }
     * })
     */
    .then(data =>{
        console.log(data)

        data.forEach(user => {
            console.log(user)
            let div = document.createElement('div');
            div.textContent = user.name;
            div.className = 'user';
            div.addEventListener('click', function(){
                loadUserDetails(user.id)
            })


            users.appendChild(div)
        });
    })
    .catch(error => {
        console.log(error.message)
    })
})




function loadUserDetails(userId) {
    let url = 'https://jsonplaceholder.typicode.com/users/' + userId;

    fetch(url)
        .then(response => response.json())
        .then(user => {
            const details = document.getElementById("users-details");

            details.innerHTML = `
                <h2>${user.name}</h2>
                <p><b>Username:</b> ${user.username}</p>
                <p><b>Email:</b> ${user.email}</p>
                <p><b>Phone:</b> ${user.phone}</p>
                <p><b>City:</b> ${user.address.city}</p>
            `;
        })
        .catch(error => console.log(error.message));
}