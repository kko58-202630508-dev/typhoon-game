// 슬라이더
const sst = document.getElementById("sst");
const high = document.getElementById("high");
const wind = document.getElementById("wind");

const sstValue = document.getElementById("sstValue");
const highValue = document.getElementById("highValue");
const windValue = document.getElementById("windValue");

const typhoon = document.getElementById("typhoon");
const startBtn = document.getElementById("start");

const answer = document.getElementById("answer");
const explain = document.getElementById("explain");

let userGuess = "";

// 슬라이더 값 표시
sst.oninput = () => sstValue.textContent = sst.value;
high.oninput = () => highValue.textContent = high.value;
wind.oninput = () => windValue.textContent = wind.value;

// 방향 선택
function guess(dir){

    userGuess = dir;

    document.querySelectorAll(".guess button").forEach(btn=>{
        btn.style.background="#4a90e2";
    });

    event.target.style.background="#ff9800";
}

// 예측하기
startBtn.onclick = function(){

    if(userGuess==""){
        alert("먼저 방향을 선택하세요!");
        return;
    }

    let s = Number(sst.value);
    let h = Number(high.value);
    let w = Number(wind.value);

    let realDirection="";

    // 실제 기상 원리를 단순화한 규칙
    if(s < 26){
        realDirection="east";
    }
    else if(h >= 7 && w <=4){
        realDirection="north";
    }
    else if(w>=7){
        realDirection="east";
    }
    else{
        realDirection="northeast";
    }

    // 애니메이션
    moveTyphoon(realDirection);

    // 결과
    if(realDirection===userGuess){
        answer.innerHTML="🎉 정답입니다! (100점)";
    }else{
        answer.innerHTML="❌ 오답입니다.";
    }

    // 설명
    if(realDirection=="north"){

        explain.innerHTML=
        "북태평양 고기압이 강하고 편서풍이 약하여 태풍이 북쪽으로 이동했습니다.";

    }

    if(realDirection=="northeast"){

        explain.innerHTML=
        "고기압 가장자리를 따라 북상한 뒤 편서풍의 영향을 받아 북동쪽으로 이동했습니다.";

    }

    if(realDirection=="east"){

        explain.innerHTML=
        "편서풍이 강하거나 해수면 온도가 낮아 태풍이 동쪽으로 방향을 틀었습니다.";

    }

}

// 태풍 이동
function moveTyphoon(direction){

    typhoon.style.left="140px";
    typhoon.style.top="340px";

    setTimeout(()=>{

        if(direction=="north"){

            typhoon.style.left="250px";
            typhoon.style.top="150px";

        }

        if(direction=="northeast"){

            typhoon.style.left="430px";
            typhoon.style.top="120px";

        }

        if(direction=="east"){

            typhoon.style.left="600px";
            typhoon.style.top="230px";

        }

    },100);

}