let genderType = "Female";

function checkGenderType(){
    var color = "Brown";
    if(genderType === "Female"){
        var age = 25;
        let color = "Pink";
        console.log("color inside if block:", color);
    }
    console.log("color outside if block:", age);

}

checkGenderType();
console.log("genderType outside function:", genderType);
