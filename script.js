document.addEventListener("click", (e) => {
if (e.target.id === "slashfx") return;

```
e.preventDefault();
e.stopPropagation();

let target = e.target;
let rect = target.getBoundingClientRect();

let x = rect.left + scrollX;
let y = rect.top + scrollY;
let w = rect.width;
let h = rect.height;

let slash = document.createElement("div");
slash.id = "slashfx";
slash.innerText = "/";

slash.style = `
    position:absolute;
    left:${x + w / 2}px;
    top:${y + h / 2}px;
    transform:translate(-50%,-50%) scale(0.2) rotate(-25deg);
    font-size:${Math.max(w, h) * 1.5}px;
    font-weight:bold;
    font-family:Arial;
    color:white;
    z-index:999999999;
    pointer-events:none;
    opacity:0;
    text-shadow:
        0 0 10px cyan,
        0 0 20px white,
        0 0 40px cyan;
    transition:all .08s linear;
`;

document.body.appendChild(slash);

let topHalf = target.cloneNode(true);
let bottomHalf = target.cloneNode(true);

[topHalf, bottomHalf].forEach(part => {
    part.style.position = "absolute";
    part.style.left = x + "px";
    part.style.top = y + "px";
    part.style.width = w + "px";
    part.style.height = h + "px";
    part.style.margin = "0";
    part.style.pointerEvents = "none";
    part.style.zIndex = "999999998";
    part.style.transition = "all .45s cubic-bezier(.22,1,.36,1)";
});

topHalf.style.clipPath =
    "polygon(0 0,100% 0,100% 50%,0 50%)";

bottomHalf.style.clipPath =
    "polygon(0 50%,100% 50%,100% 100%,0 100%)";

document.body.append(topHalf, bottomHalf);

target.style.visibility = "hidden";

requestAnimationFrame(() => {
    slash.style.opacity = "1";
    slash.style.transform =
        "translate(-50%,-50%) scale(1.2) rotate(-25deg)";
});

setTimeout(() => {
    slash.style.opacity = "0";

    topHalf.style.transform =
        "translate(-90px,-50px) rotate(-12deg)";

    bottomHalf.style.transform =
        "translate(90px,50px) rotate(12deg)";

    topHalf.style.opacity = "0";
    bottomHalf.style.opacity = "0";
}, 90);

setTimeout(() => {
    slash.remove();
    topHalf.remove();
    bottomHalf.remove();
    target.remove();
}, 500);
```

}, { capture: true });
