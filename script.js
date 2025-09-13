gsap.registerPlugin(ScrollTrigger);
gsap.from(".property-head",{
    y:100,
    opacity:0,
    stagger:0.5,
    scrollTrigger:{
        trigger:".property-haed",
        start:"top -30%",
        end:"top 50%",
        scrub:2
    }
})
gsap.from(".property-cards",{
    y:100,
    opacity:0,
    stagger:0.8,
    scrollTrigger:{
        trigger:".property-cards",
        start:"top 70%",
        end:"top 60%",
        scrub:2
    }
})