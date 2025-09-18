const quotes= document.getElementById("quote");
const author = document.getElementById("author");

const api_url="https://dummyjson.com/quotes/random";

    


async function getquotes(url){
    let response= await fetch(url);
    let data= await response.json();
        console.log(data);

    quotes.innerHTML=data.quote;
    author.innerHTML=`-${data.author}`;
}



function postInsta (){
    let link= "https://www.instagram.com/stories/share?";
window.open(link,"_blank");
}

function postX(){
    let linkX= "https://twitter.com/intent/tweet";
window.open(linkX,"_blank")}

getquotes(api_url);
