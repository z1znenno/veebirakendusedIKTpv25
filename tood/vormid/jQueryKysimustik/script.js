//Milliseid programmeerimiskeeli sa tead?

function checkboxValik(){
    let vastus1 = document.getElementById("vastus1");
    let js = document.getElementById("javaScript")
    let cs = document.getElementById("CSharp");
    let java = document.getElementById("java");
    let cpp = document.getElementById("cpp");
    let php = document.getElementById("php");

    let valik = "Sinu valitud programmeerimiskeeled: ";

    if(js.checked){
        valik += js.value + " ";
    }
    if (cs.checked){
        valik += cs.value + " ";
    }
    if (java.checked){
        valik += java.value + " ";
    }
    if (cpp.checked){
        valik += cpp.value + " ";
    }
    if (php.checked){
        valik += php.value;
    }

    // kui midagi pole valitud, siis viga näitab jQuery
    if (!js.checked && !cs.checked && !java.checked && !cpp.checked && !php.checked){
        valik = "";
    }

    vastus1.innerHTML = valik;

    return valik;
}

//Mida arvad programmeerimise õppimisest?

function ArvamuseLugemineKastist() {
    let vastus2 = document.getElementById("vastus2");
    let arvamus = document.getElementById("arvamus");

    if (arvamus.value.trim() !== "") {
        vastus2.innerHTML = "Sinu arvamus: " + arvamus.value;
    }
    else{
        vastus2.innerHTML = "";
    }

    return arvamus.value;
}

//Mitu tundi nädalas tegeled programmeerimisega?

function rangeValik() {
    let vastus3 = document.getElementById("vastus3");
    let tund = document.getElementById("tund");

    vastus3.innerHTML = "Tegeled programmeerimisega " + tund.value + " tundi nädalas.";

    return tund.value;
}

//Kas sulle meeldib programmeerida?

function radioValik2(){
    let vastus4 = document.getElementById("vastus4");
    let jah = document.getElementById("jah");
    let ei = document.getElementById("ei");
    let jaheiPilt = document.getElementById("jaheiPilt");

    let valik2 = "";

    if(jah.checked){
        valik2 = jah.value;
        vastus4.innerHTML = "Programmeerimine meeldib!";
        jaheiPilt.src = "../../pildid/smile.png";

    }
    else if (ei.checked){
        valik2 = ei.value;
        vastus4.innerHTML = "Programmeerimine ei meeldi.";
        jaheiPilt.src = "../../pildid/kurb.png";

    }


    return valik2;
}

//Milliseid programmeerimisega seotud tööriistu oskad nimetada?

function ide() {
    let vastus5 = document.getElementById("vastus5");
    let ide = document.getElementById("IDE");

    if (ide.value.trim() !== "") {
        vastus5.innerHTML = "Sinu nimetatud tööriistad: " + ide.value;
    }
    else{
        vastus5.innerHTML = "";
    }

    return ide.value;
}

//Millist programmeerimiskeelt sooviksid kõige rohkem õppida?

function selectValik() {
    let vastus6 = document.getElementById("vastus6");
    let lemKeel = document.getElementById("lemKeel");

    if (lemKeel.selectedIndex !== 0){
        vastus6.innerHTML = "Sinu valik: " + lemKeel.value;
        return lemKeel.value;
    }
    else{
        vastus6.innerHTML = "";
        return "";
    }
}

function puhasta(){
    let kokku = document.getElementById("kokku");

    let pilt = document.getElementById("jaheiPilt");
    pilt.src = "../../pildid/vali.png";
    vastus1.innerHTML = "";
    vastus2.innerHTML = "";
    vastus3.innerHTML = "";
    vastus4.innerHTML = "";
    vastus5.innerHTML = "";
    vastus6.innerHTML = "";
    kokku.innerHTML = "";
}

function saada(){
    let kokku = document.getElementById("kokku");

    let progKeel = checkboxValik();
    let arvamus = ArvamuseLugemineKastist()
    let range = rangeValik();
    let radioValik = radioValik2();
    let IDE = ide();
    let select = selectValik();

    valik = "";

    if (radioValik == "Jah"){
        valik = "Programmeerimine meeldib!";
    }
    else if (radioValik == "Ei"){
        valik = "Programmeerimine ei meeldi.";
    }


    kokku.innerHTML =
    progKeel + "," + '<br>' +
    "Sinu arvamus: " + arvamus + "," + '<br>' +
    "Tegeled programmeerimisega " + range + " tundi nädalas." + '<br>' +
    valik + '<br>' +
    "Sinu nimetatud tööriistad: " + IDE + "," + '<br>' +
    "Sinu valik: " + select;
}