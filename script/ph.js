function removeActiveClass (){
    const activeButtons= document.getElementsByClassName("active");
    for (let btn of activeButtons){
        btn.classList.remove("active");
    }

}



function loadCategories(){
    //fetch data

    fetch ("https://openapi.programming-hero.com/api/phero-tube/categories")

    //convert promise to json
    .then((res)=>res.json())
    //sent data to display categories
    .then((data)=> displayCategories(data.categories));

}

function loadVideos(){
    fetch("https://openapi.programming-hero.com/api/phero-tube/videos")

    .then(response=>response.json()
  ).then((data)=> {
    document.getElementById("btn-all").classList.add("active");
    ;
    displayVideos(data.videos)
  });
}

const loadCategoryVideos = (id) => {
const url=`https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
fetch(url)
.then((res)=> res.json())
.then((data) => {
    removeActiveClass();
    const clickedButton= document.getElementById(`btn-${id}`);
    clickedButton.classList.add("active")
    displayVideos(data.category)
}); 
};

const loadVideoDetails=(videoID)=>{
const url =`https://openapi.programming-hero.com/api/phero-tube/video/${videoID}`;
fetch(url)
.then(res=>res.json())
.then(data=>displayVideoDetails(data));

};

//having problem to show title on video details
const displayVideoDetails=(videos)=>{

document.getElementById("video_details").showModal();
const detailsContainer = document.getElementById("details-container");

detailsContainer.innerHTML=`
<h2>${video.title}</h2>

`;

};

function displayCategories(categories) {
    //get the container
    const categoryContainer = document.getElementById
    ("category-container");
    //Loop operation on array of obj
    for(let cat of categories){
        // console.log(cat);
        //create element
        const categoryDiv = document.createElement("div");
        categoryDiv.innerHTML = `
        <button id="btn-${cat.category_id}" onclick="loadCategoryVideos(${cat.category_id})" class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white">${cat.category}</button>
        `;
        //Append the element
        categoryContainer.append(categoryDiv);
    }
}




// const loadCategoryVideos=(id)=>

const displayVideos = (videos)=>{
    const videoContainer = document.getElementById("video-container");
    
    videoContainer.innerHTML = "";
   //to show there is no video
   if(videos.length==0){
    videoContainer.innerHTML = `<div class="py-20 col-span-full flex text-center flex-col justify-center items-center ">

 <img class="w-[120px]" src="./assets/Icon.png" alt="">
 <h2 class="text-2xl font-bold">Oops!! Sorry, there is no content here.</h2>

  </div>`;
   

    return;

   }
   

    
    videos.forEach((video)=>{

        const videoCard = document.createElement("div")
        videoCard.innerHTML=`
       <div class="card bg-base-100 ">
    <figure class="relative">
    <img class="w-full h-[150px] object-cover"
        src="${video.thumbnail}"
        alt="Shoes" />
<span class="absolute bottom-2 right-2 text-white bg-black px-2 text-sm rounded">3 hrs 56 min ago</span>

    </figure>

 
    <div class="flex gap-3 px-0 py-5">
      
        <div class="profile">

            <div class="avatar">
                <div class="ring-primary ring-offset-base-100 w-6 rounded-full ring ring-offset-2">
                  <img src="${video.authors[0].profile_picture}" />
                </div>
              </div>

        </div>
        <div class="intro">
            <h2 class="text-sm font-semibold">Midnight Serenade</h2>
            <p class="text-sm text-gray-400 flex gap-1">${video.authors[0].profile_name}
            <img class="w-5 h-5" src="https://img.icons8.com/?size=96&id=98A4yZTt9abw&format=png">
            </p>
            <p class="text-sm text-gray-400">${video.others.views}views</p>
        </div>

    </div>

   <button onclick= loadVideoDetails('${video.video_id}')   class="btn btn-block">Show details</button>

  </div>

        `;

        videoContainer.append(videoCard);

    });


};

loadCategories();
