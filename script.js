const timer = document.getElementById("timer")
const text = document.getElementById("text")
const input = document.getElementById("input")
const startBtn = document.getElementById("startBtn")
const resetBtn = document.getElementById("resetBtn")
const message = document.getElementById("message")
////////// برای پاپ اپ /////////////

const popup = document.getElementById("popup")
const popupTitle = document.getElementById("popupTitle")
const popupText = document.getElementById("popupText")
const closePopup = document.getElementById("closePopup")

/////// متغیرهایی که خودمون درست کردیم ///////

let time = 30
let x

/////////اول چیزی توی اینپوت نتونیم بنویسم ///////
input.disabled = true

/////////پاپ اپ است /////////////
function showPopup(title, text) {
    popupTitle.innerText = title
    popupText.innerText = text
    popup.classList.remove("hidden")
    popup.classList.add("flex")

}

closePopup.addEventListener("click", () => {
    popup.classList.add("hidden")
    popup.classList.remove("flex")

})

// ========== /////////////////وقتی روی دمکه استارت زدیم ///////////////=============
startBtn.addEventListener("click", () => {
    ///// اگر تایمر قبی داشت کار میکرد متئقفش کن ////////
    clearInterval(x)

    //////////  و چیزی توی اینپوت نباشه بعد زدن استار تایم 30 بشه و توی صفخه نشون بده/////
    time = 30
    timer.innerText = time
    input.value = ""

    /////// حالا توی اینپون میتونیم بنوبیسم و فکوسه توش /////
    input.disabled = false
    input.focus()

    ////////// استار دیگه غیر فعال بشه ////////
    startBtn.disabled = true


    message.style.color = "#4f46e5"     //////عد شروع رنگ پیام سبز یا قرمز نمومنه ///
    timer.style.color = "white"      ////// رنگ تایمر سفید بشه بهد استار ////
    message.innerText = "⌨️ Start Typing..."   /// پیامی که نشون میده در حال تایپ هستیم ////

    /////////////// وقتی کهه تایمر شروع میشه ///////////////////
    x = setInterval(() => {
        time--

        timer.innerText = time
        /////.//اگه زمانموم تموم شد ///////
        if (time == 0) {
            clearInterval(x)  ///// تایم رو متوقف کن /////
            input.disabled = true
            startBtn.disabled = false //// دکمه استا فعال بشه ////

            message.innerText = "⏰ Time's Up! You Lost!" //// متن پایین بشه ///

            message.style.color = "red"
            input.style.borderColor = "red"
            input.style.color = "red"

            showPopup("⏰ Time's Up!", "You lost. Try again!")
        }

    }, 1000)

})
/////////////////////////چیزی که توی اینپوت میویسمم ////////////////////////
input.addEventListener("keyup", () => {
    let typedText = input.value
    ///متن اصلی ک باید توشت  و از شماره 0 تا به اندازه ای که نوشته شده هشه ///
    let correctText = text.innerText.slice(0, typedText.length)

    /////متنی که نوشتیم با متن اصلی براره هست یا نه ////
    if (typedText == correctText) {
        input.style.border = "3px solid #22c55e"

    } else {
        input.style.border = "3px solid #ef4444"
    }


    //////// متن کامل درست نوشته شده باشه ///////
    if (input.value == text.innerText) {
        clearInterval(x)
        input.disabled = true
        startBtn.disabled = false
        message.innerText = "🎉 Congratulations!"./// متن پایین صفحه /////
            message.style.color = "green"  ////رنگ پیام سبز بشه ////
        text.style.background = "lightgreen"//// باکس متن اصلی سبز بشه /////

        ////عدد تایمر سبز بشه /////
        timer.style.color = "lime"

        ///// رنگ دور اینپوت هم سبز بشه ////
        input.style.border = "3px solid #16a34a"

        showPopup("🎉 You Win!", "Congratulations! You finished the test.")

    }

})

///////////////////دکمه ریست ///////////////////
resetBtn.addEventListener("click", () => {

    clearInterval(x)

/// تایم بازی دئبارعه از 30 بشه ////
    time = 30
    timer.innerText = time

   ////// متن ئخل اینپوت هم پاک بشه ////
    input.value = ""

    input.disabled = true
///دکمه ریست فعال بشه ///
    startBtn.disabled = false

   /// رنگ تایمر سفید بشه///
    timer.style.color = "white"
/////رنگ پس کینه باکس حالت اوب بشه ////
    text.style.background = "#f8fafc"

 ///// رنگ های اینپوت برگردن به حتات اول ////
    input.style.color = "black"
    input.style.borderColor = "#cbd5e1"

  ///// پیام پااین رو به پیام الیه رگردون ////
    message.innerText = 'Click "Start" to begin the test.'

    message.style.color = "#4f46e5"

})