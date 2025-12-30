const btns = document.querySelectorAll(".nav-link");
const gameGategoryRow = document.getElementById("gameGategoryRow");
const cardDetails = document.getElementById("cardDetails");
const gameCards=document.querySelector('#gameCards')
  let  detailsRow = document.querySelector('#detailsRow');
const closeBtn=document.querySelector('.btn-close')
let detailsContent = document.querySelector('.details-content');
// Start of Game Category
async function getCategory(query) {
    const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${query?query:"shooter"}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '5f20e75599msh5ebc755b46f8095p157c4ajsn344edc970973',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();
        console.log(result);
        display(result);
    } catch (error) {
        console.error(error);
    }
    
    
}


function display(arr){
    let box = "";
    for(let i = 0; i<arr.length; i++){
        box += `<div class="col-md-3">
                        <div class="card" data-id = "${arr[i].id}">
                            
                            <img src="${arr[i].thumbnail}" class="card-img-top ms-auto" alt="..." onclick="getDetails(${arr[i].id})">
                            
                           
                            <div class="card-body">
                                
                                <h5 class="card-title">${arr[i].title}</h5>
                                <span><a href="#">Free</a></span>
                                  
                                <p class="card-text mt-3">${arr[i].short_description}</p>
                            </div>
                            <div class="card-footer">
                            
                                <li class="gen">${arr[i].genre}</li>
                                <li class="plat">${arr[i].platform}</li>
                                
                            </div>

                        </div>
                    </div>`
    }
    gameGategoryRow.innerHTML = box;
}
btns.forEach(element =>  {
    element.addEventListener("click" , e => {
       let gameName = e.target.innerHTML;
       getCategory(gameName);
    })
});
getCategory();

// End of Game Category

// Start of Game Details
async function getDetails(id){
    const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id?id:"452"}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '5f20e75599msh5ebc755b46f8095p157c4ajsn344edc970973',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();
        console.log(result);
        displayDetails(result);
    } catch (error) {
        console.error(error);
    }
};

function displayDetails(res){
    let box = "";
    const closeBtn=document.querySelector('.btn-close');
    box = `<div class="col-md-4">
                        
                        <img src="${res.thumbnail}" alt="">
                    </div>
                    <div class="col-md-8">
                        <h2 class="text-white">Title: ${res.title}</h2>
                        <h3 class="text-white">Category: ${res.genre}</h3>
                        <h3 class="text-white">Platform: ${res.platform}</h3>
                        <h3 class="text-white">Status: ${res.status}</h3>
                        <p class="text-white">${res.short_description}</p>
                        <button type="button" class="btn btn-warning"><a href="${res.freetogame_profile_url}">Show More</button>
                    </div>`
detailsContent.innerHTML = box;
cardDetails.classList.remove("d-none");
  gameCards.classList.add("d-none");
}

/* ================= Close Button ================= */

closeBtn.addEventListener("click", () => {
  cardDetails.classList.add("d-none");
  gameCards.classList.remove("d-none");
  detailsRow.innerHTML = "";
});


// End of Game Details