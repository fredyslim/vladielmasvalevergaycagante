document.addEventListener('DOMContentLoaded', () => {
    const blocks = Array.from(document.querySelectorAll('.build-block'));
    const badge = document.getElementById('progress-badge');
    let builtCount = 0;

    function createMiniVladi(slotIndex) {
        const builder = document.createElement('div');
        builder.className = 'mini-builder';

        // Ubicaciones alrededor de la tarjeta para que se vean claros trabajando
        const positions = [
            { top: '-42px', left: '-10px' },
            { top: '-42px', right: '-10px' },
            { bottom: '-24px', left: '8px' },
            { bottom: '-24px', right: '8px' }
        ];
        const pos = positions[slotIndex % positions.length];
        Object.assign(builder.style, pos);

        // Voltea horizontalmente los del lado derecho para que miren hacia la tarjeta
        if (pos.right !== undefined) {
            builder.style.animationDirection = 'alternate-reverse';
        }

        const img = document.createElement('img');
        img.src = 'media/obrero-vladi.png';
        img.alt = 'Mini Vladi obrero';
        // Respaldo por si aún no se guarda obrero-vladi.png
        img.onerror = () => {
            img.src = 'media/cara-vladi.jpeg';
        };

        builder.appendChild(img);
        return builder;
    }

    function createSpark(posStyle) {
        const spark = document.createElement('span');
        spark.className = 'work-spark';
        spark.textContent = '💥';
        Object.assign(spark.style, posStyle);
        return spark;
    }

    function buildBlock(target, startDelay = 0) {
        if (!target || target.dataset.started === 'true') return;
        target.dataset.started = 'true';

        setTimeout(() => {
            target.classList.add('building');

            // Aparecen 2 mini-Vladis obreros de palitos en esquinas distintas
            const firstSlot = Math.floor(Math.random() * 4);
            const worker1 = createMiniVladi(firstSlot);
            const worker2 = createMiniVladi(firstSlot + 1);
            const spark = createSpark({ top: '-12px', left: '45%' });

            target.appendChild(worker1);
            target.appendChild(worker2);
            target.appendChild(spark);

            // Trabajan durante 2.2 segundos para que se aprecie bien mientras bajas
            setTimeout(() => {
                target.classList.remove('building');
                target.classList.add('built');

                worker1.classList.add('leaving');
                worker2.classList.add('leaving');
                spark.remove();

                builtCount++;
                const percent = Math.round((builtCount / blocks.length) * 100);
                badge.textContent = percent === 100
                    ? '✅ Obra terminada al 100%'
                    : `🚧 Construcción: ${percent}%`;

                setTimeout(() => {
                    worker1.remove();
                    worker2.remove();
                }, 500);
            }, 2200);
        }, startDelay);
    }

    // Solo empieza a construir cada elemento cuando el usuario baja y entra en pantalla
    const observer = new IntersectionObserver((entries, obs) => {
        let batchIndex = 0;

        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            obs.unobserve(entry.target);

            // Escalonado suave de 220ms entre tarjetas de la misma fila
            const delay = batchIndex * 220;
            batchIndex++;
            buildBlock(entry.target, delay);
        });
    }, {
        threshold: 0.25,
        rootMargin: '0px 0px -50px 0px'
    });

    blocks.forEach(block => observer.observe(block));
});