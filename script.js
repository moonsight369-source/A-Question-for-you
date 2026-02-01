function moverarandomEL(elm) {
    // place inside viewport with small margins (pixel-accurate clamping)
    const margin = 12; // px margin from edges for touch

    // viewport size
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);

    // get element size
    const elmRect = elm.getBoundingClientRect();
    const elmW = Math.min(elmRect.width || 0, vw);
    const elmH = Math.min(elmRect.height || 0, vh);

    // compute available area in px (relative to viewport)
    const minLeft = margin;
    const maxLeft = Math.max(margin, Math.floor(vw - elmW - margin));
    const minTop = margin;
    const maxTop = Math.max(margin, Math.floor(vh - elmH - margin));

    // try to avoid overlapping a prominent exit button if present
    const exit = document.querySelector('.exit-btn');
    const exitRect = exit ? exit.getBoundingClientRect() : null;

    let left, top;
    const attempts = 12;
    for (let i = 0; i < attempts; i++) {
        left = Math.floor(Math.random() * (maxLeft - minLeft + 1)) + minLeft;
        top = Math.floor(Math.random() * (maxTop - minTop + 1)) + minTop;

        if (!exitRect) break;

        // check overlap with exitRect
        const overlaps = !(left + elmW < exitRect.left || left > exitRect.right || top + elmH < exitRect.top || top > exitRect.bottom);
        if (!overlaps) break;
    }

    // use fixed positioning so it stays relative to viewport (works on scroll)
    elm.style.position = 'fixed';
    elm.style.left = left + 'px';
    elm.style.top = top + 'px';
}

const moveRAndom = document.querySelector("#move-random");

if (moveRAndom) {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function triggerMove(e) {
        if (prefersReduced) return;
        // Use the element itself so behavior is consistent
        moverarandomEL(moveRAndom);
    }

    // Pointer events cover mouse, touch, and pen
    moveRAndom.addEventListener('pointerover', triggerMove);
    moveRAndom.addEventListener('pointerdown', function (e) { e.preventDefault(); triggerMove(e); });
    moveRAndom.addEventListener('pointermove', function (e) { e.preventDefault(); triggerMove(e); });
}