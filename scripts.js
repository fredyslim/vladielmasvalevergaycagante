document.addEventListener('DOMContentLoaded', () => {
    const blocks = Array.from(document.querySelectorAll('.build-block'));
    const badge = document.getElementById('progress-badge');
    let builtCount = 0;

    function createMiniVladi() {
        const builder = document.createElement('div');
        builder.className = 'mini-builder';

        const positions = [
            { top: '-26px', left: '10px' },
            { top: '-26px', right: '10px' },
            { bottom: '-18px', left: '16px' },
            { bottom: '-18px', right: '16px' }
        ];
        const pos = positions[Math.floor(Math.random() * positions.length)];
        Object.assign(builder.style, pos);

        builder.innerHTML = `
            <div class="hard-hat"></div>
            <img src="media/cara-vladi.jpeg" class="vladi-head" alt="Obrero">
            <svg class="builder-body" viewBox="0 0 50 40">
                <rect x="17" y="2" width="16" height="20" rx="4" fill="#f97316" />
                <line x1="21" y1="2" x2="21" y2="22" stroke="#fef08a" stroke-width="2" />
                <line x1="29" y1="2" x2="29" y2="22" stroke="#fef08a" stroke-width="2" />
                <line x1="21" y1="22" x2="17" y2="38" stroke="#3b82f6" stroke-width="4" stroke-linecap="round" />
                <line x1="29" y1="22" x2="33" y2="38" stroke="#3b82f6" stroke-width="4" stroke-linecap="round" />
                <g class="hammer-arm">
                    <line x1="25" y1="8" x2="40" y2="8" stroke="#fcd34d" stroke-width="3.5" stroke-linecap="round" />
                    <line x1="38" y1="8" x2="38" y2="-4" stroke="#92400e" stroke-width="2.5" />
                    <rect x="33" y="-7" width="10" height="5" rx="1" fill="#9ca3af" />
                </g>
            </svg>
        `;
        return builder;
    }

    function buildBlock(target) {
        if (!target || target.dataset.started === 'true') return;
        target.dataset.started = 'true';

        target.classList.add('building');

        const worker1 = createMiniVladi();
        const worker2 = createMiniVladi();
        target.appendChild(worker1);
        target.appendChild(worker2);

        setTimeout(() => {
            target.classList.remove('building');
            target.classList.add('built');

            worker1.classList.add('leaving');
            worker2.classList.add('leaving');

            builtCount++;
            const percent = Math.round((builtCount / blocks.length) * 100);
            badge.textContent = percent === 100
                ? '✅ Obra terminada al 100%'
                : `🚧 Construcción: ${percent}%`;

            setTimeout(() => {
                worker1.remove();
                worker2.remove();
            }, 400);
        }, 850);
    }

    // Construcción automática en secuencia sin necesidad de hacer scroll
    const autoQueue = setInterval(() => {
        const nextBlock = blocks.find(block => block.dataset.started !== 'true');
        if (!nextBlock) {
            clearInterval(autoQueue);
            return;
        }
        buildBlock(nextBlock);
    }, 280);

    // Si el usuario salta a una sección con los botones de arriba, también se arma al instante
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            obs.unobserve(entry.target);
            buildBlock(entry.target);
        });
    }, {
        threshold: 0.1
    });

    blocks.forEach(block => observer.observe(block));
});