//console.log("js file linked succ")

//select html elements 

var counter = document.getElementById("counter")
var plus = document.getElementById("plus")
var minus = document.getElementById("minus")
var reset = document.getElementById("reset")

// counter init
var count = 0 ;

// add eventlistener to plus

plus.addEventListener("click", function() {
    if (count < 5) {
        count += 1;
        counter.innerHTML = count;

    }else{
        alert("max counter set at 5")
    }
})

// add eventlistener to minus

minus.addEventListener("click", function() {
    if (count > 0) {
        count -= 1;
        counter.innerHTML = count;
    } else {
        alert("min counter set at 0");
    }
})


// add eventlistener to reset

reset.addEventListener("click", function() {
    count = 0
    counter.innerHTML = count;

})