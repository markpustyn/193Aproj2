alert("Hello, world!");

function makeBigger() {
    alert("Hello, world!");

    document.getElementById("textBox").style.fontSize = "24px";
}
function fancifyText() {
    var textBox = document.getElementById("textBox");

    if(document.getElementById("fancy").checked) {
        alert("FancyShmancy selected!");
        textBox.style.fontWeight = "bold";
        textBox.style.color = "blue";
        textBox.style.textDecoration = "underline";
    } else if (document.getElementById("boring").checked) {
        alert("BoringBetty selected!");

        textBox.style.fontWeight = "normal";
        textBox.style.color = "black";
        textBox.style.textDecoration = "none";
    }
}

function mooText() {
    var textBox = document.getElementById("textBox");

    var text = textBox.value;

    text = text.toUpperCase();

    var senteces = text.split(".");
    
    for(var i = 0; i < senteces.length; i++) {
        senteces[i] = senteces[i].trim() + "-Moo.";
    }
    textBox.value = senteces.join(".");
    
}