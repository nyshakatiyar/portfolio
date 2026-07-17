export function initMagneticButtons() {

    const elements = document.querySelectorAll("[data-magnetic]");

    elements.forEach((el)=>{

        let bounds;

        const move = (e)=>{

            bounds = el.getBoundingClientRect();

            const x = e.clientX - bounds.left - bounds.width/2;
            const y = e.clientY - bounds.top - bounds.height/2;

            el.style.transform = `
                translate(${x*0.25}px, ${y*0.25}px)
                scale(1.05)
            `;
        }

        const leave = ()=>{

            el.style.transition="transform .45s cubic-bezier(.22,1,.36,1)";
            el.style.transform="translate(0px,0px) scale(1)";

            setTimeout(()=>{
                el.style.transition="";
            },450);

        }

        el.addEventListener("mousemove",move);
        el.addEventListener("mouseleave",leave);

    });

}