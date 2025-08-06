let language = "Chichewa";

if(language === "Chichewa"){
    console.log("Muli Bwanji?");
}
else if(language === "Yao"){
    console.log("Muli uli?");
}
else if(language === "Tumbuka"){
    console.log("Muli wuli?");
    
}
else {
    console.log("Invalid Language Selection");
}

switch (language){
    case "Chichewa":
        console.log("Muli Bwanji?");
        break;
    case "Yao":
            console.log("Muli uli?");
        break;
    case "Tumbuka":
        console.log("Muli wuli?");
        break;
    default:
        console.log("Invalid Language Selection")
}