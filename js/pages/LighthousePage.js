function LighthousePage() {
    // сезоны и поздравления
    const seasons = [
        { id: 'winter', name: 'Зима', greeting: 'С Новым годом!', alt: 'Пиратский корабль у заснеженных гор Драм' },
        { id: 'spring', name: 'Весна', greeting: 'С Масленицей!', alt: 'Пиратский корабль у цветущих берегов Вано' },
        { id: 'summer', name: 'Лето', greeting: 'С летним солнцестоянием!', alt: 'Корабль с львиной фигурой у тропического острова Гранд Лайн' },
        { id: 'autumn', name: 'Осень', greeting: 'С Хэллоуином!', alt: 'Пиратский корабль у багряных берегов Вано на закате' }
    ];
    const panel = document.getElementById('lighthouse');
    const scene = document.getElementById('lighthouse-scene');
    const image = document.getElementById('lighthouse-image');
    const seasonLabel = document.getElementById('lighthouse-season');
    const message = document.getElementById('lighthouse-message');
    const musicButton = document.getElementById('lighthouse-music-button');
    const musicError = document.getElementById('lighthouse-music-error');
    const music = document.getElementById('lighthouse-music');
    const seasonButtons = panel.querySelectorAll('.lighthouse-seasons button');
    let selectedSeason = 'auto';
    let activeSeason;

    function updateSeason() {     // Выбрать сезон автоматически или вручную
        const month = new Date().getMonth();
        const season = selectedSeason === 'auto'
            ? seasons[Math.floor(((month + 1) % 12) / 3)]
            : seasons.find(option => option.id === selectedSeason);
        if (season === activeSeason) {
            return;
        }

        // Остановить музыку и поменять картинку и трек
        music.pause();
        activeSeason = season;
        panel.dataset.season = season.id;
        seasonLabel.textContent = season.name;
        image.src = 'img/planet/' + season.id + '.webp';
        image.alt = season.alt;
        music.src = 'audio/planet/' + season.id + '.mp3';
        scene.classList.remove('lit');
        message.textContent = '';
        musicError.textContent = '';
        musicButton.setAttribute('aria-pressed', 'false');
    }

    async function playMusic() {
        try {
            await music.play();
        } catch (error) {
            if (error.name !== 'AbortError') {
                musicError.textContent = 'Не удалось включить музыку. Попробуйте ещё раз.';
            }
        }
    }

    function lightBeacon() {     // Зажечь маяк и показать поздравление
        scene.classList.add('lit');
        message.textContent = activeSeason.greeting;
    }

    function selectSeason(event) {     // Переключить кнопки сезонов
        selectedSeason = event.currentTarget.dataset.season;
        seasonButtons.forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.season === selectedSeason));
        });
        updateSeason();
    }

    this.init = function() {
        updateSeason();
        // Остановить музыку при уходе с вкладки
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', () => {
                if (tab.dataset.contentId === 'lighthouse') {
                    updateSeason();
                } else {
                    music.pause();
                }
            });
        });
        seasonButtons.forEach(button => button.addEventListener('click', selectSeason));
        // По клику на заголовок показать поздравление и включить или остановить музыку
        musicButton.addEventListener('click', () => {
            lightBeacon();
            if (music.paused) {
                playMusic();
            } else {
                music.pause();
            }
        });
        music.addEventListener('playing', () => {
            musicButton.setAttribute('aria-pressed', 'true');
            musicError.textContent = '';
        });
        music.addEventListener('pause', () => {
            musicButton.setAttribute('aria-pressed', 'false');
        });
    };
}
