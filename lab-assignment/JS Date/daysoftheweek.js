const date = new Date();
let day = date.getDay();
switch(day){
    case 0 :
        console.log("sundany");
        break;
    case 1 :
        console.log("Monday");
        break;
    case 2 :
        console.log("Tuesday");
        break;
    case 3 :
        console.log("Wednesday");
        break;
    case 4 :
        console.log("Thursday");
        break;
    case 5 :
    
        console.log("Friday");
        break;
    case 6 :
        console.log("saturday");
        break;
    default:
        console.log("This is not a valid day");
}