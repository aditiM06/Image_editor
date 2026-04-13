let filterContainer = document.querySelector(".filter-container");
const filtersObj = {
    Brightness:{
        value :100,
        max:200,
        min:0,
        unit:"%"
    },
    contrast:{
        value :100,
        max:200,
        min:0,
        unit:"%"
    },
    exposure:{
        value :100,
        max:200,
        min:0,
        unit:"%"
    },
    saturation:{
        value :100,
        max:200,
        min:0,
        unit:"%"
    },
    hueRotation:{
        value:0,
        max:360,
        min:0,
        unit:"deg"
    },
    blur:{
        value :0,
        max:20,
        min:0,
        unit:"px"
    },
    graysacle:{
        value :0,
        max:100,
        min:0,
        unit:"%"
    },
    sepia:{
        value :0,
        max:100,
        min:0,
        unit:"%"
    },
    opacity:{
        value :100,
        max:100,
        min:0,
        unit:"%"
    },
    invert:{
        value :100,
        max:200,
        min:0
    }
}

function filterUI(name, value, max, min){
    
    let div = document.createElement("div");
    div.classList.add("filter");

    let p = document.createElement("p");
    p.textContent = name;
    
    let input = document.createElement("input");
    input.type = "range";
    input.max = max;
    input.min = min;
    input.value = value; 

    div.appendChild(p);
    div.appendChild(input);
    
    return div;
        
}

// let result = filterUI.bind(filtersObj);
// result();

Object.keys(filtersObj).forEach((el)=>{
 let createEl = filterUI(el, filtersObj[el].value, filtersObj[el].max, filtersObj[el].min );
filterContainer.appendChild(createEl);

});