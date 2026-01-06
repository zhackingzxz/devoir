const btn = document.querySelector('form');
const container = document.querySelector('.section1');
let new_input = document.querySelector('.new_input');
const tab =[];
let i ;
let croix ;
let new_div;
let new_container;

const btn_input = document.querySelector('.croix');

btn_input.addEventListener('click',(e)=>{
    e.preventDefault();
    new_input.value = "";
});

btn.addEventListener('submit',(e)=>{
   
    e.preventDefault(); 
    croix = document.createElement('button');
    croix.classList.add('croix1');
    croix.textContent= '\u00D7';
    new_div = document.createElement('div');
    new_div.classList.add('old_input');
    new_div.textContent = new_input.value;
    new_container = document.createElement('div')
    new_container.classList.add('container');
    new_container.appendChild(new_div);
    new_container.appendChild(croix);
    container.appendChild(new_container);
    const tab = Array.from(container.children);
    tab.push(new_container);

    tab.sort((a,b)=>{
        const atext = a.querySelector('div').textContent;
        const btext = b.querySelector('div').textContent;
        return atext.localeCompare(btext);
    });
    tab.forEach((new_container)=>{
          container.appendChild(new_container);
    });

    new_input.value ="";

      

    console.log(tab)
    setTimeout(()=>{
        new_div.classList.add('animate')
        croix.classList.add('animate')
    },100);

    document.addEventListener('click',function(event){
        if(event.target.classList.contains('croix1')){
            event.target.parentNode.remove();
        };
    });

});



// function ajout_element(content){
//     new_div.textContent = text
//     const tab = Array.from(container.children);
//     tab.push(new_input);
//     tab.sort((a,b)=> a.content.localCompare(b.textContent));
//     container.innerHTML ='';
//     tab.forEach((new_div)=> container.appendChild(new_div));
// }