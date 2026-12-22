const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(start: number, end: number, progress: number) {
    const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
    return t * t * (3 - 2 * t);
}

// Each crescent in chronos.svg is a family of circular arcs sharing two tips.
// Keep the arc midpoints on screen as the radii grow into the horizon.
const arcs = [53, 41, 28].flatMap((degrees, band) => {
    const angle = degrees * Math.PI / 180;
    const x = 100 * Math.cos(angle), y = 100 * Math.sin(angle);
    return Array.from({ length: 33 }, (_, i) => {
        const depth = mix([100, 51, 6][band], [67, 22, -19][band], i / 32);
        const radius = ((x + depth) ** 2 + y ** 2) / (2 * (x + depth));
        const sweep = Math.acos(1 - (x + depth) / radius);
        return { band, depth, radius, sweep, i };
    });
});

function drawMark(ctx: CanvasRenderingContext2D, w: number, h: number, mobile: boolean, t: number, zoom: number) {
    const scale = (mobile ? Math.min(w * .68, h * .30) : Math.min(w * .415, h * .65, 720)) / 200;
    const start = -48 * Math.PI / 180;
    const angle = mix(start, Math.PI / 2, t);
    const gradient = ctx.createLinearGradient(w * .19, h * .15, w, h * .85);
    ["#7773ff", "#9ce2ff", "#b3abff", "#7765ff", "#ddaaff"].forEach((color, i) => gradient.addColorStop(i / 4, color));
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = gradient;
    ctx.lineCap = "round";
    for (const arc of arcs) {
        const { band, depth, radius, sweep, i } = arc;
        const r = mix(radius * scale, w * (1.18 + band * .08), t * t);
        const mx = mix(w * (mobile ? .5 : .743) - depth * scale * Math.cos(start), w / 2, t);
        const my = mix(h * (mobile ? .246 : .46) - depth * scale * Math.sin(start),
            h * ((mobile ? .60 : .58) + (band - 1) * .035) + i * .12, t) - zoom * h * .28;
        const span = mix(sweep, .85, t);
        ctx.beginPath();
        ctx.arc(mx + r * Math.cos(angle), my + r * Math.sin(angle), r,
            angle + Math.PI - span, angle + Math.PI + span);
        const edge = i === 0 || i === 32;
        ctx.lineWidth = mix(edge ? 1.55 : .56, edge ? .8 : .32, t);
        ctx.globalAlpha = (edge ? .96 : .24 + .49 * Math.cos(i / 32 * Math.PI) ** 2) * (1 - .78 * t) * (1 - zoom * .9);
        ctx.stroke();
        if (i % 4 === 0) {
            ctx.lineWidth = mobile ? 4 : 10;
            ctx.globalAlpha = .09 * (1 - t * .72) * (1 - zoom);
            ctx.stroke();
        }
    }
}

export function bindHero(section: HTMLElement) {
    const find = (name: string) => section.querySelector<HTMLElement>(name)!;
    const stage = find(".hero-stage"), intro = find(".intro"), message = find(".message");
    const legend = find(".timeline"), screen = find(".product"), cue = find(".cue");
    const canvas = section.querySelector("canvas")!;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
        section.classList.remove("animated");
        return;
    }
    const fallback = matchMedia("(prefers-reduced-motion: reduce), (max-height: 620px)");
    const narrow = matchMedia("(max-width: 740px)");
    let width = 0, height = 0, distance = 0, start = 0;
    let frame = 0, last = 0, position = 0, target = 0, previousArc = -1;

    function paint() {
        const t = ease(.04, .645, position), zoom = ease(.725, 1, position);
        const fade = ease(.07, .365, position), reveal = ease(.265, .57, position);
        const rise = ease(.29, .67, position);
        const mobile = narrow.matches;
        if (previousArc !== t + zoom) {
            drawMark(ctx!, width, height, mobile, t, zoom);
            previousArc = t + zoom;
        }
        intro.style.opacity = legend.style.opacity = String(1 - fade);
        intro.style.transform = `translateY(${-fade * height * .115}px)`;
        legend.style.transform = `translateY(${fade * 40}px)`;
        intro.inert = fade > .75;
        message.style.opacity = String(reveal * (1 - zoom));
        message.style.transform = `translateY(${height * (.14 * (1 - reveal) - .28 * zoom)}px)`;
        message.inert = reveal < .55 || zoom > .5;
        const y = mix(1.07, mobile ? .625 : .60, rise) - zoom * (mobile ? .32 : .425);
        screen.style.opacity = String(ease(.33, .53, position));
        screen.style.transform = `translate3d(0,${y * height}px,0) perspective(1500px) rotateX(${(1 - rise) * 24}deg) scale(${.83 + .17 * rise + .045 * zoom})`;
        cue.hidden = position > .84;
        stage.style.setProperty("--glow", String(1 - t));
    }

    // Smooth wheel steps in the artwork only. Native scrolling and touch momentum stay intact.
    function tick(now: number) {
        frame = 0;
        const dt = last ? Math.min(80, now - last) : 16;
        last = now;
        position += (target - position) * (1 - Math.exp(-dt / 78));
        if (Math.abs(target - position) < .00015) position = target;
        paint();
        if (position !== target) frame = requestAnimationFrame(tick);
        else last = 0;
    }
    const progress = () => Math.min(1, Math.max(0, (scrollY - start) / distance));
    function onScroll() {
        if (fallback.matches) return;
        target = progress();
        if (position !== target && !frame) frame = requestAnimationFrame(tick);
    }
    function resize() {
        cancelAnimationFrame(frame);
        frame = last = 0;
        const active = !fallback.matches;
        section.classList.toggle("animated", active);
        if (!active) {
            intro.inert = message.inert = false;
            cue.hidden = true;
            return;
        }
        width = stage.clientWidth;
        height = stage.clientHeight;
        start = section.getBoundingClientRect().top + scrollY;
        distance = Math.max(1, section.offsetHeight - height);
        const ratio = Math.min(devicePixelRatio, 1.5);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
        previousArc = -1;
        position = target = progress();
        paint();
    }
    const next = () => window.scrollTo({ top: start + distance * (position > .6 ? 1 : .68), behavior: "smooth" });
    cue.addEventListener("click", next);
    fallback.addEventListener("change", resize);
    // A changing mobile address bar should not reset the interpolated scroll position.
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    window.addEventListener("scroll", onScroll, { passive: true });
    resize();
    return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
        fallback.removeEventListener("change", resize);
        cue.removeEventListener("click", next);
    };
}
