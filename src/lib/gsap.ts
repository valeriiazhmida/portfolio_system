// Єдина точка підключення GSAP: клієнтські компоненти імпортують усе звідси,
// а не напряму з `gsap`, щоб плагіни реєструвалися в одному місці.
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

export { gsap, ScrollTrigger, useGSAP };
