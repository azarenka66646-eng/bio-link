
let noButtonClickCount = 0;
let noButtonState = 0;

// GIF BAN ĐẦU
document.getElementById("gifContainer").style.display = "block";


// =====================================
// NÚT ĐỒNG Ý
// =====================================

document.getElementById("siBtn").addEventListener("click", function () {

    document.getElementById("sadGifContainer").style.display = "none";
    document.getElementById("sadGifContainer1").style.display = "none";
    document.getElementById("sadGifContainer2").style.display = "none";
    document.getElementById("gifContainer").style.display = "none";

    document.getElementById("happyGifContainer").style.display = "block";

    document.getElementById("question").style.display = "none";
    document.getElementById("siBtn").style.display = "none";
    document.getElementById("noBtn").style.display = "none";

    document.body.classList.add("bg-green");

    // HIỆN LỜI NHẮN
    const messageContainer = document.getElementById("messageContainer");

    messageContainer.style.display = "block";
    messageContainer.innerHTML =
        "Anh biết là em sẽ đồng ý làm người yêu anh mà <33";

    // HIỆN NÚT SỰ THẬT
    document.getElementById("truthBtn").style.display = "inline-block";


    // CHUYỂN GIF
    setTimeout(function () {
        document.getElementById("happyGifContainer").style.display = "none";
        document.getElementById("happyGifContainer2").style.display = "block";
    }, 1000);

    setTimeout(function () {
        document.getElementById("happyGifContainer2").style.display = "none";
        document.getElementById("happyGifContainer3").style.display = "block";
    }, 2000);

    setTimeout(function () {
        document.getElementById("happyGifContainer3").style.display = "none";
        document.getElementById("happyGifContainer4").style.display = "block";
    }, 3000);

});


// =====================================
// NÚT SỰ THẬT
// =====================================

document.getElementById("truthBtn").addEventListener("click", function () {

    // ẨN NÚT SỰ THẬT
    this.style.display = "none";

    // LẤY NÚT ĐỒNG Ý
    const siBtn = document.getElementById("siBtn");

    // HIỆN LẠI NÚT ĐỒNG Ý
    siBtn.style.display = "inline-block";

    siBtn.style.fontSize = "24px";
    siBtn.style.padding = "15px 30px";
    siBtn.style.background = "linear-gradient(135deg, #ff1493, #ff69b4)";
    siBtn.style.color = "white";
    siBtn.style.border = "none";
    siBtn.style.borderRadius = "50px";
    siBtn.style.boxShadow = "0 0 25px #ff69b4";
    siBtn.style.cursor = "default";

    // XÓA CHỮ CŨ
    siBtn.innerHTML = "";

    // NỘI DUNG TROLL
    const text = "TROLLLL!!! 😂 Ngốc ơi là ngốc ❤️";

    let index = 0;

    // HIỆU ỨNG GÕ CHỮ TRONG NÚT
    function typeText() {

        if (index < text.length) {

            siBtn.textContent += text.charAt(index);

            index++;

            setTimeout(typeText, 100);
        }
    }

    typeText();

});


// =====================================
// PHÁT VIDEO CUỐI
// =====================================

function playFinalVideo() {

    if (!confirm("EM THẬT SỰ KHÔNG YÊU ANH SAO?")) {
        return;
    }

    document.body.innerHTML = `
        <div style="
            width:100%;
            height:100vh;
            background:#000;
            display:flex;
            justify-content:center;
            align-items:center;
            overflow:hidden;
        ">
            <video id="finalVideo"
                autoplay
                controls
                playsinline
                style="
                    width:100%;
                    height:100%;
                    object-fit:contain;
                    background:#000;
                ">
                <source src="./1.mp4" type="video/mp4">
                Trình duyệt không hỗ trợ video.
            </video>
        </div>
    `;

    const video = document.getElementById("finalVideo");

    // VIDEO KẾT THÚC
    video.addEventListener("ended", function () {

        document.body.innerHTML = `
            <div style="
                width:100%;
                min-height:100vh;
                background:#000;
                display:flex;
                justify-content:center;
                align-items:center;
                padding:20px;
                box-sizing:border-box;
            ">
                <div style="
                    text-align:center;
                    font-family:Arial,sans-serif;
                    font-size:clamp(20px,4vw,40px);
                    font-weight:bold;
                    color:#ff69b4;
                    width:100%;
                    max-width:1000px;
                    line-height:1.8;
                    overflow-wrap:anywhere;
                ">
                    <div id="line1"></div>
                    <div id="line2"></div>
                    <div id="line3"></div>
                    <div id="line4"></div>
                </div>
            </div>
        `;

        // 4 DÒNG CHỮ
        const texts = [
            "Em thực sự không thích tôi :))",
            "Không sao!",
            "Vì đây là:..",
            "Trolll! ngốc ơi là ngốc :) !!"
        ];

        const lines = [
            document.getElementById("line1"),
            document.getElementById("line2"),
            document.getElementById("line3"),
            document.getElementById("line4")
        ];

        let currentLine = 0;
        let currentChar = 0;

        // HIỆU ỨNG GÕ CHỮ
        function typeVideoText() {

            if (currentLine >= texts.length) return;

            if (currentChar < texts[currentLine].length) {

                lines[currentLine].textContent +=
                    texts[currentLine].charAt(currentChar);

                currentChar++;

                setTimeout(typeVideoText, 100);

            } else {

                currentLine++;
                currentChar = 0;

                setTimeout(typeVideoText, 100);
            }
        }

        setTimeout(typeVideoText, 1000);

    });

    video.play().catch(function (error) {
        console.log("Không thể tự phát video:", error);
    });

}


// =====================================
// NÚT KHÔNG
// =====================================

document.getElementById("noBtn").addEventListener("click", function () {

    const noBtn = document.getElementById("noBtn");
    const siBtn = document.getElementById("siBtn");

    switch (noButtonState) {

        case 0:

            document.getElementById("happyGifContainer").style.display = "none";
            document.getElementById("gifContainer").style.display = "none";
            document.getElementById("sadGifContainer").style.display = "block";

            noBtn.innerHTML = "Không!";
            noBtn.style.backgroundColor = "#F1330A";

            siBtn.style.fontSize = "40px";
            siBtn.style.padding = "20px 40px";

            noButtonClickCount++;
            noButtonState++;

            break;


        case 1:

            noBtn.innerHTML = "Không!!";
            noBtn.style.backgroundColor = "#F1330A";

            document.getElementById("sadGifContainer").style.display = "none";
            document.getElementById("sadGifContainer2").style.display = "block";

            siBtn.style.fontSize = "50px";
            siBtn.style.padding = "30px 50px";

            noButtonState++;

            break;


        case 2:

            noBtn.innerHTML = "Em không đồng ý";
            noBtn.style.backgroundColor = "#F1330A";

            document.getElementById("sadGifContainer").style.display = "none";
            document.getElementById("sadGifContainer2").style.display = "none";
            document.getElementById("sadGifContainer1").style.display = "block";

            siBtn.style.fontSize = "60px";
            siBtn.style.padding = "40px 60px";

            noButtonState++;

            break;


        case 3:

            noBtn.innerHTML = "Khônggggggg";
            noBtn.style.backgroundColor = "#F1330A";

            siBtn.style.fontSize = "70px";
            siBtn.style.padding = "50px 70px";

            noButtonState++;

            break;


        case 4:

            noBtn.innerHTML = "không mà";
            noBtn.style.backgroundColor = "#F1330A";

            siBtn.style.fontSize = "80px";
            siBtn.style.padding = "60px 80px";

            noButtonState++;

            break;


        case 5:

            noBtn.innerHTML = "Em không chịu đâu";
            noBtn.style.backgroundColor = "#F1330A";

            siBtn.style.fontSize = "90px";
            siBtn.style.padding = "70px 90px";

            noButtonState++;

            break;


        case 6:

            noBtn.innerHTML = "KHÔNG";
            noBtn.style.backgroundColor = "#F1330A";

            siBtn.style.fontSize = "100px";
            siBtn.style.padding = "80px 100px";

            noButtonState++;

            break;


        case 7:

            noBtn.innerHTML = "Em xin thua!";
            noBtn.style.backgroundColor = "#F1330A";

            siBtn.style.fontSize = "120px";
            siBtn.style.padding = "120px 130px";

            noButtonState++;

            break;


        case 8:

            playFinalVideo();

            break;

        default:
            break;
    }

});
