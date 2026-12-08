import React, { useEffect, useRef } from 'react';
import '../original-harvested.css';

const ORIGINAL_ROOT_HTML = "<script>!function(){try{var d=document.documentElement,c=d.classList;c.remove('light','dark');var e=localStorage.getItem('theme');if('system'===e||(!e&&false)){var t='(prefers-color-scheme: dark)',m=window.matchMedia(t);if(m.media!==t||m.matches){d.style.colorScheme = 'dark';c.add('dark')}else{d.style.colorScheme = 'light';c.add('light')}}else if(e){c.add(e|| '')}else{c.add('dark')}if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'dark'}catch(e){}}()</script><div role=\"region\" aria-label=\"Notifications (F8)\" tabindex=\"-1\" style=\"pointer-events: none;\"><ol tabindex=\"-1\" class=\"fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]\"></ol></div><section aria-label=\"Notifications alt+T\" tabindex=\"-1\" aria-live=\"polite\" aria-relevant=\"additions text\" aria-atomic=\"false\"></section><div class=\"min-h-screen bg-background text-foreground\"><nav class=\"fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/30\"><div class=\"container mx-auto flex items-center justify-between h-16 px-4\"><a class=\"flex items-center gap-2\" href=\"/\"><img src=\"/assets/mr-red-logo-transparent-DHgOgy7X.png\" alt=\"Mr Red OSB Service\" class=\"brand-logo h-10 sm:h-12 w-auto max-w-[11rem]\"></a><div class=\"flex items-center gap-3\" data-nav-actions=\"true\"><a href=\"/portal/login\" class=\"px-3 py-1.5 rounded-full text-xs lg:text-sm font-semibold text-foreground border border-white/15 bg-white/5 hover:border-primary/60 transition-colors whitespace-nowrap\">Sign in</a><button class=\"text-foreground active:scale-[0.9] transition-transform\" aria-label=\"Toggle Navigation Menu\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu w-6 h-6\"><line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"></line><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"></line><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"></line></svg></button></div></div></nav><section class=\"relative min-h-screen flex items-center justify-center px-4 overflow-hidden\"><div class=\"absolute inset-0 z-0\" style=\"opacity: 1; transform: translateY(0%) scale(1) translateZ(0px);\"><img src=\"/assets/slide2-CiBfTU9h.jpg\" alt=\"Doorstep car repair and maintenance service in HSR Layout Bangalore\" class=\"w-full h-full object-cover\"><div class=\"absolute inset-0 bg-background/75\"></div><div class=\"absolute inset-0\" style=\"background: radial-gradient(ellipse at center, transparent 20%, hsl(var(--background)) 80%);\"></div></div><div class=\"absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-2\"><button class=\"w-2 h-2 rounded-full transition-all duration-300 bg-muted-foreground/40 hover:bg-muted-foreground/60\"></button><button class=\"w-2 h-2 rounded-full transition-all duration-300 w-8 bg-primary\"></button><button class=\"w-2 h-2 rounded-full transition-all duration-300 bg-muted-foreground/40 hover:bg-muted-foreground/60\"></button></div><div class=\"absolute inset-0 overflow-hidden pointer-events-none\"><div class=\"absolute h-[1px] rounded-full\" style=\"width: 138.667px; top: 69.367%; right: 0px; background: linear-gradient(90deg, hsl(var(--primary) / 0.21428724426403545), transparent); animation: 3.2007s linear 0s infinite normal none running speedline;\"></div><div class=\"absolute h-[1px] rounded-full\" style=\"width: 119.207px; top: 58.5432%; right: 0px; background: linear-gradient(90deg, hsl(var(--primary) / 0.20648423551569817), transparent); animation: 2.59183s linear 0.5s infinite normal none running speedline;\"></div><div class=\"absolute h-[1px] rounded-full\" style=\"width: 159.319px; top: 21.6647%; right: 0px; background: linear-gradient(90deg, hsl(var(--primary) / 0.24857544520501162), transparent); animation: 4.44516s linear 1s infinite normal none running speedline;\"></div><div class=\"absolute h-[1px] rounded-full\" style=\"width: 128.9px; top: 23.5909%; right: 0px; background: linear-gradient(90deg, hsl(var(--primary) / 0.2502797060275963), transparent); animation: 3.3287s linear 1.5s infinite normal none running speedline;\"></div><div class=\"absolute h-[1px] rounded-full\" style=\"width: 118.98px; top: 34.2406%; right: 0px; background: linear-gradient(90deg, hsl(var(--primary) / 0.1866523515228703), transparent); animation: 2.9473s linear 2s infinite normal none running speedline;\"></div><div class=\"absolute h-[1px] rounded-full\" style=\"width: 87.2929px; top: 84.7176%; right: 0px; background: linear-gradient(90deg, hsl(var(--primary) / 0.2826300981555245), transparent); animation: 2.83177s linear 2.5s infinite normal none running speedline;\"></div><div class=\"absolute h-[1px] rounded-full\" style=\"width: 169.737px; top: 67.8255%; right: 0px; background: linear-gradient(90deg, hsl(var(--primary) / 0.1880431050692335), transparent); animation: 4.20519s linear 3s infinite normal none running speedline;\"></div><div class=\"absolute h-[1px] rounded-full\" style=\"width: 92.9486px; top: 54.3212%; right: 0px; background: linear-gradient(90deg, hsl(var(--primary) / 0.28508393084654243), transparent); animation: 4.40918s linear 3.5s infinite normal none running speedline;\"></div></div><div class=\"absolute inset-0 overflow-hidden pointer-events-none\"><div class=\"absolute top-[20%] text-primary/10 w-32\" style=\"animation: 18s linear 2s infinite normal none running drive-right;\"><svg viewBox=\"0 0 120 40\" fill=\"none\"><path d=\"M20 28c0-3.3 2.7-6 6-6s6 2.7 6 6M88 28c0-3.3 2.7-6 6-6s6 2.7 6 6\" stroke=\"currentColor\" stroke-width=\"2\"></path><path d=\"M10 24h100c2 0 4-2 4-4v-2c0-2-1-4-3-5l-20-8c-2-1-4-1.5-6-1.5H40c-3 0-5 1-7 3l-12 8c-3 2-5 4-5 6v0c0 2 1.5 3.5 3.5 3.5H10z\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.1\"></path><line x1=\"45\" y1=\"4\" x2=\"40\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.5\"></line><line x1=\"75\" y1=\"4\" x2=\"80\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.5\"></line></svg></div><div class=\"absolute top-[60%] right-0 text-accent/10 w-24\" style=\"animation: 14s linear 5s infinite reverse none running drive-right;\"><svg viewBox=\"0 0 100 50\" fill=\"none\"><circle cx=\"20\" cy=\"38\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"80\" cy=\"38\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><path d=\"M20 38L35 18h15l5 10h10l15-10v20\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></path><path d=\"M50 28l8-14h12l5 6\" stroke=\"currentColor\" stroke-width=\"1.5\"></path><circle cx=\"56\" cy=\"12\" r=\"3\" stroke=\"currentColor\" stroke-width=\"1\"></circle></svg></div></div><div class=\"absolute bottom-0 left-0 right-0 h-12 overflow-hidden pointer-events-none\"><div class=\"absolute inset-0 bg-gradient-to-t from-background to-transparent z-10\"></div><div class=\"absolute bottom-4 left-0 right-0 h-[2px] bg-muted/30\"><div class=\"flex gap-6 animate-road-dash\"><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div><div class=\"w-6 h-[2px] bg-accent/40 flex-shrink-0\"></div></div></div></div><div class=\"relative z-10 text-center max-w-3xl mx-auto pt-20 flex flex-col items-center\" style=\"opacity: 1;\"><div class=\"relative mb-6 flex justify-center\" style=\"opacity: 1; transform: none;\"><div class=\"absolute inset-0 blur-3xl bg-primary/20 rounded-full scale-150\"></div><img src=\"/assets/mr-red-logo-transparent-DHgOgy7X.png\" alt=\"Mr Red OSB Service – Best Bike, Car &amp; Electric Bike Service Near HSR Layout Bangalore\" class=\"brand-logo h-auto w-full max-w-[15rem] sm:max-w-[19rem] lg:max-w-[22rem] relative z-10\"></div><a href=\"https://maps.app.goo.gl/QJCsnfeVUYQs7RYR9\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-flex items-center gap-2 px-5 py-2 rounded-full glass-card border border-primary/20 text-sm text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300 mb-6 group\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-4 h-4 text-primary group-hover:scale-110 transition-transform\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg><span>Visit Our Shop</span></a><h1 class=\"font-display text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6\" style=\"opacity: 1; transform: none;\"><span class=\"text-foreground\">Bike, Car &amp; Electric Bike Service in Bangalore,</span><br><span class=\"text-gradient\">At Your Doorstep</span></h1><p class=\"text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-10\" style=\"opacity: 1; transform: none;\">Bike, car or electric bike breakdown near HSR Layout, Sarjapur Road, or Bommanahalli? Our expert mechanics handle EV battery, motor &amp; doorstep repair — same day service, 24/7.</p><div class=\"flex flex-col sm:flex-row items-center justify-center gap-4\" style=\"opacity: 1; transform: none;\"><button class=\"relative group bg-gradient-to-r from-primary to-accent text-primary-foreground px-10 py-4 rounded-full text-base font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/25\"><span class=\"relative z-10 flex items-center gap-2\">🔧 Book Emergency Service</span><div class=\"absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 blur-xl transition-opacity\"></div></button><button class=\"relative group border-2 border-primary/60 text-primary px-10 py-4 rounded-full text-base font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] hover:border-primary hover:bg-primary/10\"><span class=\"relative z-10 flex items-center gap-2\">📅 Book Now</span></button><a href=\"tel:+919886919869\" class=\"flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors text-base group\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-phone w-4 h-4 group-hover:animate-pulse\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"></path></svg>Call Now</a></div><div class=\"flex items-center justify-center gap-16 mt-16 opacity-[0.08]\" style=\"opacity: 0.08;\"><svg viewBox=\"0 0 120 40\" fill=\"none\" class=\"w-40 text-foreground\"><path d=\"M20 28c0-3.3 2.7-6 6-6s6 2.7 6 6M88 28c0-3.3 2.7-6 6-6s6 2.7 6 6\" stroke=\"currentColor\" stroke-width=\"2\"></path><path d=\"M10 24h100c2 0 4-2 4-4v-2c0-2-1-4-3-5l-20-8c-2-1-4-1.5-6-1.5H40c-3 0-5 1-7 3l-12 8c-3 2-5 4-5 6v0c0 2 1.5 3.5 3.5 3.5H10z\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.1\"></path><line x1=\"45\" y1=\"4\" x2=\"40\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.5\"></line><line x1=\"75\" y1=\"4\" x2=\"80\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.5\"></line></svg><svg viewBox=\"0 0 100 50\" fill=\"none\" class=\"w-32 text-foreground\"><circle cx=\"20\" cy=\"38\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"80\" cy=\"38\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><path d=\"M20 38L35 18h15l5 10h10l15-10v20\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></path><path d=\"M50 28l8-14h12l5 6\" stroke=\"currentColor\" stroke-width=\"1.5\"></path><circle cx=\"56\" cy=\"12\" r=\"3\" stroke=\"currentColor\" stroke-width=\"1\"></circle></svg></div><div class=\"mt-12\" style=\"opacity: 1;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-arrow-down w-5 h-5 text-primary/50 mx-auto animate-bounce\"><path d=\"M12 5v14\"></path><path d=\"m19 12-7 7-7-7\"></path></svg></div></div></section><section class=\"section-padding relative overflow-hidden\"><div class=\"absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent\"></div><div class=\"absolute top-1/2 -translate-y-1/2 -left-10 opacity-[0.03]\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-car w-40 h-40 text-foreground\"><path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"></path><circle cx=\"7\" cy=\"17\" r=\"2\"></circle><path d=\"M9 17h6\"></path><circle cx=\"17\" cy=\"17\" r=\"2\"></circle></svg></div><div class=\"absolute top-1/2 -translate-y-1/2 -right-10 opacity-[0.03]\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-bike w-32 h-32 text-foreground\"><circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\"></circle><circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\"></circle><circle cx=\"15\" cy=\"5\" r=\"1\"></circle><path d=\"M12 17.5V14l-3-3 4-3 2 3h2\"></path></svg></div><div class=\"container mx-auto relative z-10\"><div class=\"grid grid-cols-2 lg:grid-cols-4 gap-8\"><div class=\"text-center group\" style=\"opacity: 1; transform: none;\"><div class=\"w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:glow-primary transition-shadow\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-clock w-6 h-6 text-primary\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><polyline points=\"12 6 12 12 16 14\"></polyline></svg></div><div class=\"font-display text-4xl sm:text-5xl font-bold text-gradient tracking-tighter mb-2\"><span class=\"tabular-nums\">30min</span></div><div class=\"text-sm text-muted-foreground\">Avg. Response Time</div></div><div class=\"text-center group\" style=\"opacity: 1; transform: none;\"><div class=\"w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:glow-primary transition-shadow\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-users w-6 h-6 text-accent\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path></svg></div><div class=\"font-display text-4xl sm:text-5xl font-bold text-gradient tracking-tighter mb-2\"><span class=\"tabular-nums\">500+</span></div><div class=\"text-sm text-muted-foreground\">Expert Mechanics</div></div><div class=\"text-center group\" style=\"opacity: 1; transform: none;\"><div class=\"w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:glow-primary transition-shadow\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-6 h-6 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg></div><div class=\"font-display text-4xl sm:text-5xl font-bold text-gradient tracking-tighter mb-2\"><span class=\"tabular-nums\">50+</span></div><div class=\"text-sm text-muted-foreground\">Service Locations</div></div><div class=\"text-center group\" style=\"opacity: 1; transform: none;\"><div class=\"w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:glow-primary transition-shadow\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-shield w-6 h-6 text-accent\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path></svg></div><div class=\"font-display text-4xl sm:text-5xl font-bold text-gradient tracking-tighter mb-2\"><span class=\"tabular-nums\">99%</span></div><div class=\"text-sm text-muted-foreground\">Customer Satisfaction</div></div></div></div><div class=\"absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent\"></div></section><section id=\"services\" class=\"section-padding relative overflow-hidden\"><div class=\"absolute inset-0 pointer-events-none\"><svg class=\"absolute top-0 left-0 w-full h-full opacity-[0.015]\" viewBox=\"0 0 800 600\" preserveAspectRatio=\"none\"><path d=\"M0 300 Q200 100 400 300 T800 250\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"80\" stroke-linecap=\"round\" class=\"text-foreground\"></path></svg></div><div class=\"container mx-auto relative z-10\"><div class=\"text-center mb-12\" style=\"opacity: 1; transform: none;\"><span class=\"inline-block text-xs uppercase tracking-[0.3em] text-primary mb-4 font-medium\">What We Do</span><h2 class=\"font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4\">Bike &amp; Car Service in Bangalore</h2><p class=\"text-muted-foreground max-w-md mx-auto mb-8\">Affordable doorstep bike, car &amp; electric bike repair near HSR Layout, Sarjapur Road &amp; Bommanahalli.</p><div class=\"inline-flex max-w-full flex-wrap items-center justify-center gap-1 glass-card p-1 rounded-2xl sm:rounded-full\"><button class=\"flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-[11px] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm rounded-full font-semibold transition-all duration-300 bg-primary text-primary-foreground shadow-lg shadow-primary/30\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-bike w-4 h-4\"><circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\"></circle><circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\"></circle><circle cx=\"15\" cy=\"5\" r=\"1\"></circle><path d=\"M12 17.5V14l-3-3 4-3 2 3h2\"></path></svg>Bike Services</button><button class=\"flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-[11px] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm rounded-full font-semibold transition-all duration-300 text-muted-foreground hover:text-foreground\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-car w-4 h-4\"><path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"></path><circle cx=\"7\" cy=\"17\" r=\"2\"></circle><path d=\"M9 17h6\"></path><circle cx=\"17\" cy=\"17\" r=\"2\"></circle></svg>Car Services</button><button class=\"flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-[11px] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm rounded-full font-semibold transition-all duration-300 text-muted-foreground hover:text-foreground\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-zap w-4 h-4\"><path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"></path></svg>Electric Bike</button></div></div><div class=\"mb-10\" style=\"opacity: 1;\"><p class=\"text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 font-medium\">Brands We Service in Bangalore</p><div class=\"w-full overflow-hidden py-8 relative\"><div class=\"absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none\"></div><div class=\"absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none\"></div><div class=\"flex animate-marquee gap-12 w-max\"><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/honda-BBDHxr2A.png\" alt=\"Honda bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Honda</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/toyota-UhuC8P3u.png\" alt=\"Toyota bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Toyota</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/hyundai-B_Ja3DYE.png\" alt=\"Hyundai bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Hyundai</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/maruti-CCchmXQP.png\" alt=\"Maruti Suzuki bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Maruti Suzuki</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/tata-B3veCQo6.png\" alt=\"Tata bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Tata</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/mahindra-B8DEqiIy.png\" alt=\"Mahindra bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Mahindra</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/bmw-CmizW9hT.png\" alt=\"BMW bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">BMW</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/mercedes-CUJ0Rugu.png\" alt=\"Mercedes bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Mercedes</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/yamaha-03F6sBId.png\" alt=\"Yamaha bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Yamaha</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/royalenfield-3wl_7RD5.png\" alt=\"Royal Enfield bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Royal Enfield</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/bajaj-zO3WL6v5.png\" alt=\"Bajaj bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Bajaj</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/ktm-Dyok402s.png\" alt=\"KTM bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">KTM</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/kia-BzdY-r3c.png\" alt=\"Kia bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Kia</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/ford-CMweAYQR.png\" alt=\"Ford bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Ford</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/honda-BBDHxr2A.png\" alt=\"Honda bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Honda</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/toyota-UhuC8P3u.png\" alt=\"Toyota bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Toyota</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/hyundai-B_Ja3DYE.png\" alt=\"Hyundai bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Hyundai</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/maruti-CCchmXQP.png\" alt=\"Maruti Suzuki bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Maruti Suzuki</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/tata-B3veCQo6.png\" alt=\"Tata bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Tata</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/mahindra-B8DEqiIy.png\" alt=\"Mahindra bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Mahindra</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/bmw-CmizW9hT.png\" alt=\"BMW bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">BMW</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/mercedes-CUJ0Rugu.png\" alt=\"Mercedes bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Mercedes</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/yamaha-03F6sBId.png\" alt=\"Yamaha bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Yamaha</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/royalenfield-3wl_7RD5.png\" alt=\"Royal Enfield bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Royal Enfield</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/bajaj-zO3WL6v5.png\" alt=\"Bajaj bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Bajaj</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/ktm-Dyok402s.png\" alt=\"KTM bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">KTM</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/kia-BzdY-r3c.png\" alt=\"Kia bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Kia</span></div><div class=\"flex flex-col items-center gap-2 min-w-[100px] group\"><div class=\"w-16 h-16 rounded-xl bg-white/90 dark:bg-white/95 border border-border/30 flex items-center justify-center p-2.5 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-300\"><img src=\"/assets/ford-CMweAYQR.png\" alt=\"Ford bike and car service in Bangalore – Mr Red OSB Service\" class=\"w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300\" loading=\"lazy\" width=\"64\" height=\"64\"></div><span class=\"text-[11px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap\">Ford</span></div></div></div></div><div class=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6\" style=\"opacity: 1; transform: none;\"><div class=\"glass-card-hover p-6 relative overflow-hidden cursor-default group\" style=\"background: radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), hsl(var(--primary) / 0.06), transparent 40%); opacity: 1; transform: none;\"><div class=\"absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none\" style=\"background: radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), hsl(var(--primary) / 0.08), transparent 40%);\"></div><div class=\"w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-wrench w-5 h-5 text-primary\"><path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"></path></svg></div><h3 class=\"font-display text-lg font-semibold text-foreground mb-2\">Engine Repair</h3><p class=\"text-sm text-muted-foreground leading-relaxed\">Complete engine overhaul and repair at your doorstep.</p><div class=\"absolute -top-1 -right-1 w-8 h-8 rounded-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-sm\"></div></div><div class=\"glass-card-hover p-6 relative overflow-hidden cursor-default group\" style=\"background: radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), hsl(var(--primary) / 0.06), transparent 40%); opacity: 1; transform: none;\"><div class=\"absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none\" style=\"background: radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), hsl(var(--primary) / 0.08), transparent 40%);\"></div><div class=\"w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-dot w-5 h-5 text-primary\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"1\"></circle></svg></div><h3 class=\"font-display text-lg font-semibold text-foreground mb-2\">Puncture Repair</h3><p class=\"text-sm text-muted-foreground leading-relaxed\">Quick tyre puncture fix wherever you are.</p><div class=\"absolute -top-1 -right-1 w-8 h-8 rounded-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-sm\"></div></div><div class=\"glass-card-hover p-6 relative overflow-hidden cursor-default group\" style=\"background: radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), hsl(var(--accent) / 0.06), transparent 40%); opacity: 1; transform: none;\"><div class=\"absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none\" style=\"background: radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), hsl(var(--accent) / 0.08), transparent 40%);\"></div><div class=\"w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-battery w-5 h-5 text-accent\"><rect width=\"16\" height=\"10\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"></rect><line x1=\"22\" x2=\"22\" y1=\"11\" y2=\"13\"></line></svg></div><h3 class=\"font-display text-lg font-semibold text-foreground mb-2\">Battery Replacement</h3><p class=\"text-sm text-muted-foreground leading-relaxed\">Dead battery? We bring a fresh one to you.</p><div class=\"absolute -top-1 -right-1 w-8 h-8 rounded-full bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity blur-sm\"></div></div><div class=\"glass-card-hover p-6 relative overflow-hidden cursor-default group\" style=\"background: radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), hsl(var(--accent) / 0.06), transparent 40%); opacity: 1; transform: none;\"><div class=\"absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none\" style=\"background: radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), hsl(var(--accent) / 0.08), transparent 40%);\"></div><div class=\"w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-fuel w-5 h-5 text-accent\"><line x1=\"3\" x2=\"15\" y1=\"22\" y2=\"22\"></line><line x1=\"4\" x2=\"14\" y1=\"9\" y2=\"9\"></line><path d=\"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18\"></path><path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5\"></path></svg></div><h3 class=\"font-display text-lg font-semibold text-foreground mb-2\">Fuel Delivery</h3><p class=\"text-sm text-muted-foreground leading-relaxed\">Ran out of fuel? We deliver to your exact location.</p><div class=\"absolute -top-1 -right-1 w-8 h-8 rounded-full bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity blur-sm\"></div></div><div class=\"glass-card-hover p-6 relative overflow-hidden cursor-default group\" style=\"background: radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), hsl(var(--primary) / 0.06), transparent 40%); opacity: 1; transform: none;\"><div class=\"absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none\" style=\"background: radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), hsl(var(--primary) / 0.08), transparent 40%);\"></div><div class=\"w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-triangle-alert w-5 h-5 text-primary\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path><path d=\"M12 9v4\"></path><path d=\"M12 17h.01\"></path></svg></div><h3 class=\"font-display text-lg font-semibold text-foreground mb-2\">Emergency Breakdown</h3><p class=\"text-sm text-muted-foreground leading-relaxed\">24/7 emergency breakdown assistance on any road.</p><div class=\"absolute -top-1 -right-1 w-8 h-8 rounded-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-sm\"></div></div></div></div></section><section class=\"section-padding relative overflow-hidden\"><div class=\"container mx-auto\"><div class=\"text-center mb-16\" style=\"opacity: 1; transform: none;\"><span class=\"inline-block text-xs uppercase tracking-[0.3em] text-primary mb-4 font-medium\">Interactive Explore</span><h2 class=\"font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4\">Explore Our Service Areas</h2><p class=\"text-muted-foreground max-w-lg mx-auto\">Hover over the vehicles to discover the services we offer. Move your mouse for a 3D perspective effect.</p></div><div class=\"grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto\"><div class=\"relative glass-card p-8 cursor-pointer overflow-hidden group\" style=\"perspective: 1000px; transform-style: preserve-3d; opacity: 1; transform: none;\"><div class=\"absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-lg\" style=\"background: radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.1), transparent 60%);\"></div><div class=\"transition-transform duration-200 ease-out\" style=\"transform: rotateX(0deg) rotateY(0deg); transform-style: preserve-3d;\"><h3 class=\"font-display text-2xl font-bold text-foreground mb-2 text-center\">Bike Services</h3><p class=\"text-sm text-muted-foreground text-center mb-8\">Interactive — move your mouse around</p><div class=\"relative mx-auto\" style=\"max-width: 280px;\"><svg viewBox=\"0 0 200 110\" fill=\"none\" class=\"w-full text-accent drop-shadow-[0_0_20px_hsl(var(--accent)/0.3)]\"><circle cx=\"40\" cy=\"85\" r=\"20\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"40\" cy=\"85\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1\" fill=\"none\"></circle><circle cx=\"40\" cy=\"85\" r=\"3\" fill=\"currentColor\" fill-opacity=\"0.3\"></circle><circle cx=\"160\" cy=\"85\" r=\"20\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"160\" cy=\"85\" r=\"10\" stroke=\"currentColor\" stroke-width=\"1\" fill=\"none\"></circle><circle cx=\"160\" cy=\"85\" r=\"3\" fill=\"currentColor\" fill-opacity=\"0.3\"></circle><line x1=\"40\" y1=\"85\" x2=\"58\" y2=\"85\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"40\" y1=\"85\" x2=\"52.72792206135786\" y2=\"97.72792206135786\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"40\" y1=\"85\" x2=\"40\" y2=\"103\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"40\" y1=\"85\" x2=\"27.272077938642145\" y2=\"97.72792206135786\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"160\" y1=\"85\" x2=\"178\" y2=\"85\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"160\" y1=\"85\" x2=\"172.72792206135784\" y2=\"97.72792206135786\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"160\" y1=\"85\" x2=\"160\" y2=\"103\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><line x1=\"160\" y1=\"85\" x2=\"147.27207793864216\" y2=\"97.72792206135786\" stroke=\"currentColor\" stroke-width=\"0.5\" opacity=\"0.3\"></line><path d=\"M40 85 L70 45 L110 40 L140 55 L160 85\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"></path><path d=\"M70 45 L90 85\" stroke=\"currentColor\" stroke-width=\"2\"></path><path d=\"M72 42 Q90 30, 112 38 L108 48 Q88 38, 72 48 Z\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.1\"></path><path d=\"M108 38 Q120 32, 138 40 L135 45 Q118 38, 110 44 Z\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.08\"></path><path d=\"M68 42 L58 25 M58 25 L48 20 M58 25 L68 20\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"></path><path d=\"M140 60 L165 65 L170 70 L160 72\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></path><rect x=\"80\" y=\"55\" width=\"25\" height=\"20\" rx=\"3\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.06\"></rect><circle cx=\"55\" cy=\"30\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.15\"></circle><path d=\"M25 72 Q40 60, 55 72\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></path></svg><div class=\"absolute top-[25%] left-[30%] z-10\" style=\"transform: none;\"><div class=\"relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-primary/10\"><div class=\"absolute inset-0 rounded-full animate-pulse-ring bg-primary/20\"></div><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-wrench w-4 h-4 transition-colors text-muted-foreground\"><path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"></path></svg></div></div><div class=\"absolute top-[40%] left-[65%] z-10\" style=\"transform: none;\"><div class=\"relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-primary/10\"><div class=\"absolute inset-0 rounded-full animate-pulse-ring bg-primary/20\"></div><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-battery w-4 h-4 transition-colors text-muted-foreground\"><rect width=\"16\" height=\"10\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"></rect><line x1=\"22\" x2=\"22\" y1=\"11\" y2=\"13\"></line></svg></div></div><div class=\"absolute top-[70%] left-[20%] z-10\" style=\"transform: none;\"><div class=\"relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-primary/10\"><div class=\"absolute inset-0 rounded-full animate-pulse-ring bg-primary/20\"></div><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-dot w-4 h-4 transition-colors text-muted-foreground\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"1\"></circle></svg></div></div></div></div></div><div class=\"relative glass-card p-8 cursor-pointer overflow-hidden group\" style=\"perspective: 1000px; transform-style: preserve-3d; opacity: 1; transform: none;\"><div class=\"absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-lg\" style=\"background: radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.1), transparent 60%);\"></div><div class=\"transition-transform duration-200 ease-out\" style=\"transform: rotateX(0deg) rotateY(0deg); transform-style: preserve-3d;\"><h3 class=\"font-display text-2xl font-bold text-foreground mb-2 text-center\">Car Services</h3><p class=\"text-sm text-muted-foreground text-center mb-8\">Hover over service areas to explore</p><div class=\"relative mx-auto\" style=\"max-width: 320px;\"><svg viewBox=\"0 0 240 100\" fill=\"none\" class=\"w-full text-primary drop-shadow-[0_0_20px_hsl(var(--primary)/0.3)]\"><circle cx=\"55\" cy=\"78\" r=\"16\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"55\" cy=\"78\" r=\"8\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></circle><circle cx=\"185\" cy=\"78\" r=\"16\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.05\"></circle><circle cx=\"185\" cy=\"78\" r=\"8\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"none\"></circle><path d=\"M30 62 L60 25 Q65 20, 75 20 L165 20 Q175 20, 180 25 L210 62 L220 62 Q225 62, 225 67 L225 72 Q225 77, 220 77 L20 77 Q15 77, 15 72 L15 67 Q15 62, 20 62 Z\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"currentColor\" fill-opacity=\"0.08\"></path><path d=\"M65 58 L85 28 L155 28 L175 58 Z\" stroke=\"currentColor\" stroke-width=\"1\" fill=\"currentColor\" fill-opacity=\"0.04\"></path><line x1=\"120\" y1=\"28\" x2=\"120\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.5\"></line><rect x=\"208\" y=\"50\" width=\"14\" height=\"8\" rx=\"2\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.15\"></rect><rect x=\"18\" y=\"50\" width=\"14\" height=\"8\" rx=\"2\" stroke=\"currentColor\" stroke-width=\"1.5\" fill=\"currentColor\" fill-opacity=\"0.15\"></rect><line x1=\"105\" y1=\"48\" x2=\"118\" y2=\"48\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"></line><line x1=\"210\" y1=\"64\" x2=\"210\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.3\"></line><line x1=\"214\" y1=\"64\" x2=\"214\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.3\"></line><line x1=\"218\" y1=\"64\" x2=\"218\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.3\"></line></svg><div class=\"absolute top-[60%] left-[75%] z-10\" style=\"transform: none;\"><div class=\"relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-primary/10\"><div class=\"absolute inset-0 rounded-full animate-pulse-ring bg-primary/20\"></div><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-fuel w-4 h-4 transition-colors text-muted-foreground\"><line x1=\"3\" x2=\"15\" y1=\"22\" y2=\"22\"></line><line x1=\"4\" x2=\"14\" y1=\"9\" y2=\"9\"></line><path d=\"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18\"></path><path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5\"></path></svg></div></div><div class=\"absolute top-[15%] left-[55%] z-10\" style=\"transform: none;\"><div class=\"relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-primary/10\"><div class=\"absolute inset-0 rounded-full animate-pulse-ring bg-primary/20\"></div><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-triangle-alert w-4 h-4 transition-colors text-muted-foreground\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path><path d=\"M12 9v4\"></path><path d=\"M12 17h.01\"></path></svg></div></div><div class=\"absolute top-[55%] left-[45%] z-10\" style=\"transform: none;\"><div class=\"relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-primary/10\"><div class=\"absolute inset-0 rounded-full animate-pulse-ring bg-primary/20\"></div><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-cog w-4 h-4 transition-colors text-muted-foreground\"><path d=\"M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z\"></path><path d=\"M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z\"></path><path d=\"M12 2v2\"></path><path d=\"M12 22v-2\"></path><path d=\"m17 20.66-1-1.73\"></path><path d=\"M11 10.27 7 3.34\"></path><path d=\"m20.66 17-1.73-1\"></path><path d=\"m3.34 7 1.73 1\"></path><path d=\"M14 12h8\"></path><path d=\"M2 12h2\"></path><path d=\"m20.66 7-1.73 1\"></path><path d=\"m3.34 17 1.73-1\"></path><path d=\"m17 3.34-1 1.73\"></path><path d=\"m11 13.73-4 6.93\"></path></svg></div></div></div></div></div></div></div></section><section id=\"how-it-works\" class=\"section-padding relative overflow-hidden\"><div class=\"absolute inset-0 pointer-events-none\"><svg class=\"absolute w-full h-full opacity-[0.03]\" viewBox=\"0 0 1200 400\" preserveAspectRatio=\"none\"><path d=\"M-50 200 Q150 100 300 200 T600 180 T900 220 T1250 200\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"60\" stroke-linecap=\"round\" class=\"text-foreground\" pathLength=\"1\" stroke-dashoffset=\"0px\" stroke-dasharray=\"1px 1px\"></path><path d=\"M-50 200 Q150 100 300 200 T600 180 T900 220 T1250 200\" stroke=\"hsl(var(--primary))\" fill=\"none\" stroke-width=\"2\" stroke-dasharray=\"0.8473053829220589px 1px\" opacity=\"0.2541916148766177\" pathLength=\"1\" stroke-dashoffset=\"0px\"></path></svg></div><div class=\"container mx-auto relative z-10\"><div class=\"text-center mb-16\" style=\"opacity: 1; transform: none;\"><span class=\"inline-block text-xs uppercase tracking-[0.3em] text-accent mb-4 font-medium\" style=\"opacity: 1; transform: none;\">Simple Process</span><h2 class=\"font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4\">How Doorstep Service Works</h2><p class=\"text-muted-foreground max-w-md mx-auto\">Book a mechanic near you in Bangalore — three simple steps.</p></div><div class=\"relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-0\"><div class=\"hidden md:block absolute top-1/2 left-[15%] right-[15%] h-[2px] bg-border/30 rounded-full\"><div class=\"h-full rounded-full\" style=\"background: linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary))); width: 100%;\"></div></div><div class=\"md:hidden absolute top-10 bottom-10 left-7 w-[2px] bg-border/30\"><div class=\"w-full\" style=\"background: linear-gradient(180deg, hsl(var(--primary)), hsl(var(--accent))); height: 0%;\"></div></div><div class=\"flex-1 flex flex-col md:items-center md:text-center px-4 relative z-10 pl-16 md:pl-4\" style=\"opacity: 1; transform: none;\"><div class=\"w-14 h-14 rounded-2xl flex items-center justify-center mb-5 absolute md:relative left-0 md:left-auto bg-primary/10\" style=\"box-shadow: 0 0 24px -8px hsl(var(--primary) / 0.3);\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-smartphone w-6 h-6 text-primary\"><rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"></rect><path d=\"M12 18h.01\"></path></svg></div><span class=\"text-xs mb-2 uppercase tracking-widest font-medium text-primary/60\">Step 1</span><h3 class=\"font-display text-lg font-semibold text-foreground mb-2\">Book Service Online</h3><p class=\"text-sm text-muted-foreground max-w-[240px]\">Select your vehicle type and describe the issue in seconds.</p></div><div class=\"flex-1 flex flex-col md:items-center md:text-center px-4 relative z-10 pl-16 md:pl-4\" style=\"opacity: 1; transform: none;\"><div class=\"w-14 h-14 rounded-2xl flex items-center justify-center mb-5 absolute md:relative left-0 md:left-auto bg-accent/10\" style=\"box-shadow: 0 0 24px -8px hsl(var(--accent) / 0.3);\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-6 h-6 text-accent\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg></div><span class=\"text-xs mb-2 uppercase tracking-widest font-medium text-accent/60\">Step 2</span><h3 class=\"font-display text-lg font-semibold text-foreground mb-2\">Mechanic Travels To You</h3><p class=\"text-sm text-muted-foreground max-w-[240px]\">A certified mechanic is dispatched to your exact location.</p></div><div class=\"flex-1 flex flex-col md:items-center md:text-center px-4 relative z-10 pl-16 md:pl-4\" style=\"opacity: 1; transform: none;\"><div class=\"w-14 h-14 rounded-2xl flex items-center justify-center mb-5 absolute md:relative left-0 md:left-auto bg-primary/10\" style=\"box-shadow: 0 0 24px -8px hsl(var(--primary) / 0.3);\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-wrench w-6 h-6 text-primary\"><path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"></path></svg></div><span class=\"text-xs mb-2 uppercase tracking-widest font-medium text-primary/60\">Step 3</span><h3 class=\"font-display text-lg font-semibold text-foreground mb-2\">Vehicle Fixed On The Spot</h3><p class=\"text-sm text-muted-foreground max-w-[240px]\">Expert repair at your doorstep — no towing needed.</p></div></div></div></section><section class=\"relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden\"><div class=\"absolute inset-0 pointer-events-none\"><div class=\"absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.08]\" style=\"background: radial-gradient(circle, hsl(var(--destructive)), transparent 60%); animation: 3s ease-in-out 0s infinite normal none running pulse-ring;\"></div></div><div class=\"absolute top-0 left-0 right-0 h-2 overflow-hidden\"><div class=\"h-full w-[200%]\" style=\"background: repeating-linear-gradient(135deg, hsl(var(--accent)) 0, hsl(var(--accent)) 10px, transparent 10px, transparent 20px); animation: 1s linear 0s infinite normal none running road-dash;\"></div></div><div class=\"container mx-auto relative z-10 max-w-3xl text-center\"><div class=\"mb-6\" style=\"opacity: 1; transform: none;\"><div class=\"w-20 h-20 rounded-full bg-destructive/15 flex items-center justify-center mx-auto mb-6 relative\"><div class=\"absolute inset-0 rounded-full bg-destructive/10 animate-pulse-ring\"></div><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-triangle-alert w-10 h-10 text-destructive\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path><path d=\"M12 9v4\"></path><path d=\"M12 17h.01\"></path></svg></div></div><h2 class=\"font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4\" style=\"opacity: 1; transform: none;\">Stuck on the Road in Bangalore?</h2><p class=\"text-lg text-muted-foreground mb-10 max-w-xl mx-auto\" style=\"opacity: 1; transform: none;\">Don't worry — Mr Red OSB Service provides 24/7 emergency roadside assistance for bikes, cars &amp; electric bikes near HSR Layout, Sarjapur Road &amp; Bommanahalli. Our mobile mechanics reach you fast.</p><div class=\"flex flex-col sm:flex-row items-center justify-center gap-4\" style=\"opacity: 1; transform: none;\"><button class=\"relative group bg-destructive text-destructive-foreground px-8 py-4 rounded-full text-base font-bold transition-all hover:scale-[1.03] active:scale-[0.97] shadow-lg shadow-destructive/30\"><span class=\"relative z-10 flex items-center gap-2\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-triangle-alert w-5 h-5\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path><path d=\"M12 9v4\"></path><path d=\"M12 17h.01\"></path></svg>Get Help Now</span><div class=\"absolute inset-0 rounded-full bg-destructive opacity-0 group-hover:opacity-100 blur-xl transition-opacity\"></div></button><a href=\"tel:+919886919869\" class=\"flex items-center gap-2 glass-card px-6 py-4 rounded-full text-foreground font-medium hover:scale-[1.02] transition-transform\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-phone w-5 h-5 text-primary\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"></path></svg>Call Now</a><a href=\"https://wa.me/919886919869?text=Emergency!%20I%20need%20roadside%20assistance\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"flex items-center gap-2 glass-card px-6 py-4 rounded-full text-foreground font-medium hover:scale-[1.02] transition-transform\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-message-circle w-5 h-5 text-[#25D366]\"><path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"></path></svg>WhatsApp</a></div><div class=\"mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground\" style=\"opacity: 1;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-navigation w-4 h-4\"><polygon points=\"3 11 22 2 13 21 11 13 3 11\"></polygon></svg><span>Share your location for fastest response</span></div></div><div class=\"absolute bottom-0 left-0 right-0 h-2 overflow-hidden\"><div class=\"h-full w-[200%]\" style=\"background: repeating-linear-gradient(135deg, hsl(var(--accent)) 0, hsl(var(--accent)) 10px, transparent 10px, transparent 20px); animation: 1s linear 0s infinite normal none running road-dash;\"></div></div></section><section id=\"book-now\" class=\"section-padding relative overflow-hidden\"><div class=\"absolute w-1.5 h-1.5 rounded-full bg-primary/40\" style=\"left: 10%; top: 20%; opacity: 0.2; transform: translateY(-19.7839px) scale(1.19568) translateZ(0px);\"></div><div class=\"absolute w-1.5 h-1.5 rounded-full bg-primary/40\" style=\"left: 85%; top: 15%; opacity: 0.2; transform: translateY(-17.2348px) scale(1.1447) translateZ(0px);\"></div><div class=\"absolute w-1.5 h-1.5 rounded-full bg-primary/40\" style=\"left: 20%; top: 70%; opacity: 0.2; transform: translateY(-6.88986px) scale(0.937797) translateZ(0px);\"></div><div class=\"absolute w-1.5 h-1.5 rounded-full bg-primary/40\" style=\"left: 75%; top: 80%; opacity: 0.2; transform: translateY(-0.216105px) scale(0.804322) translateZ(0px);\"></div><div class=\"absolute w-1.5 h-1.5 rounded-full bg-primary/40\" style=\"left: 50%; top: 10%; opacity: 0.2; transform: translateY(-2.76516px) scale(0.855303) translateZ(0px);\"></div><div class=\"absolute w-1.5 h-1.5 rounded-full bg-primary/40\" style=\"left: 90%; top: 50%; opacity: 0.2; transform: translateY(-11.4239px) scale(1.02848) translateZ(0px);\"></div><div class=\"absolute w-1.5 h-1.5 rounded-full bg-primary/40\" style=\"left: 5%; top: 45%; opacity: 0.2; transform: translateY(-3.13049px) scale(0.86261) translateZ(0px);\"></div><div class=\"container mx-auto max-w-2xl relative\"><div class=\"absolute -inset-8 sm:-inset-12 z-0\"><div class=\"absolute inset-0 overflow-hidden rounded-3xl pointer-events-none\"><img src=\"/assets/slide2-CiBfTU9h.jpg\" alt=\"\" class=\"absolute inset-0 h-full w-full object-cover brightness-110 saturate-110\" style=\"opacity: 0.25; transform: none;\"><div class=\"absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/15\"></div><div class=\"absolute inset-0 bg-gradient-to-t from-background/80 via-background/50 to-transparent\"></div></div></div><div class=\"text-center mb-10 relative z-10\" style=\"opacity: 1; transform: none;\"><div class=\"inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5\" style=\"box-shadow: 0 0 2.89215px hsl(var(--primary)/0.02169);\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-sparkles w-4 h-4 text-primary\"><path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"></path><path d=\"M20 3v4\"></path><path d=\"M22 5h-4\"></path><path d=\"M4 17v2\"></path><path d=\"M5 18H3\"></path></svg><span class=\"text-xs font-medium text-primary tracking-wide uppercase\">Quick Booking</span></div><h2 class=\"font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4\"><span class=\"bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer\">Book a Mechanic</span></h2><p class=\"text-muted-foreground\">Choose a service and send your request in the booking portal.</p></div><div class=\"relative z-10\" style=\"perspective: 1200px; transform-style: preserve-3d;\"><div class=\"glass-card rounded-2xl p-6 text-center\"><a class=\"inline-block rounded-full bg-primary px-6 py-3 font-semibold text-white\" href=\"/portal/dashboard/book\">Continue to online booking</a></div></div><div class=\"text-center mt-6 relative z-10\" style=\"opacity: 1;\"><a href=\"https://maps.app.goo.gl/QJCsnfeVUYQs7RYR9\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-navigation w-4 h-4 group-hover:text-primary transition-colors\"><polygon points=\"3 11 22 2 13 21 11 13 3 11\"></polygon></svg>Visit our shop location<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-external-link w-3 h-3 opacity-50\"><path d=\"M15 3h6v6\"></path><path d=\"M10 14 21 3\"></path><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"></path></svg></a></div></div></section><section class=\"section-padding relative overflow-hidden\"><div class=\"container mx-auto relative z-10 max-w-4xl text-center\"><div style=\"opacity: 1; transform: none;\"><span class=\"inline-block text-xs uppercase tracking-[0.3em] text-accent mb-4 font-medium\">Service Coverage</span><h2 class=\"font-display text-3xl sm:text-4xl font-bold text-foreground mb-4\">Areas We Serve in Bangalore</h2><p class=\"text-muted-foreground max-w-lg mx-auto mb-10\">Mr Red OSB Service provides fast doorstep bike &amp; car repair within a 5–10 km radius across Bangalore.</p></div><div class=\"flex flex-wrap justify-center gap-3 mb-8\"><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>HSR Layout</span><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>Sarjapur Road</span><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>Bommanahalli</span><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>Koramangala</span><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>BTM Layout</span><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>Electronic City</span><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>Marathahalli</span><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>Whitefield</span><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>JP Nagar</span><span class=\"inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card text-sm text-foreground font-medium border border-border/30 hover:border-primary/40 transition-colors\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-3.5 h-3.5 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>Jayanagar</span></div><div class=\"rounded-2xl overflow-hidden border border-border/30 shadow-lg\" style=\"opacity: 1;\"><iframe src=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.0!2d77.6446!3d12.9121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzQzLjYiTiA3N8KwMzgnNDAuNiJF!5e0!3m2!1sen!2sin!4v1\" width=\"100%\" height=\"300\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"no-referrer-when-downgrade\" title=\"Mr Red OSB Service location near HSR Layout Bangalore\" style=\"border: 0px;\"></iframe></div></div></section><section id=\"faq\" class=\"section-padding relative overflow-hidden\"><div class=\"container mx-auto relative z-10 max-w-3xl\"><div class=\"text-center mb-12\" style=\"opacity: 1; transform: none;\"><span class=\"inline-block text-xs uppercase tracking-[0.3em] text-primary mb-4 font-medium\">Got Questions?</span><h2 class=\"font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4\">Frequently Asked Questions</h2><p class=\"text-muted-foreground max-w-md mx-auto\">Everything you need to know about bike &amp; car service in Bangalore by Mr Red OSB Service.</p></div><div class=\"space-y-3\"><div class=\"glass-card overflow-hidden\" style=\"opacity: 1; transform: none;\"><button class=\"w-full flex items-center justify-between p-5 text-left\"><span class=\"font-display text-sm sm:text-base font-semibold text-foreground pr-4\">Which is the best bike service near me in Bangalore?</span><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-down w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300\"><path d=\"m6 9 6 6 6-6\"></path></svg></button><div class=\"overflow-hidden\" style=\"height: 0px; opacity: 1;\"><p class=\"px-5 pb-5 text-sm text-muted-foreground leading-relaxed\">Mr Red OSB Service is one of the top-rated bike service centers in Bangalore, located near HSR Layout. We offer doorstep bike repair, emergency breakdown assistance, and same-day service across Sarjapur Road, Bommanahalli, Koramangala, BTM Layout, and Electronic City.</p></div></div><div class=\"glass-card overflow-hidden\" style=\"opacity: 1; transform: none;\"><button class=\"w-full flex items-center justify-between p-5 text-left\"><span class=\"font-display text-sm sm:text-base font-semibold text-foreground pr-4\">Where is Mr Red OSB Service located?</span><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-down w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300\"><path d=\"m6 9 6 6 6-6\"></path></svg></button><div class=\"overflow-hidden\" style=\"height: 0px; opacity: 1;\"><p class=\"px-5 pb-5 text-sm text-muted-foreground leading-relaxed\">We are located near HSR Layout, Bangalore. Mr Red OSB Service serves customers within a 5–10 km radius including HSR Layout, Sarjapur Road, Bommanahalli, Koramangala, BTM Layout, and Electronic City.</p></div></div><div class=\"glass-card overflow-hidden\" style=\"opacity: 1; transform: none;\"><button class=\"w-full flex items-center justify-between p-5 text-left\"><span class=\"font-display text-sm sm:text-base font-semibold text-foreground pr-4\">How much does bike service cost in Bangalore?</span><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-down w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300\"><path d=\"m6 9 6 6 6-6\"></path></svg></button><div class=\"overflow-hidden\" style=\"height: 0px; opacity: 1;\"><p class=\"px-5 pb-5 text-sm text-muted-foreground leading-relaxed\">Bike service at Mr Red OSB Service starts at very affordable rates. We offer competitive pricing for basic servicing, puncture repair, battery replacement, engine diagnostics, and more. Contact us for a free estimate!</p></div></div><div class=\"glass-card overflow-hidden\" style=\"opacity: 1; transform: none;\"><button class=\"w-full flex items-center justify-between p-5 text-left\"><span class=\"font-display text-sm sm:text-base font-semibold text-foreground pr-4\">Do you provide same-day car service?</span><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-down w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300\"><path d=\"m6 9 6 6 6-6\"></path></svg></button><div class=\"overflow-hidden\" style=\"height: 0px; opacity: 1;\"><p class=\"px-5 pb-5 text-sm text-muted-foreground leading-relaxed\">Yes! Mr Red OSB Service provides same-day car and bike service in Bangalore. Our mobile mechanics can reach your location within 30 minutes for emergency repairs near HSR Layout, Sarjapur Road, and Bommanahalli.</p></div></div><div class=\"glass-card overflow-hidden\" style=\"opacity: 1; transform: none;\"><button class=\"w-full flex items-center justify-between p-5 text-left\"><span class=\"font-display text-sm sm:text-base font-semibold text-foreground pr-4\">What areas do you serve in Bangalore?</span><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-down w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300\"><path d=\"m6 9 6 6 6-6\"></path></svg></button><div class=\"overflow-hidden\" style=\"height: 0px; opacity: 1;\"><p class=\"px-5 pb-5 text-sm text-muted-foreground leading-relaxed\">We serve HSR Layout, Sarjapur Road, Bommanahalli, Koramangala, BTM Layout, Electronic City, Marathahalli, Whitefield, and surrounding areas within a 5–10 km radius. Our roadside assistance covers all major roads in Bangalore.</p></div></div><div class=\"glass-card overflow-hidden\" style=\"opacity: 1; transform: none;\"><button class=\"w-full flex items-center justify-between p-5 text-left\"><span class=\"font-display text-sm sm:text-base font-semibold text-foreground pr-4\">Do you offer doorstep bike and car repair?</span><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-down w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300\"><path d=\"m6 9 6 6 6-6\"></path></svg></button><div class=\"overflow-hidden\" style=\"height: 0px; opacity: 1;\"><p class=\"px-5 pb-5 text-sm text-muted-foreground leading-relaxed\">Absolutely! Mr Red OSB Service specializes in doorstep bike and car repair in Bangalore. Our trained mechanics come to your location with all necessary tools and parts — no need to visit a workshop.</p></div></div></div></div></section><footer class=\"border-t border-border/30 py-16 px-4 sm:px-6 lg:px-8\"><div class=\"container mx-auto\"><div class=\"grid grid-cols-1 md:grid-cols-4 gap-10\"><div class=\"md:col-span-2\"><a href=\"/\" class=\"flex items-center gap-3 mb-4\"><img src=\"/assets/mr-red-logo-transparent-DHgOgy7X.png\" alt=\"Mr Red OSB Service\" class=\"brand-logo h-auto w-full max-w-[12rem]\"></a><p class=\"text-sm text-muted-foreground max-w-sm leading-relaxed mb-6\">Mr Red OSB Service — Bangalore's trusted doorstep bike, car &amp; electric bike repair center near HSR Layout, Sarjapur Road &amp; Bommanahalli. Available 24/7 for emergency roadside assistance &amp; EV battery service. We serve customers within a 5–10 km radius in Bangalore.</p><div class=\"flex items-center gap-3 flex-wrap\"><a href=\"tel:+919886919869\" class=\"flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium hover:bg-accent/20 transition-colors\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-phone w-4 h-4\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"></path></svg>+91 98869 19869</a><a href=\"https://www.instagram.com/mrredosbservice?igsh=eGkxczltc3NxOGh5&amp;utm_source=qr\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"flex items-center gap-2 bg-pink-500/10 text-pink-400 px-4 py-2 rounded-full text-sm font-medium hover:bg-pink-500/20 transition-colors\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-instagram w-4 h-4\"><rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" rx=\"5\" ry=\"5\"></rect><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\"></path><line x1=\"17.5\" x2=\"17.51\" y1=\"6.5\" y2=\"6.5\"></line></svg>Instagram</a><a href=\"https://www.facebook.com/share/17sUH3wmx5/?mibextid=wwXIfr\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"flex items-center gap-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-500/20 transition-colors\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-facebook w-4 h-4\"><path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z\"></path></svg>Facebook</a></div></div><div><h4 class=\"font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider\">Services</h4><ul class=\"space-y-2 text-sm text-muted-foreground\"><li>Roadside Assistance</li><li>Car Repair</li><li>Bike Repair</li><li>Electric Bike Service</li><li>EV Battery &amp; Motor Service</li><li>Battery Jump Start</li><li>Engine Diagnosis</li></ul></div><div><h4 class=\"font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider\">Contact</h4><ul class=\"space-y-3 text-sm text-muted-foreground\"><li class=\"flex items-center gap-2\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-mail w-4 h-4 text-primary\"><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"></rect><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"></path></svg>mrredosbservice@gmail.com</li><li class=\"flex items-center gap-2\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-phone w-4 h-4 text-primary\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"></path></svg>+91 98869 19869</li><li><a href=\"https://maps.app.goo.gl/QJCsnfeVUYQs7RYR9\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"flex items-center gap-2 hover:text-primary transition-colors\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-4 h-4 text-primary\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>View Shop on Map</a></li></ul></div></div><div class=\"mt-12 pt-6 border-t border-border/20 flex flex-col sm:flex-row items-center justify-between gap-4\"><p class=\"text-xs text-muted-foreground\">© 2026 Mr Red OSB Service. All rights reserved.</p><div class=\"flex items-center gap-4 text-xs text-muted-foreground\"><span>Privacy Policy</span><span>Terms of Service</span></div></div></div></footer><a href=\"https://wa.me/919886919869?text=Hi%2C%20I%20need%20vehicle%20repair%20assistance\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg shadow-[#25D366]/30 hover:scale-105 active:scale-95 transition-transform\" aria-label=\"Chat on WhatsApp\" style=\"opacity: 1; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-message-circle w-5 h-5\"><path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"></path></svg><span class=\"text-sm font-semibold hidden sm:inline\">Chat with Us</span></a><div class=\"fixed bottom-24 right-6 z-50 flex flex-col gap-3\" style=\"opacity: 1; transform: none;\"><button class=\"w-12 h-12 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-110 active:scale-95 transition-transform\" aria-label=\"Share location\" title=\"Share your location\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin w-5 h-5\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg></button><a href=\"tel:+919886919869\" class=\"w-12 h-12 rounded-full bg-accent/90 text-accent-foreground flex items-center justify-center shadow-lg shadow-accent/30 hover:scale-110 active:scale-95 transition-transform\" aria-label=\"Call now\" title=\"Call now\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-phone w-5 h-5\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"></path></svg></a></div></div>";
const HERO_SLIDES_DESKTOP = ['/assets/slide1.jpg', '/assets/slide2.jpg', '/assets/slide3.jpg'];
const HERO_SLIDES_MOBILE = ['/assets/slide1-mobile.jpg', '/assets/slide2-mobile.jpg', '/assets/slide3-mobile.jpg'];

const VEHICLE_SECTION_STATE: Record<'bike' | 'car' | 'ev', {
  bgDesktop: string;
  bgMobile: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  brandsLabel: string;
  brands: Array<{ name: string; logo: string }>;
  cards: Array<{ title: string; desc: string }>;
}> = {
  bike: {
    bgDesktop: '/assets/bg-bike-bay.jpg',
    bgMobile: '/assets/bg-bike-bay-mobile.jpg',
    eyebrow: 'TWO-WHEELER & SUPERBIKE BAY',
    heading: 'Doorstep Bike & Motorcycle Service in Bangalore',
    subheading: 'Certified motorcycle mechanics for periodic oil service, clutch overhaul, chain care & 24/7 puncture rescue near HSR Layout & Sarjapur Road.',
    brandsLabel: 'TWO-WHEELER BRANDS WE SERVICE IN BANGALORE',
    brands: [
      { name: 'Royal Enfield', logo: '/assets/royalenfield.png' },
      { name: 'Yamaha', logo: '/assets/yamaha.png' },
      { name: 'KTM', logo: '/assets/ktm.png' },
      { name: 'Bajaj', logo: '/assets/bajaj.png' },
      { name: 'Honda', logo: '/assets/honda.png' },
      { name: 'TVS', logo: '/assets/tvs.svg' },
      { name: 'Hero', logo: '/assets/hero.svg' }
    ],
    cards: [
      { title: 'Bike Engine & Clutch Repair', desc: 'Complete motorcycle engine tuning, clutch plate overhaul & synthetic oil change at your doorstep.' },
      { title: 'Two-Wheeler Puncture Fix', desc: 'Quick tubeless mushroom-plug puncture repair for bikes & scooters anywhere in Bangalore.' },
      { title: '12V Bike Battery Replacement', desc: 'Dead bike battery? Instant jumpstart, stator coil test & fresh battery installation.' },
      { title: 'Fuel Delivery & Chain Care', desc: 'Out of petrol or loose drive chain? Fast doorstep fuel delivery & laser chain alignment.' },
      { title: '24/7 Bike Breakdown SOS', desc: '30-minute roadside rescue for Royal Enfield, Yamaha, KTM, Bajaj, Honda & TVS bikes.' }
    ]
  },
  car: {
    bgDesktop: '/assets/bg-car-bay.jpg',
    bgMobile: '/assets/bg-car-bay-mobile.jpg',
    eyebrow: 'FOUR-WHEELER MOBILE WORKSHOP',
    heading: 'Multi-Brand Car Service & OBD-II Diagnostics in Bangalore',
    subheading: 'Transparent doorstep car maintenance, computerized ECU scanning, AC gas recharge, brake pad replacement & 24/7 battery jumpstart.',
    brandsLabel: 'CAR & SUV BRANDS WE SERVICE IN BANGALORE',
    brands: [
      { name: 'Toyota', logo: '/assets/toyota.png' },
      { name: 'Hyundai', logo: '/assets/hyundai.png' },
      { name: 'Maruti Suzuki', logo: '/assets/maruti.png' },
      { name: 'Tata', logo: '/assets/tata.png' },
      { name: 'Mahindra', logo: '/assets/mahindra.png' },
      { name: 'BMW', logo: '/assets/bmw.png' },
      { name: 'Mercedes', logo: '/assets/mercedes.png' },
      { name: 'Kia', logo: '/assets/kia.png' },
      { name: 'Ford', logo: '/assets/ford.png' },
      { name: 'Honda Cars', logo: '/assets/honda.png' }
    ],
    cards: [
      { title: 'Car OBD-II & Periodic Service', desc: 'Computerized car ECU fault scan, synthetic oil change & 50-point inspection at home.' },
      { title: 'Car Tyre & Stepney Change', desc: 'On-spot car tubeless puncture fix, digital inflation & hydraulic jack spare wheel swap.' },
      { title: 'Car Battery Jumpstart & Swap', desc: 'Surge-safe 12V booster jumpstart & doorstep Amaron/Exide battery replacement.' },
      { title: 'Car AC, Brakes & Clutch Bay', desc: 'Car AC gas recharge, brake pad/rotor replacement & clutch cylinder hydraulic bleeding.' },
      { title: '24/7 Car Roadside Recovery', desc: 'Immediate mobile mechanic dispatch for Toyota, Hyundai, Maruti, Tata, Mahindra & BMW.' }
    ]
  },
  ev: {
    bgDesktop: '/assets/bg-ev-scooter.jpg',
    bgMobile: '/assets/bg-ev-scooter-mobile.jpg',
    eyebrow: 'HIGH-VOLTAGE ELECTRIC SCOOTER LAB',
    heading: 'Electric Bike & Scooter Service in Bangalore',
    subheading: 'Specialized doorstep EV diagnostics for BLDC hub motors, lithium BMS packs, charging port locks, belt drives & 12V auxiliary resets.',
    brandsLabel: 'ELECTRIC SCOOTER & EV BRANDS WE SERVICE IN BANGALORE',
    brands: [
      { name: 'Ola Electric', logo: '/assets/ola.svg' },
      { name: 'Ather Energy', logo: '/assets/ather.svg' },
      { name: 'TVS iQube', logo: '/assets/tvs.svg' },
      { name: 'Bajaj Chetak', logo: '/assets/bajaj.png' },
      { name: 'Hero Vida', logo: '/assets/hero.svg' },
      { name: 'Yamaha EV', logo: '/assets/yamaha.png' },
      { name: 'Honda EV', logo: '/assets/honda.png' }
    ],
    cards: [
      { title: 'BLDC Hub & Mid-Drive Motor', desc: 'Hall-sensor calibration, belt drive tensioning & rotor bearing service for EV scooters.' },
      { title: 'EV Low-Drag Tyre Puncture', desc: 'Safe hub-motor wheel handling & on-spot tubeless puncture repair for Ola, Ather & iQube.' },
      { title: 'HV Lithium BMS & 12V Aux', desc: 'High-voltage BMS thermal check & deep-discharged 12V auxiliary battery wake-up.' },
      { title: 'Charger Lock & Throttle Fix', desc: 'Stuck charging gun release, limp-mode ECU reset & throttle hall-sensor calibration.' },
      { title: '24/7 Electric Scooter SOS', desc: 'Zero-towing doorstep EV breakdown rescue across HSR Layout, Sarjapur & Koramangala.' }
    ]
  }
};

const SPA_ROUTES = new Set([
  '/',
  '/services',
  '/electric-bike-service',
  '/emergency-roadside',
  '/how-it-works',
  '/book-now',
  '/reviews',
  '/faq',
  '/service-areas',
  '/contact',
]);

const isPortalModalLink = (href: string) => {
  const clean = href.split('#')[0];
  const base = clean.split('?')[0].replace(/\/+$/, '');
  return (
    base === '/portal/login' ||
    base === '/portal/signup' ||
    base === '/login' ||
    base === '/signup' ||
    base === '/portal/dashboard/book' ||
    base === '/dashboard/book'
  );
};

const FAQ_ANSWERS: Record<string, string> = {
  'Do you provide same-day car service?': 'Yes — our certified mobile mechanics reach your home or office parking across Bangalore within 30–45 minutes for same-day doorstep car and bike servicing.',
  'What areas do you serve in Bangalore?': 'We cover HSR Layout, Sarjapur Road, Bommanahalli, Koramangala, BTM Layout, Bellandur, Electronic City, Marathahalli, Whitefield, JP Nagar, and Jayanagar.',
  'Do you offer doorstep bike and car repair?': 'Yes — over 85% of periodic maintenance, battery jumpstarts, brake overhauls, OBD-II diagnostics, and puncture repairs are completed right at your parking spot.'
};

export function PreservedOriginalHome({ onNavigate }: { onNavigate?: (href: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const go = (href: string) => {
      const existingDrawer = document.getElementById('mr-red-mobile-drawer');
      if (existingDrawer) existingDrawer.style.display = 'none';
      if (href.startsWith('#')) {
        const id = href.slice(1);
        const el = id ? (root.querySelector('#' + CSS.escape(id)) || document.getElementById(id)) : null;
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const pathOnly = href.split('?')[0].split('#')[0] || '/';
      if (SPA_ROUTES.has(pathOnly) && onNavigate) {
        onNavigate(href);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.location.href = href;
      }
    };

    let cleanupMenuListener: (() => void) | null = null;

    // 1. Unified Top Header Bar + Opaque Mobile Menu Drawer (<1200px)
    const headerEl = root.querySelector('header, nav') as HTMLElement | null;
    const headerBar = (headerEl?.querySelector('div') || headerEl) as HTMLElement | null;
    if (headerBar) {
      const navItems = [
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'EV Service', href: '/electric-bike-service' },
        { label: '24/7 SOS', href: '/emergency-roadside' },
        { label: 'Service Areas', href: '/service-areas' },
        { label: 'Brands', href: '/brands/' },
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'FAQ', href: '#faq' },
        { label: 'Contact', href: '/contact' }
      ];

      let desktopNav = headerBar.querySelector('[data-injected-top-nav]') as HTMLElement | null;
      if (!desktopNav) {
        desktopNav = document.createElement('div');
        desktopNav.setAttribute('data-injected-top-nav', 'true');
        desktopNav.style.alignItems = 'center';
        desktopNav.style.gap = '16px';
        navItems.forEach((item, idx) => {
          const a = document.createElement('a');
          a.href = item.href;
          a.textContent = item.label;
          a.className = idx === 0
            ? 'text-sm font-semibold text-primary transition-colors cursor-pointer whitespace-nowrap'
            : 'text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer whitespace-nowrap';
          desktopNav!.appendChild(a);
        });
        headerBar.insertBefore(desktopNav, headerBar.children[1] || null);
      }

      const actionsWrap = headerBar.querySelector('[data-nav-actions]') as HTMLElement | null;
      let menuBtn = headerBar.querySelector('button') as HTMLButtonElement | null;
      if (!menuBtn) {
        menuBtn = document.createElement('button');
        (actionsWrap || headerBar).appendChild(menuBtn);
      }
      menuBtn.type = 'button';
      menuBtn.setAttribute('data-mobile-menu-trigger', 'true');
      menuBtn.setAttribute('aria-label', 'Toggle Navigation Menu');
      menuBtn.style.cssText = 'padding:8px 12px;border-radius:8px;background:rgba(255,255,255,0.08);color:#fff;font-size:18px;line-height:1;cursor:pointer;border:1px solid rgba(255,255,255,0.15);z-index:10001;';
      if (!menuBtn.innerHTML.trim()) menuBtn.textContent = '☰';

      let bookCta = headerBar.querySelector('[data-desktop-book-cta]') as HTMLElement | null;
      if (!bookCta) {
        bookCta = document.createElement('a');
        bookCta.setAttribute('data-desktop-book-cta', 'true');
        bookCta.setAttribute('href', '/portal/dashboard/book');
        bookCta.textContent = 'Book Now';
        bookCta.className = 'px-4 py-2 rounded-full text-xs font-semibold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95 transition-all whitespace-nowrap';
        if (actionsWrap) {
          actionsWrap.insertBefore(bookCta, menuBtn);
        } else {
          headerBar.appendChild(bookCta);
        }
      }

      let drawer = document.getElementById('mr-red-mobile-drawer') as HTMLElement | null;
      if (!drawer) {
        drawer = document.createElement('div');
        drawer.id = 'mr-red-mobile-drawer';
        drawer.setAttribute('data-mobile-menu-drawer', 'true');
        drawer.style.cssText = 'display:none;position:fixed;top:64px;right:12px;left:12px;z-index:10000;border-radius:14px;border:1px solid rgba(255,255,255,0.15);background-color:rgba(12,12,14,0.98);backdrop-filter:blur(16px);padding:14px;box-shadow:0 20px 50px rgba(0,0,0,0.85);max-height:calc(100vh - 80px);overflow-y:auto;';
        drawer.innerHTML = navItems.map(i => `<a href="${i.href}" data-drawer-link="true" style="display:block;padding:10px 14px;border-radius:8px;font-size:14px;font-weight:600;color:#f5f5f5;text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.06);">${i.label}</a>`).join('') +
          `<a href="/portal/login" data-drawer-link="true" style="display:block;padding:10px 14px;border-radius:8px;font-size:14px;font-weight:600;color:#f5f5f5;text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.06);">Sign in</a>` +
          `<a href="/portal/dashboard/book" data-drawer-link="true" style="display:block;margin-top:10px;padding:11px 14px;border-radius:999px;font-size:13px;font-weight:700;text-align:center;background:#ee452b;color:#fff;text-decoration:none;">Book Mechanic Now</a>`;
        document.body.appendChild(drawer);
      }

      drawer.onclick = (ev) => {
        const a = (ev.target as HTMLElement).closest('a');
        if (a) {
          const href = a.getAttribute('href') || '/';
          drawer!.style.display = 'none';
          if (isPortalModalLink(href)) {
            return;
          }
          ev.preventDefault();
          go(href);
        }
      };

      const syncResponsiveMenu = () => {
        const isMobile = window.innerWidth < 1200;
        if (desktopNav) desktopNav.style.display = isMobile ? 'none' : 'flex';
        if (bookCta) bookCta.style.display = isMobile ? 'none' : 'inline-flex';
        if (menuBtn) menuBtn.style.display = isMobile ? 'inline-flex' : 'none';
        if (!isMobile && drawer) drawer.style.display = 'none';
      };
      syncResponsiveMenu();
      window.addEventListener('resize', syncResponsiveMenu);
      cleanupMenuListener = () => window.removeEventListener('resize', syncResponsiveMenu);

      menuBtn.onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (drawer) {
          drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
        }
      };
    }

    Array.from(root.querySelectorAll('button')).forEach((btn) => {
      if (btn.closest('nav') || btn.hasAttribute('data-mobile-menu-trigger')) return;
      const text = (btn.textContent || '').trim();
      if (/book\s*emergency|get\s*help\s*now/i.test(text)) {
        btn.onclick = (ev) => {
          ev.preventDefault();
          if (window.mrxOpenBooking) window.mrxOpenBooking('?service=Emergency+Roadside+Service');
          else go('/portal/dashboard/book?service=Emergency+Roadside+Service');
        };
      } else if (/book\s*now/i.test(text)) {
        btn.onclick = (ev) => {
          ev.preventDefault();
          if (window.mrxOpenBooking) window.mrxOpenBooking('');
          else go('/portal/dashboard/book');
        };
      }
    });

    const shareBtn = root.querySelector('button[aria-label="Share location"]') as HTMLButtonElement | null;
    if (shareBtn) {
      shareBtn.onclick = (ev) => {
        ev.preventDefault();
        const openWa = (text: string) => {
          const url = `https://wa.me/919886919869?text=${encodeURIComponent(text)}`;
          const win = window.open(url, '_blank', 'noopener,noreferrer');
          if (!win) window.location.href = url;
        };
        if (!navigator.geolocation) {
          openWa('Emergency Breakdown Assistance Needed');
          return;
        }
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const mapsPin = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;
            openWa(`Emergency Breakdown! My live GPS coordinates: ${mapsPin}`);
          },
          () => openWa('Emergency Breakdown Assistance Needed')
        );
      };
    }

    // 2. Hero background image crossfade slideshow with Mobile Portrait (-mobile.jpg) vs Desktop (16:9) switching!
    let slideIdx = 0;
    const bgImg = root.querySelector('img[src*="slide"]') as HTMLImageElement | null;
    const heroSection = bgImg?.closest('section') as HTMLElement | null;
    const syncHeroImage = () => {
      const isMob = window.innerWidth < 768;
      if (bgImg) {
        bgImg.src = isMob ? HERO_SLIDES_MOBILE[slideIdx] : HERO_SLIDES_DESKTOP[slideIdx];
        bgImg.setAttribute('data-responsive-art-directed', isMob ? 'mobile-portrait' : 'desktop-landscape');
      }
    };
    if (heroSection) {
      const slideDots = Array.from(heroSection.querySelectorAll('button')).filter(
        (b) => !(b.textContent || '').trim()
      );
      slideDots.forEach((dot, idx) => {
        dot.onclick = (ev) => {
          ev.preventDefault();
          slideIdx = idx % HERO_SLIDES_DESKTOP.length;
          syncHeroImage();
        };
      });
    }
    syncHeroImage();
    window.addEventListener('resize', syncHeroImage);
    const heroTimer = window.setInterval(() => {
      slideIdx = (slideIdx + 1) % HERO_SLIDES_DESKTOP.length;
      syncHeroImage();
    }, 4500);

    // 3. 4-Counter Stats Section (30min, 500+, 50+, 99%):
    //    - Adds Atmospheric Workshop Background (Desktop + Mobile Portrait) & Glass Card Pods so it is never a bland empty black void!
    //    - Directional Counter Animation:
    //        * "30min" (Avg. Response Time) counts DOWN from 90min -> 30min (HIGH to LOW for speed/latency!)
    //        * "500+" (Expert Mechanics) counts UP from 0 -> 500+
    //        * "50+" (Service Locations) counts UP from 0 -> 50+
    //        * "99%" (Customer Satisfaction) counts UP from 0 -> 99%
    const allSections = Array.from(root.querySelectorAll('section'));
    const statsSec = allSections.find(s => (s.textContent || '').includes('Avg. Response Time') && (s.textContent || '').includes('Expert Mechanics')) as HTMLElement | undefined;
    if (statsSec) {
      statsSec.style.position = 'relative';
      statsSec.style.overflow = 'hidden';
      statsSec.setAttribute('data-stats-counter-section', 'true');

      let statsBg = statsSec.querySelector('[data-stats-bg]') as HTMLElement | null;
      if (!statsBg) {
        statsBg = document.createElement('div');
        statsBg.setAttribute('data-stats-bg', 'true');
        statsBg.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;';
        const isMob = window.innerWidth < 768;
        statsBg.innerHTML = `
          <picture>
            <source media="(max-width: 767px)" srcset="/assets/bg-stats-counter-mobile.jpg" />
            <img data-stats-bg-img="true" src="${isMob ? '/assets/bg-stats-counter-mobile.jpg' : '/assets/bg-stats-counter.jpg'}" alt="" style="width:100%;height:100%;object-fit:cover;opacity:0.26;" />
          </picture>
          <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%, rgba(238,69,43,0.14), rgba(10,10,10,0.88) 75%), linear-gradient(to bottom, #0a0a0a 0%, transparent 20%, transparent 80%, #0a0a0a 100%);"></div>
        `;
        statsSec.insertBefore(statsBg, statsSec.firstChild);
        Array.from(statsSec.children).forEach(ch => {
          if (ch !== statsBg && ch instanceof HTMLElement) {
            ch.style.position = 'relative';
            ch.style.zIndex = '1';
          }
        });
      }

      const statConfigs = [
        { match: 'Avg. Response Time', start: 90, end: 30, suffix: 'min', direction: 'down' },
        { match: 'Expert Mechanics', start: 0, end: 500, suffix: '+', direction: 'up' },
        { match: 'Service Locations', start: 0, end: 50, suffix: '+', direction: 'up' },
        { match: 'Customer Satisfaction', start: 0, end: 99, suffix: '%', direction: 'up' }
      ];

      const statEls: Array<{ numEl: HTMLElement; cfg: typeof statConfigs[0] }> = [];
      statConfigs.forEach(cfg => {
        const labelEl = Array.from(statsSec.querySelectorAll('p, span, div')).find(
          el => el.children.length === 0 && (el.textContent || '').trim() === cfg.match
        ) as HTMLElement | undefined;
        const pod = labelEl?.parentElement as HTMLElement | undefined;
        if (pod) {
          pod.style.cssText = 'padding:22px 16px;border-radius:16px;background:rgba(20,20,24,0.78);border:1px solid rgba(238,69,43,0.28);backdrop-filter:blur(12px);box-shadow:0 12px 32px rgba(0,0,0,0.45);transition:transform 0.25s ease;';
          const numEl = Array.from(pod.children).find(c => c !== labelEl && /\d/.test(c.textContent || '')) as HTMLElement | undefined;
          if (numEl) {
            numEl.setAttribute('data-counter-direction', cfg.direction);
            numEl.setAttribute('data-counter-start', String(cfg.start));
            numEl.setAttribute('data-counter-target', String(cfg.end));
            numEl.setAttribute('data-counter-animated', 'true');
            statEls.push({ numEl, cfg });
          }
        }
      });

      const runCounters = () => {
        const dur = 1500;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const ease = 1 - Math.pow(1 - p, 3);
          statEls.forEach(({ numEl, cfg }) => {
            const val = Math.round(cfg.start + (cfg.end - cfg.start) * ease);
            numEl.textContent = `${val}${cfg.suffix}`;
          });
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };

      runCounters();
      const io = new IntersectionObserver((entries) => {
        entries.forEach(ent => {
          if (ent.isIntersecting) runCounters();
        });
      }, { threshold: 0.25 });
      io.observe(statsSec);
    }

    // 4. #services ("What We Do"): Dynamic Details Above + Mobile/Desktop Background + Vehicle-Specific Brand Logo Filtering
    let activeVehicleKey: 'bike' | 'car' | 'ev' = 'bike';
    const servicesSec = root.querySelector('#services') as HTMLElement | null;
    if (servicesSec) {
      servicesSec.querySelector('[data-vehicle-bg-stage]')?.remove();
      servicesSec.querySelector('[data-dynamic-service-cards]')?.remove();
      servicesSec.style.position = 'relative';
      servicesSec.style.overflow = 'hidden';

      let secBg = servicesSec.querySelector('[data-section-vehicle-bg]') as HTMLElement | null;
      if (!secBg) {
        secBg = document.createElement('div');
        secBg.setAttribute('data-section-vehicle-bg', 'true');
        secBg.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;transition:opacity 0.4s ease;';
        secBg.innerHTML = `
          <img data-sec-bg-img="true" src="/assets/bg-bike-bay.jpg" alt="" style="width:100%;height:100%;object-fit:cover;opacity:0.32;transition:all 0.5s ease;" />
          <div style="position:absolute;inset:0;background:linear-gradient(to bottom, #0a0a0a 0%, rgba(10,10,10,0.45) 35%, rgba(10,10,10,0.55) 75%, #0a0a0a 100%);"></div>
        `;
        servicesSec.insertBefore(secBg, servicesSec.firstChild);
        Array.from(servicesSec.children).forEach(ch => {
          if (ch !== secBg && ch instanceof HTMLElement) {
            ch.style.position = 'relative';
            ch.style.zIndex = '1';
          }
        });
      }

      const secH2 = servicesSec.querySelector('h2') as HTMLElement | null;
      const secHeaderBox = secH2?.parentElement as HTMLElement | null;
      const secEyebrow = secHeaderBox?.querySelector('span') as HTMLElement | null;
      const secSubP = secHeaderBox?.querySelector('p') as HTMLElement | null;

      const allP = Array.from(servicesSec.querySelectorAll('p'));
      const brandsHeadingP = allP.find(p => /BRANDS WE SERVICE/i.test(p.textContent || ''));
      const brandsWrapper = brandsHeadingP?.parentElement as HTMLElement | null;
      const marqueeTrack = brandsWrapper?.querySelector('.animate-marquee, .flex.gap-6, .flex.items-center') as HTMLElement | null;

      const tabBtns = Array.from(servicesSec.querySelectorAll('button'));
      const existingCards = Array.from(servicesSec.querySelectorAll('.glass-card')).filter(
        c => c.querySelector('h3') && c.querySelector('p')
      ) as HTMLElement[];

      const updateVehicleSection = (key: 'bike' | 'car' | 'ev', activeIdx: number) => {
        activeVehicleKey = key;
        const st = VEHICLE_SECTION_STATE[key];
        const isMob = window.innerWidth < 768;
        const bgImg = servicesSec.querySelector('[data-sec-bg-img]') as HTMLImageElement | null;
        if (bgImg) {
          bgImg.src = isMob ? st.bgMobile : st.bgDesktop;
          bgImg.setAttribute('data-responsive-art-directed', isMob ? 'mobile-portrait' : 'desktop-landscape');
        }
        if (secEyebrow) secEyebrow.textContent = st.eyebrow;
        if (secH2) secH2.textContent = st.heading;
        if (secSubP) secSubP.textContent = st.subheading;

        tabBtns.slice(0, 3).forEach((b, idx) => {
          b.className = idx === activeIdx
            ? 'flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all bg-primary text-primary-foreground shadow-lg shadow-primary/30 cursor-pointer'
            : 'flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all glass-card text-muted-foreground hover:text-foreground cursor-pointer';
        });

        if (brandsHeadingP) brandsHeadingP.textContent = st.brandsLabel;
        if (marqueeTrack) {
          const doubled = [...st.brands, ...st.brands, ...st.brands];
          marqueeTrack.setAttribute('data-active-brand-category', key);
          marqueeTrack.innerHTML = doubled.map(b => `
            <div data-filtered-brand-item="${key}" class="flex flex-col items-center gap-2 shrink-0 mx-3">
              <div class="w-16 h-16 rounded-2xl bg-white p-2.5 flex items-center justify-center shadow-md">
                <img src="${b.logo}" alt="${b.name}" class="w-full h-full object-contain" />
              </div>
              <span class="text-xs font-medium text-muted-foreground whitespace-nowrap">${b.name}</span>
            </div>
          `).join('');
        }

        existingCards.forEach((card, idx) => {
          const item = st.cards[idx];
          if (!item) return;
          const h3 = card.querySelector('h3');
          const p = card.querySelector('p');
          if (h3) h3.textContent = item.title;
          if (p) p.textContent = item.desc;
          card.style.cursor = 'pointer';
          card.style.borderColor = 'rgba(238, 69, 43, 0.35)';
          card.onclick = () => go(key === 'ev' ? '/electric-bike-service' : `/services?vehicle=${key}`);
        });
      };

      if (tabBtns.length >= 3) {
        updateVehicleSection('bike', 0);
        tabBtns[0].onclick = () => updateVehicleSection('bike', 0);
        tabBtns[1].onclick = () => updateVehicleSection('car', 1);
        tabBtns[2].onclick = () => updateVehicleSection('ev', 2);
      }
      window.addEventListener('resize', () => {
        const idx = activeVehicleKey === 'bike' ? 0 : activeVehicleKey === 'car' ? 1 : 2;
        updateVehicleSection(activeVehicleKey, idx);
      });
    }

    // 5. Fix "How Doorstep Service Works" (#how-it-works) Step Icon & Watermark Overlap on Mobile!
    const howSec = root.querySelector('#how-it-works') as HTMLElement | null;
    if (howSec) {
      const stepHeadings = Array.from(howSec.querySelectorAll('h3'));
      stepHeadings.forEach((h3, idx) => {
        const stepCard = h3.closest('.glass-card') || h3.parentElement?.parentElement || h3.parentElement;
        if (stepCard instanceof HTMLElement) {
          // Remove any overlapping absolute watermark text or reposition cleanly
          Array.from(stepCard.querySelectorAll('span, div')).forEach(el => {
            const txt = (el.textContent || '').trim();
            if (/^0[123]$/.test(txt)) {
              (el as HTMLElement).style.cssText = 'position:absolute;top:12px;right:16px;font-size:28px;font-weight:900;opacity:0.12;pointer-events:none;';
            }
          });
          stepCard.style.cssText = 'position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:22px 20px;border-radius:16px;background:rgba(20,20,24,0.85);border:1px solid rgba(255,255,255,0.09);overflow:hidden;';
          const iconBox = stepCard.querySelector('svg')?.parentElement as HTMLElement | null;
          if (iconBox) {
            iconBox.style.cssText = 'position: static !important; width:44px;height:44px;border-radius:12px;background:rgba(238,69,43,0.16);display:flex;align-items:center;justify-content:center;margin-bottom:4px;flex-shrink:0;';
          }
        }
      });
    }

    // 6. Clean 3D Vehicle Explorer ("Explore Our Service Areas")
    const headings = Array.from(root.querySelectorAll('h2'));
    const exploreH2 = headings.find(h => (h.textContent || '').includes('Explore Our Service Areas'));
    const exploreSec = exploreH2 ? exploreH2.closest('section') : null;
    if (exploreSec) {
      const vehicleCards = Array.from(exploreSec.querySelectorAll('.glass-card')) as HTMLElement[];
      const hotspots = [
        [
          { label: 'Engine & Clutch', tip: 'Engine oil, clutch plate overhaul & valve tuning at your doorstep.' },
          { label: 'Brakes & ABS', tip: 'Front/rear disc brake pads, fluid bleeding & ABS sensor check.' },
          { label: 'Battery & Electrical', tip: '24/7 jumpstart, stator coil check & self-start repair.' },
          { label: 'Tyres & Chain', tip: 'On-spot tubeless puncture fix, chain lube & sprocket care.' }
        ],
        [
          { label: 'OBD-II & Engine', tip: 'Computerized ECU fault scan, synthetic oil & filter service.' },
          { label: 'Car AC & Cooling', tip: 'AC gas recharge, cooling coil clean & radiator overheat fix.' },
          { label: 'Battery & Alternator', tip: 'Instant 12V jumpstart & doorstep Amaron/Exide replacement.' },
          { label: 'Brakes & Suspension', tip: 'Brake pad/rotor swap, clutch hydraulics & suspension care.' }
        ]
      ];
      vehicleCards.slice(0, 2).forEach((card, cIdx) => {
        card.querySelector('[data-card-bg]')?.remove();
        card.style.transition = 'transform 0.18s ease-out';
        card.onmousemove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
          const y = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
          card.style.transform = `perspective(1000px) rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
        };
        card.onmouseleave = () => {
          card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
        };
        if (!card.querySelector('[data-hotspot-bar]')) {
          const bar = document.createElement('div');
          bar.setAttribute('data-hotspot-bar', 'true');
          bar.className = 'mt-4 pt-3 border-t border-border/40';
          const pills = document.createElement('div');
          pills.className = 'flex flex-wrap justify-center gap-2 mb-2';
          const info = document.createElement('div');
          info.className = 'text-xs text-center text-muted-foreground min-h-[2rem] flex items-center justify-center px-3 py-1 rounded-lg bg-background/50';
          info.textContent = hotspots[cIdx][0].tip;
          hotspots[cIdx].forEach((h, hIdx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = h.label;
            btn.className = hIdx === 0
              ? 'px-3 py-1 rounded-full text-xs font-semibold bg-primary text-primary-foreground cursor-pointer transition-all'
              : 'px-3 py-1 rounded-full text-xs font-medium bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-all';
            const activate = () => {
              info.innerHTML = `<span class="text-primary font-semibold mr-1.5">${h.label}:</span> ${h.tip}`;
              Array.from(pills.children).forEach((c, idx) => {
                (c as HTMLElement).className = idx === hIdx
                  ? 'px-3 py-1 rounded-full text-xs font-semibold bg-primary text-primary-foreground cursor-pointer transition-all'
                  : 'px-3 py-1 rounded-full text-xs font-medium bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-all';
              });
            };
            btn.onmouseenter = activate;
            btn.onclick = activate;
            pills.appendChild(btn);
          });
          bar.appendChild(pills);
          bar.appendChild(info);
          card.appendChild(bar);
        }
      });
    }

    // 7. Wire Bangalore Locality Pills, FAQ Accordion & Footer Links
    const areaH2 = headings.find(h => (h.textContent || '').includes('Areas We Serve in Bangalore'));
    const areaSec = areaH2 ? areaH2.closest('section') : null;
    if (areaSec) {
      const iframe = areaSec.querySelector('iframe') as HTMLIFrameElement | null;
      const locSpans = Array.from(areaSec.querySelectorAll('span, button')).filter(el => {
        const t = (el.textContent || '').trim();
        return ['HSR Layout', 'Sarjapur Road', 'Bommanahalli', 'Koramangala', 'BTM Layout', 'Electronic City', 'Marathahalli', 'Whitefield', 'JP Nagar', 'Jayanagar'].includes(t);
      }) as HTMLElement[];
      locSpans.forEach(pill => {
        const box = pill.closest('div') as HTMLElement || pill;
        box.style.cursor = 'pointer';
        box.onclick = () => {
          const locName = (pill.textContent || '').trim();
          if (iframe) {
            iframe.src = `https://www.google.com/maps?q=${encodeURIComponent(locName + ', Bangalore, Karnataka')}&output=embed`;
          }
        };
      });
    }

    const faqSec = root.querySelector('#faq') || (headings.find(h => (h.textContent || '').includes('Frequently Asked Questions'))?.closest('section'));
    if (faqSec) {
      Array.from(faqSec.querySelectorAll('button')).forEach(btn => {
        btn.style.cursor = 'pointer';
        btn.onclick = () => {
          const qText = (btn.textContent || '').trim();
          const card = btn.parentElement as HTMLElement;
          if (!card) return;
          let ansEl = card.querySelector('[data-faq-answer]') as HTMLElement | null;
          if (ansEl) {
            ansEl.style.display = ansEl.style.display === 'none' ? 'block' : 'none';
          } else {
            ansEl = document.createElement('div');
            ansEl.setAttribute('data-faq-answer', 'true');
            ansEl.className = 'px-6 pb-4 pt-1 text-sm text-muted-foreground border-t border-border/40 leading-relaxed';
            const matchedKey = Object.keys(FAQ_ANSWERS).find(k => qText.includes(k.slice(0, 18)));
            ansEl.textContent = matchedKey ? FAQ_ANSWERS[matchedKey] : 'Yes — call +91 98869 19869 or book online for 30-minute doorstep dispatch across Bangalore.';
            card.appendChild(ansEl);
          }
        };
      });
    }

    const footerEl = root.querySelector('footer');
    if (footerEl) {
      Array.from(footerEl.querySelectorAll('li, a')).forEach(el => {
        const t = (el.textContent || '').trim();
        if (/Electric Bike|EV Battery/i.test(t)) {
          (el as HTMLElement).style.cursor = 'pointer';
          (el as HTMLElement).onclick = (ev) => { ev.preventDefault(); go('/electric-bike-service'); };
        } else if (/Roadside Assistance|Battery Jump/i.test(t)) {
          (el as HTMLElement).style.cursor = 'pointer';
          (el as HTMLElement).onclick = (ev) => { ev.preventDefault(); go('/emergency-roadside'); };
        } else if (/Car Repair|Bike Repair|Engine Diagnosis/i.test(t)) {
          (el as HTMLElement).style.cursor = 'pointer';
          (el as HTMLElement).onclick = (ev) => { ev.preventDefault(); go('/services'); };
        }
      });
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (isPortalModalLink(href)) {
        return;
      }
      if (href.startsWith('#')) {
        e.preventDefault();
        go(href);
      } else if (href.startsWith('/') && !href.startsWith('//')) {
        e.preventDefault();
        go(href);
      }
    };
    root.addEventListener('click', onClick);

    return () => {
      window.clearInterval(heroTimer);
      window.removeEventListener('resize', syncHeroImage);
      cleanupMenuListener?.();
      root.removeEventListener('click', onClick);
      document.getElementById('mr-red-mobile-drawer')?.remove();
    };
  }, [onNavigate]);

  return <div ref={containerRef} data-preserved-original-home="true" dangerouslySetInnerHTML={{ __html: ORIGINAL_ROOT_HTML }} />;
}
