function showContentHandler(event) {     // Переключить вкладки
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('active');
    }
    event.target.classList.add('active');
    // Переключить контент
    var contents = document.querySelectorAll('.content');
    for (var i = 0; i < contents.length; i++) {
        contents[i].classList.add('hide');
    }
    document.getElementById(event.target.dataset.contentId).classList.remove('hide')
}

function initTabs() {
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].addEventListener('click', showContentHandler)
    }
    initGuideNavigation();
}

function initGuideNavigation() {
    const guide = document.getElementById('esse');
    const tabs = document.querySelector('.tabs');
    const menu = guide.querySelector('.guide-nav');

    // Учесть высоту вкладок и меню, чтобы заголовки были видны при переходе по якорю
    function updateOffsets() {
        guide.style.setProperty('--guide-top', tabs.offsetHeight + 'px');
        guide.style.setProperty('--guide-nav-height', menu.offsetHeight + 'px');
    }

    updateOffsets();
    const observer = new ResizeObserver(updateOffsets);
    observer.observe(tabs);
    observer.observe(menu);

    // Открыть вкладку из карточки гида
    guide.querySelectorAll('[data-open-tab]').forEach(button => {
        button.addEventListener('click', () => {
            const id = button.dataset.openTab;
            tabs.querySelector('[data-content-id="' + id + '"]').click();
            if (location.hash.startsWith('#guide-')) {
                history.replaceState(history.state, '', location.href.split('#')[0]);
            }
            const panel = document.getElementById(id);
            panel.setAttribute('tabindex', '-1');
            panel.focus({preventScroll: true});
            window.scrollTo(0, 0);
        });
    });
}
