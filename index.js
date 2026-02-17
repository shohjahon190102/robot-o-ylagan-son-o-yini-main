function findnumer(){
            let numrand = Math.round(Math.random()*10);//0dan 10 gacha istalgan son
            let number = Number(document.getElementById("num").value);//string number
            let result;
            if (number == numrand){result = "Yutdingiz";
                document.getElementById('result').style.backgroundColor = "#23da78ff";
            }
            else {result = "Yutqazdingiz! To'g'ri javob:" + numrand;
                document.getElementById('result').style.backgroundColor = "#ef3535ff";    
            }
            document.getElementById("demo").innerHTML = "Sizkiritgan son:" + number;
            document.getElementById("result").innerHTML = result;
        }
        