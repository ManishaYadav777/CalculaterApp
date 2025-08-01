let display = document.getElementById('InputBox');
let buttons = document.querySelectorAll('button');

// convert all the buttomns into arrays
let buttonsArray = Array.from(buttons);
let string = '';


// console.log(buttonsArray);
// typeof basically check the value type
//console.log(typeof [buttonsArray]);

// now we want to change all the buttons into variable
//so we use forEach function

// buttonsArray.forEach(function(btn) {
//     console.log(btn);

// })

//Arrow function 
buttonsArray.forEach(btn => {
    //console.log(btn);

    //Now we add events on all the buttons
    btn.addEventListener('click', (e) => {

        if (e.target.innerHTML == 'DEL') {
            string = string.substring(0, string.length - 1);
            display.value = string;
        } else if (e.target.innerHTML == 'AC') {
            string = '';
            display.value = string;
        } else if (e.target.innerHTML == '=') {
            string = eval(string);
            display.value = string;

        } else {

            string += e.target.innerHTML;
            //console.log(typeof [string]);

            display.value = string;

            //console.log(e.target.innerHTML);
        }

    });

});