function sendMessage(){

    let input = document.getElementById("userInput");
    let message = input.value.toLowerCase();

    let chatbox = document.getElementById("chatbox");

    chatbox.innerHTML += "<p class='user'><b>You:</b> " + message + "</p>";

    let reply = "";

    if(message === "hi" || message === "hello"){
        reply = "Hello! How can I help you?";
    }

    else if(message.includes("ai")){
        reply = "AI stands for Artificial Intelligence.";
    }

    else if(message.includes("python")){
        reply = "Python is a popular programming language.";
    }

    else if(message.includes("how are you")){
        reply = "I am fine. Thank you!";
    }
    else if (message.includes("2+2")){
        reply = "2+2 is 4 ";
    }
    else if (message.includes("hiring")){
        reply = "hurry up!!! Decode Labs are hiring employees";
    }
    else if (message.includes("prime numbers")){
        reply = "2,3,5,7,11,13,17,19,23.....";
    }

    else if(message === "bye"){
        reply = "Goodbye! Have a nice day.";
    }

    else{
        reply = "Sorry, I don't understand that.";
    }

    chatbox.innerHTML += "<p class='bot'><b>Bot:</b> " + reply + "</p>";

    input.value = "";
}