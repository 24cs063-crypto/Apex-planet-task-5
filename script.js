// ===============================
// Inventory Pro Dashboard
// app.js
// ===============================

// Wait until page loads
document.addEventListener("DOMContentLoaded", () => {

    initializeChart();
    animateCounters();
    sidebarMenu();
    notificationEffect();
    keyboardShortcuts();

});

// ===============================
// Sales Chart
// ===============================

function initializeChart(){

    const ctx = document.getElementById("salesChart");

    if(!ctx) return;

    new Chart(ctx,{

        type:"line",

        data:{

            labels:[
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul"
            ],

            datasets:[{

                label:"Sales",

                data:[
                    1200,
                    1800,
                    1500,
                    2400,
                    3000,
                    2700,
                    3600
                ],

                borderColor:"#2a5298",

                backgroundColor:"rgba(42,82,152,.15)",

                borderWidth:3,

                fill:true,

                tension:.4,

                pointRadius:5,

                pointBackgroundColor:"#1e3c72"

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{
                    display:true
                }

            }

        }

    });

}

// ===============================
// Counter Animation
// ===============================

function animateCounters(){

    const numbers=document.querySelectorAll(".card h2");

    numbers.forEach(counter=>{

        const text=counter.innerText.replace(/[^0-9]/g,'');

        const target=parseInt(text);

        if(isNaN(target)) return;

        let count=0;

        const speed=Math.max(20,Math.floor(target/80));

        const prefix=counter.innerText.replace(/[0-9,]/g,'');

        const interval=setInterval(()=>{

            count+=speed;

            if(count>=target){

                count=target;
                clearInterval(interval);

            }

            counter.innerText=prefix+count.toLocaleString();

        },20);

    });

}

// ===============================
// Sidebar Active Menu
// ===============================

function sidebarMenu(){

    const items=document.querySelectorAll(".sidebar li");

    items.forEach(item=>{

        item.addEventListener("click",()=>{

            items.forEach(i=>i.classList.remove("active"));

            item.classList.add("active");

        });

    });

}

// ===============================
// Notification
// ===============================

function notificationEffect(){

    const bell=document.querySelector(".fa-bell");

    if(!bell) return;

    bell.style.position="relative";

    const badge=document.createElement("span");

    badge.innerHTML="3";

    badge.style.position="absolute";
    badge.style.top="-8px";
    badge.style.right="-8px";
    badge.style.background="red";
    badge.style.color="white";
    badge.style.fontSize="10px";
    badge.style.padding="2px 6px";
    badge.style.borderRadius="50%";

    bell.appendChild(badge);

}

// ===============================
// Dark Mode
// Press D
// ===============================

function keyboardShortcuts(){

    document.addEventListener("keydown",(e)=>{

        if(e.key==="d" || e.key==="D"){

            document.body.classList.toggle("dark");

        }

    });

}