const diceDisplay = document.getElementById("diceDisplay");
const rollButton = document.getElementById("rollButton");
const historyList   = document.getElementById("historyList");
const noHistoryMessage   = document.getElementById("noHistoryMessage");

const dotPosition = {
    1: [
        {cx: 50, cy: 50},
    ],
    2: [
        {cx: 25, cy: 25},
        {cx: 75, cy: 75},
    ],
    3: [
        {cx: 25, cy: 25},
        {cx: 50, cy: 50},
        {cx: 75, cy: 75},
    ],
    4: [
        {cx: 25, cy: 25},
        {cx: 75, cy: 25},
        {cx: 25, cy: 75},
        {cx: 75, cy: 75},
    ],
    5: [
        {cx: 25, cy: 25},
        {cx: 75, cy: 25},
        {cx: 50, cy: 50},
        {cx: 25, cy: 75},
        {cx: 75, cy: 75},
    ],
    6: [
        {cx: 25, cy: 25},
        {cx: 75, cy: 25},
        {cx: 25, cy: 50},
        {cx: 75, cy: 50},
        {cx: 25, cy: 75},
        {cx: 75, cy: 75},
    ],
};
// function can have parameters i.e. "value" in below function
// possible values that thsi funciton can take are called argements -

function createDiceSVG(value) {
    const dots = dotPosition[value] || dotPosition[1];
    const circles = dots.map((dot) => `<circle cx="${dot.cx}" cy="${dot.cy}" r="10" fill="#4ADE80" ></circle>`).join("")
    return `
    <svg viewbox="0 0 100 100" class="w-full h-full">
    <rect width="100" height="100" rx="15" ry="15" fill="#333"></rect>
    ${circles}
    </svg>
    `;
};

// ต่อไปคือ fn เพิ่ม Roll History ส่วนด้านล่างของลูกเต๋า ซึ่งแสดงค่าของ
// Result ของการทอยลูกตัวว่าได้อะไรของแต่ละครั้งที่ทอย
//ปั้น <div> ขึ้นมา เพื่อให้มีจุดสี
//เวลาเขียน html ใน .js ต้องครอบด้วย "" แต่ต้องการ Dynamic เลยใช้ backtick
//<span> tag ทำให้อยู่ใน line เดียวกัน
// สำหรับเวลาเราเรียกใช้ตรงๆใน .js ไม่ได้ต้องเอาใส่ ตัวแปรก่อน จาก OOP date() ต้องแปรเป็น string format ก่อนด้วย
// prepaend จะเป็น method คล้าย append แต่ขึ้นหน้า เพื่อแสดงวันเวลาล่าสุด
// เราสร้าง historyList  ให้เป็น DOM ที่เก็บค่าgetElementById("historyList")ไว้แล้วตั้งแต่ต้น
function addRollToHistory(result) {
    if(noHistoryMessage) noHistoryMessage.remove();
    const item = document.createElement("div");
    item.className = "flex items-center justify-between py-2 border-b border-gray-200 text-gray-700";
    const now = new Date()
    const time=now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });

    item.innerHTML = `<span class="font-medium">Roll: ${result}</span><span  class="text-gray-500 text-sm">${time}</span>`
    historyList.prepend(item)
    if(historyList.children.length > 10) historyList.lastChild.remove()
}
// เราต้องรอให้ลูกเต๋าทอยเสร็จแล้วจึงทอยใหม่ได้ ดังนั้นปุ่มต้องห้ามให้กดตอนกำลังทำงาน
// จึงต้อง Disable ปุ่มไว้ก่อน
// ให้ลูกเด๋าสามารถสั่นโดยใช้  css anmimate-shake
// ต้องมีสับหน้าลูกเต๋าได้ ต้องมีการนับรอบด้วย เริ่มต้นด้วย ประกาศ variable count
// มีการใช้ function (Asynchronous) setInterval
// ใน .js มีแบบง่ายในการ Random เลข (ไม่พอสำหรับงานคาสิโนนะ แต่พอสำหรับการ Rolldice นี้)
function rollDice( ){
    rollButton.disabled = true;
    diceDisplay.classList.add("animate-shake")

    let count   = 0;

    //setIntval ทำให้เกิดการหมุนanimation effects ก่อนได้แต้มจริง
    const interval = setInterval(() => {
        const temp = Math.floor(Math.random() * 6)+1
        // random ปกติมันจะให้ค่า 0-1 เลยต้องคูณ 6, include 6 เลย+1
        // foor ไม่เอาทศนิยม ได้ Whole Number
        diceDisplay.innerHTML = createDiceSVG(temp)
        // อันนี้เสร็จรอบแรก แต่เราอยากทำหลายครั้งจึงทำการ ++หน้าคือบวกไว้ก่อน
        // จะทำ สิบรอบ
        // ตัวสุดท้าย (Final) คือตัวที่จะเก็บไว้ใน History
        if(++count >= 10) {
            clearInterval(interval)
            const final = Math.floor(Math.random()*6) +1;
            diceDisplay.innerHTML = createDiceSVG(final);
            diceDisplay.classList.remove("animate-shake")
            rollButton.disabled = false;
            addRollToHistory(final);
        }
    },100)
}

// we have prepared what we need above
// now we will use it below
rollButton.addEventListener("click", rollDice);
//สร้างหน้า dice ที่เป็น default ไว้ก่อน
diceDisplay.innerHTML= createDiceSVG(1);