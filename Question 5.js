let trafficLight = "Red";

if(trafficLight === "Red"){
    console.log("STOP");
}
else if(trafficLight === "Yellow"){
    console.log("GET READY");
}
else if(trafficLight === "Green"){
    console.log("GO");
    
}
else {
    console.log("NO SIGNAL");
}

switch (trafficLight){
    case "Red":
        console.log("STOP");
        break;
    case "Yellow":
            console.log("GET READY");
        break;
    case "Green":
        console.log("GO");
        break;
    default:
        console.log("NO SIGNAL");
}