const about=document.getElementById("about");
if(about){
about.addEventListener("click", () => {
  alert("Search singer name and click on image to listen related song");
});
}

const searchBox = document.getElementById("searchBox");
if(searchBox){
searchBox.addEventListener("input", () => {
  const query = searchBox.value.toLowerCase();
  document.querySelectorAll(".song").forEach(song => {
    if (song.textContent.toLowerCase().includes(query)) {
      song.classList.remove("hidden");
    } else {
      song.classList.add("hidden");   
    }
  });
});
}

const searchSinger=document.getElementById("searchSinger");
if(searchSinger){
searchSinger.addEventListener("input", ()=>{
const query = searchSinger.value.toLowerCase();
document.querySelectorAll(".singerName").forEach(singerName =>{
  const name=singerName.querySelector("span").textContent.toLowerCase();

  if(name.includes(query)){
    singerName.classList.remove("hidden");
  }
  else{
    singerName.classList.add("hidden");
  }
});
});
}

