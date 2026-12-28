
import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Agence = () => {
    const mainRef = useRef(null)
    const imageDivRef = useRef(null)
    const imageRef = useRef(null)

    const imageArray = [
        'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
        'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
    ]

    useGSAP(() => {
        let currentIndex = 0

        // Floating team image and scroll animation
        gsap.to(imageDivRef.current, {
            scrollTrigger: {
                trigger: imageDivRef.current,
                start: 'top 28%',
                end: '+=1800',
                pin: true,
                pinSpacing: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,

                onUpdate: (self) => {
                    const nextIndex = Math.min(
                        Math.floor(self.progress * imageArray.length),
                        imageArray.length - 1
                    )

                    if (
                        nextIndex !== currentIndex &&
                        imageRef.current
                    ) {
                        currentIndex = nextIndex

                        gsap.to(imageRef.current, {
                            opacity: 0,
                            duration: 0.18,
                            onComplete: () => {
                                imageRef.current.src = imageArray[nextIndex]

                                gsap.to(imageRef.current, {
                                    opacity: 1,
                                    duration: 0.25,
                                    ease: 'power2.out'
                                })
                            }
                        })
                    }
                }
            }
        })

        // Main heading animation
        gsap.from('.agence-heading', {
            y: 120,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: '.agence-heading',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            }
        })

        // Description animation
        gsap.from('.agence-description', {
            y: 70,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.agence-description',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        })

        // Second section animation
        gsap.from('.agence-statement', {
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: '.agence-statement',
                start: 'top 85%',
            }
        })

    }, { scope: mainRef })

    return (
        <main ref={mainRef} className="w-full overflow-hidden bg-white text-black">

            {/* PAGE 1 - Agency Introduction */}
            <section
                id="page1"
                className="relative min-h-[170vh] px-3 pt-28 lg:px-6 lg:pt-32"
            >

                {/* Team Image */}
                <div
                    ref={imageDivRef}
                    className="absolute left-[34%] top-[20vh] z-10 h-[30vw] w-[25vw] overflow-hidden rounded-xl lg:left-[35%] lg:h-[20vw] lg:w-[15vw] lg:rounded-2xl"
                >
                    <img
                        ref={imageRef}
                        src={imageArray[0]}
                        alt="Agency team member"
                        className="h-full w-full object-cover"
                    />
                </div>

                {/* Main Heading */}
                <div className="relative z-0 pt-[35vh] lg:pt-[35vh]">
                    <h1 className="agence-heading text-center font-[font2] text-[19vw] uppercase leading-[0.78] tracking-[-0.07em] lg:text-[17vw]">
                        Soixan7e
                        <br />
                        Douze
                    </h1>
                </div>

                {/* Agency Description */}
                <div className="agence-description relative z-20 mt-20 w-full lg:ml-[40%] lg:mt-28 lg:w-[55%]">
                    <p className="font-[font1] text-[6vw] leading-[1.08] tracking-tight lg:text-[3.3vw]">
                        Notre curiosité nourrit notre créativité. On reste
                        humbles et on dit non aux gros egos, même le vôtre.
                        Une marque est vivante. Elle a des valeurs, une
                        personnalité, une histoire. Si on oublie ça, on peut
                        faire de bons chiffres à court terme, mais on la tue
                        à long terme. C’est pour ça qu’on s’engage à donner
                        de la perspective, pour bâtir des marques influentes.
                    </p>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-4 flex items-center gap-3 font-[font1] text-xs uppercase tracking-widest lg:left-6">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#D3FD50]" />
                    Scroll to explore
                </div>

            </section>

            {/* PAGE 2 - Agency Statement */}
            <section
                id="page2"
                className="flex min-h-screen flex-col justify-between bg-[#D3FD50] px-4 py-16 lg:px-8 lg:py-24"
            >

                <div className="flex items-center justify-between font-[font1] text-xs uppercase tracking-widest">
                    <span>Notre vision</span>
                    <span>01 — 02</span>
                </div>

                <div className="agence-statement my-24">
                    <h2 className="font-[font2] text-[12vw] uppercase leading-[0.85] tracking-[-0.06em] lg:text-[9vw]">
                        Les idées
                        <br />
                        créent le
                        <br />
                        mouvement<span className="text-white">.</span>
                    </h2>

                    <p className="mt-10 max-w-2xl font-[font1] text-lg leading-relaxed lg:ml-[40%] lg:mt-16 lg:text-2xl">
                        Nous croyons aux idées fortes, aux collaborations
                        sincères et aux marques qui ont quelque chose à
                        raconter. Chaque projet est une nouvelle occasion
                        de créer quelque chose qui compte.
                    </p>
                </div>

                <div className="flex items-center justify-between border-t border-black/30 pt-5 font-[font1] text-xs uppercase tracking-widest">
                    <span>Soixan7e Douze</span>
                    <span>Creative Agency © 2026</span>
                </div>

            </section>

        </main>
    )
}

export default Agence
