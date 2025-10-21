const de=document.getElementById("ed");
const omed=document.getElementById("demo");
const alle=document.getElementById("imgs");
const di=document.getElementById("choice");
const o=document.getElementById("rr");
const t=document.getElementById("pp");
const th=document.getElementById("ss");
const f=document.getElementById("rp");
const fi=document.getElementById("rs");
const si=document.getElementById("ps");
const end=document.getElementById("engm1");
const agn=document.getElementById("plag1");

function r(){
    var pla=document.getElementById("cr");
    var cmp=Math.floor(Math.random()*3);
    document.getElementById("cr").remove();
    document.getElementById("cp").remove();
    document.getElementById("cs").remove();
    omed.style.display="block";
    alle.style.display="block";
    end.style.display="block";
    agn.style.display="block";

    if(de){
        de.style.display="none";     //removed rps img
    }

    if (cmp==0){
        document.getElementById("demo").innerHTML="You: Rock <br> Cmp: Rock <br><br> Tie..!";        
        document.getElementById("engm1");
        o.style.display="block";

        
    }
    else if (cmp==1){
        document.getElementById("demo").innerHTML="You: Rock <br> Cmp: Paper <br><br> Cmp win..!";
        document.getElementById("engm1");
        f.style.display="block";
        
    }
    else{
        document.getElementById("demo").innerHTML="You: Rock <br> Cmp: Scissor <br><br> You win..!";
        document.getElementById("engm1");
        fi.style.display="block";

    }
}



function p(){
    var pla=document.getElementById("cp");
    var cmp=Math.floor(Math.random()*3);
    document.getElementById("cr").remove();
    document.getElementById("cp").remove();
    document.getElementById("cs").remove();
    omed.style.display="block";
    alle.style.display="block";
    end.style.display="block";
    agn.style.display="block";


    if(de){
        de.style.display="none";    //removed rps img
    }

    if (cmp==0){
        document.getElementById("demo").innerHTML="You: Paper <br>Cmp: Paper <br><br> Tie..!";
        document.getElementById("engm1");
        t.style.display="block";
        
    }
    else if (cmp==1){
        document.getElementById("demo").innerHTML="You: Paper <br>Cmp: Scissor <br><br> Cmp win..!";
        document.getElementById("engm1");
        si.style.display="block";
        
    }
    else{
        document.getElementById("demo").innerHTML="You: Paper <br>Cmp: Rock <br><br> You win..!";
        document.getElementById("engm1");
        f.style.display="block";
        
    }
}



function s(){
    var pla=document.getElementById("cs");
    var cmp=Math.floor(Math.random()*3);
    document.getElementById("cr").remove();
    document.getElementById("cp").remove();
    document.getElementById("cs").remove();
    omed.style.display="block";
    alle.style.display="block";
    end.style.display="block";
    agn.style.display="block";
    

    if(de){
        de.style.display="none";          //removed rps img
    }

    if (cmp==0){
        document.getElementById("demo").innerHTML="You: Scissor <br> Cmp: Scissor <br><br> Tie..!";
        document.getElementById("engm1");
        th.style.display="block";
        
    }
    else if (cmp==1){
        document.getElementById("demo").innerHTML="You: Scissor <br> Cmp: Rock <br><br> Cmp win..!";
        document.getElementById("engm1");
        fi.style.display="block";
        
    }
    else{
        document.getElementById("demo").innerHTML="You: Scissor <br> Cmp: Paper <br><br> You win..!";
        document.getElementById("engm1");
        si.style.display="block";
        
    }
}