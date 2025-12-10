var cat = document.querySelector("#category");
var btn  = document.querySelector(".btn");
var card = document.querySelector(".card");



function displayData(data){
    var item = document.createElement('div');
    item.className = 'news-item';

   
    var imgEl = null;
    if (data && data.image) {
        imgEl = document.createElement('img');
        imgEl.className = 'news-img';
        imgEl.setAttribute('src', data.image);
        imgEl.alt = data.title ;
    }


    var text = document.createElement('div');
    text.className = 'news-text';

    var p1 = document.createElement('p');
    p1.textContent  = data.title ;

    var p2 = document.createElement('p');
    p2.textContent  = data.description;

    var p3 = document.createElement('p');
    p3.textContent  = data.content ;

    var p4 = document.createElement('a');
    p4.setAttribute('href', data.url);
console.log(p4)
    text.appendChild(p1);
    text.appendChild(p2);
    text.appendChild(p3);
text.appendChild(p4);
 
     item.appendChild(imgEl);
    item.appendChild(text);

  card.appendChild(item);
    console.log(item);

}


function loadApi(){
    var letter =cat.value ;
 card.innerHTML = '';

   
    var url = `https://gnews.io/api/v4/top-headlines?category=${letter}&lang=en&country=india&max=25&apikey=bdbd5cdc066c141f68cd4337619f3470`;

    fetch(url)
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
        for(let i = 0 ; i<data.articles.length ; i++){
            displayData(data.articles[i]);
        }
    })
}


    btn.addEventListener("click" , loadApi);
