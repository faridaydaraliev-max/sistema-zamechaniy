document.addEventListener('DOMContentLoaded', () => {
     // 1. Находим все экраны в HTML
    const loginScreen = document.getElementById('login-screen');
    const mainScreen = document.getElementById('main-screen');
    const fixationScreen = document.getElementById('fixation-screen');
    const remarkScreen = document.getElementById('remark-screen');
    const defectScreen = document.getElementById('defect-screen');
    const photoScreen = document.getElementById('photo-screen');
    const successScreen = document.getElementById('success-screen');
    const resourcesScreen = document.getElementById('resources-screen');
    const pdfViewerScreen = document.getElementById('pdf-viewer-screen');
    const busScreen = document.getElementById('bus-screen'); // <-- ДОБАВИТЬ ЭТУ СТРОКУ

    // 2. Находим элементы формы входа
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const errorMessage = document.getElementById('error-message');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = submitBtn.querySelector('.spinner');

    // 3. Находим кнопки навигации и заголовки
    const logoutBtn = document.getElementById('logout-btn');
    const btnFixation = document.getElementById('btn-fixation');
    const btnResources = document.getElementById('btn-resources');
    const backFromFixationBtn = document.getElementById('back-from-fixation');
    const backFromRemarkBtn = document.getElementById('back-from-remark');
    const backFromDefectBtn = document.getElementById('back-from-defect');
    const remarkScreenTitle = document.getElementById('remark-screen-title');
    const defectScreenTitle = document.getElementById('defect-screen-title');
    const backFromResourcesBtn = document.getElementById('back-from-resources');

    // Переменные для таблицы и ссылка на Google Apps Script
    let selectedInstallation = '';
    let selectedGpa = '';
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwY8uRlysWn0jyYKjTv0miIC-6ANj3ayFkJDfvu7VWCoF2LpMaPLqMqOfppZwtUpnrf-g/exec';

      // 4. Функция переключения экранов
    function showScreen(screenName) {
        if (screenName !== 'login' && screenName !== 'success' && screenName !== 'pdf-viewer') {
            localStorage.setItem('activeScreen', screenName);
        }
        loginScreen.classList.add('hidden');
        mainScreen.classList.add('hidden');
        fixationScreen.classList.add('hidden');
        remarkScreen.classList.add('hidden');
        defectScreen.classList.add('hidden');
        photoScreen.classList.add('hidden');
        successScreen.classList.add('hidden');
        resourcesScreen.classList.add('hidden');
        pdfViewerScreen.classList.add('hidden');
        if (busScreen) busScreen.classList.add('hidden');

        if (screenName === 'main') {
            mainScreen.classList.remove('hidden');
        } else if (screenName === 'fixation') {
            fixationScreen.classList.remove('hidden');
        } else if (screenName === 'remark') {
            remarkScreen.classList.remove('hidden');
        } else if (screenName === 'defect') {
            defectScreen.classList.remove('hidden');
        } else if (screenName === 'photo') {
            photoScreen.classList.remove('hidden');
        } else if (screenName === 'success') {
            successScreen.classList.remove('hidden');
        } else if (screenName === 'resources') {
            resourcesScreen.classList.remove('hidden');
        } else if (screenName === 'pdf-viewer') {
            pdfViewerScreen.classList.remove('hidden');
        } else if (screenName === 'bus' && busScreen) {
            busScreen.classList.remove('hidden');
        } else {
            loginScreen.classList.remove('hidden');
        }
    } // <-- ЭТОЙ СКОБКИ НЕ ХВАТАЛО

    // 5. Глазок: показать или скрыть пароль
    togglePasswordBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
    });

    // 6. Обработка отправки формы входа
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const login = usernameInput.value.trim();
        const pass = passwordInput.value.trim();

        errorMessage.classList.add('hidden');
        submitBtn.disabled = true;
        btnText.textContent = 'Вход...';
        spinner.classList.remove('hidden');

        setTimeout(() => {
              if (login === '1' && pass === '1') {
             localStorage.setItem('isLoggedIn', 'true');
             showScreen('main');
             loginForm.reset();
         
            } else {
                errorMessage.classList.remove('hidden');
                loginForm.classList.remove('shake');
                void loginForm.offsetWidth;
                loginForm.classList.add('shake');
            }

            submitBtn.disabled = false;
            btnText.textContent = 'Войти';
            spinner.classList.add('hidden');
        }, 400);
    });

   // 7. Навигация по меню
    logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('activeScreen');
    localStorage.removeItem('savedInstallation');
    localStorage.removeItem('savedGpa');
    showScreen('login');
});

    btnFixation.addEventListener('click', () => {
        showScreen('fixation');
    });

    backFromFixationBtn.addEventListener('click', () => {
        showScreen('main');
    });

    btnResources.addEventListener('click', () => {
        showScreen('resources');
    });

    backFromResourcesBtn.addEventListener('click', () => {
        showScreen('main');
    });

    // 8. Выбор линии G1-32 ... G4-32 (1-й столбец таблицы)
    const groupButtons = document.querySelectorAll('.group-btn');

    groupButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            selectedInstallation = btn.dataset.value; localStorage.setItem('savedInstallation', selectedInstallation);
            remarkScreenTitle.textContent = selectedInstallation;
            showScreen('remark');
        });
    });

    backFromRemarkBtn.addEventListener('click', () => {
        showScreen('fixation');
    });

    // 9. Выбор агрегата ГПА 1 ... ГПА 3 (2-й столбец таблицы)
    const gpaButtons = document.querySelectorAll('.gpa-btn');

    gpaButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            selectedGpa = btn.dataset.value;localStorage.setItem('savedGpa', selectedGpa);
            defectScreenTitle.textContent = selectedInstallation + '  ' + selectedGpa;
            showScreen('defect');
        });
    });

    backFromDefectBtn.addEventListener('click', () => {
        showScreen('remark');
    });

    // 10. Ввод замечания (до 100 символов) и кнопка "Далее"
    const defectTextInput = document.getElementById('defect-text');
    const charCountSpan = document.getElementById('char-count');
    const btnDefectNext = document.getElementById('btn-defect-next');
    let enteredDefectText = '';

    defectTextInput.addEventListener('input', () => {
        charCountSpan.textContent = defectTextInput.value.length;
    });

    btnDefectNext.addEventListener('click', () => {
        const text = defectTextInput.value.trim();

        if (!text) {
            const wrapper = defectTextInput.parentElement;
            wrapper.classList.remove('shake');
            void wrapper.offsetWidth;
            wrapper.classList.add('shake');
            return;
        }

        enteredDefectText = text;
        showScreen('photo');
    });

    // 11. Загрузка фото (со сжатием) и отправка в Google Таблицу
    const photoInput = document.getElementById('photo-input');
    const photoDropzone = document.getElementById('photo-dropzone');
    const photoPlaceholder = document.getElementById('photo-placeholder');
    const photoPreview = document.getElementById('photo-preview');
    const removePhotoBtn = document.getElementById('remove-photo-btn');
    const backFromPhotoBtn = document.getElementById('back-from-photo');
    const btnSendRemark = document.getElementById('btn-send-remark');
    const countdownNum = document.getElementById('countdown-num');

    let selectedPhotoData = '';

    photoDropzone.addEventListener('click', (e) => {
        if (e.target !== removePhotoBtn) {
            photoInput.click();
        }
    });

    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const maxWidth = 1200;
                const scale = img.width > maxWidth ? maxWidth / img.width : 1;
                canvas.width = img.width * scale;
                canvas.height = img.height * scale;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                selectedPhotoData = canvas.toDataURL('image/jpeg', 0.8);
                photoPreview.src = selectedPhotoData;
                photoPreview.classList.remove('hidden');
                removePhotoBtn.classList.remove('hidden');
                photoPlaceholder.classList.add('hidden');
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    });

    removePhotoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedPhotoData = '';
        photoInput.value = '';
        photoPreview.src = '';
        photoPreview.classList.add('hidden');
        removePhotoBtn.classList.add('hidden');
        photoPlaceholder.classList.remove('hidden');
    });

    backFromPhotoBtn.addEventListener('click', () => {
        showScreen('defect');
    });

    btnSendRemark.addEventListener('click', async () => {
        btnSendRemark.disabled = true;
        btnSendRemark.textContent = 'Отправка...';

        const payload = {
            date: new Date().toLocaleString('ru-RU'),
            installation: selectedInstallation,
            gpa: selectedGpa,
            defect: enteredDefectText,
            photo: selectedPhotoData
        };

        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });

            defectTextInput.value = '';
            charCountSpan.textContent = '0';
            removePhotoBtn.click();

            let secondsLeft = 3;
            countdownNum.textContent = secondsLeft;
            showScreen('success');

            const timer = setInterval(() => {
                secondsLeft -= 1;
                if (secondsLeft > 0) {
                    countdownNum.textContent = secondsLeft;
                } else {
                    clearInterval(timer);
                    showScreen('main');
                }
            }, 1000);

        } catch (err) {
            alert('Ошибка соединения. Проверьте интернет и попробуйте снова.');
        } finally {
            btnSendRemark.disabled = false;
            btnSendRemark.textContent = 'Отправить';
        }
    });
            // 12. Встроенный просмотр PDF через PDF.js + свайп-галерея со свободным зумом и панорамированием
    const resourceItems = document.querySelectorAll('.resource-item');
    const pdfPagesContainer = document.getElementById('pdf-pages-container');
    const pdfViewerTitle = document.getElementById('pdf-viewer-title');
    const backFromPdfBtn = document.getElementById('back-from-pdf');

    const pdfLightbox = document.getElementById('pdf-lightbox');
    const lightboxTrack = document.getElementById('lightbox-track');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const closeLightboxBtn = document.getElementById('close-lightbox-btn');
    const lightboxPrevBtn = document.getElementById('lightbox-prev');
    const lightboxNextBtn = document.getElementById('lightbox-next');

    let totalPdfPages = 0;

    if (window.pdfjsLib) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.' + 'com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }

    async function getCachedPdfBuffer(url) {
        const encodedUrl = encodeURI(url);

        if ('caches' in window) {
            const cache = await caches.open('dks-pdf-cache-v2');
            let cachedResponse = await cache.match(encodedUrl);

            if (!cachedResponse) {
                const networkResponse = await fetch(encodedUrl);
                if (!networkResponse.ok) throw new Error('Файл не найден');
                await cache.put(encodedUrl, networkResponse.clone());
                cachedResponse = networkResponse;
            }
            return await cachedResponse.arrayBuffer();
        } else {
            const response = await fetch(encodedUrl);
            return await response.arrayBuffer();
        }
    }

    // Сброс масштаба всех страниц при перелистывании
    function resetAllSlidesZoom() {
        lightboxTrack.querySelectorAll('.lightbox-slide').forEach((s) => {
            if (s._resetZoom) s._resetZoom();
        });
        lightboxTrack.style.overflowX = 'auto';
    }

    function openLightboxAtPage(pageIndex) {
        resetAllSlidesZoom();
        pdfLightbox.classList.remove('hidden');
        const slideWidth = lightboxTrack.clientWidth;
        lightboxTrack.scrollTo({ left: slideWidth * pageIndex, behavior: 'instant' });
        lightboxCounter.textContent = (pageIndex + 1) + ' / ' + totalPdfPages;
    }

    lightboxTrack.addEventListener('scroll', () => {
        const slideWidth = lightboxTrack.clientWidth;
        if (slideWidth > 0) {
            const currentIndex = Math.round(lightboxTrack.scrollLeft / slideWidth);
            lightboxCounter.textContent = (currentIndex + 1) + ' / ' + totalPdfPages;
        }
    });

    lightboxPrevBtn.addEventListener('click', () => {
        resetAllSlidesZoom();
        lightboxTrack.scrollBy({ left: -lightboxTrack.clientWidth, behavior: 'smooth' });
    });

    lightboxNextBtn.addEventListener('click', () => {
        resetAllSlidesZoom();
        lightboxTrack.scrollBy({ left: lightboxTrack.clientWidth, behavior: 'smooth' });
    });

    closeLightboxBtn.addEventListener('click', () => {
        resetAllSlidesZoom();
        pdfLightbox.classList.add('hidden');
    });

    resourceItems.forEach((item) => {
        item.addEventListener('click', async () => {
            const fileUrl = item.dataset.file;
            pdfViewerTitle.textContent = item.dataset.title;
            pdfPagesContainer.innerHTML = '<div class="pdf-loading">Загрузка схемы...</div>';
            lightboxTrack.innerHTML = '';
            showScreen('pdf-viewer');

            try {
                const pdfData = await getCachedPdfBuffer(fileUrl);
                const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;
                totalPdfPages = pdf.numPages;
                pdfPagesContainer.innerHTML = '';

                const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
                const renderScale = isIOS ? 1.6 : 2.5;

                for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                    const page = await pdf.getPage(pageNum);
                    const viewport = page.getViewport({ scale: renderScale });

                    const canvas = document.createElement('canvas');
                    const context = canvas.getContext('2d');
                    canvas.width = viewport.width;
                    canvas.height = viewport.height;

                    await page.render({ canvasContext: context, viewport: viewport }).promise;

                    const pageImgUrl = canvas.toDataURL('image/jpeg', 0.9);
                    const slide = document.createElement('div');
                    slide.className = 'lightbox-slide';
                    slide.innerHTML = `<img src="${pageImgUrl}" alt="Страница ${pageNum}">`;
                    lightboxTrack.appendChild(slide);

                    // Управление зумом (щипок 2 пальцами + двойной тап) и сдвигом увеличенной схемы
                    const slideImg = slide.querySelector('img');
                    let scale = 1, posX = 0, posY = 0;
                    let startDist = 0, baseScale = 1;
                    let isPanning = false, startX = 0, startY = 0;
                    let lastTap = 0;

                    function applyTransform(smooth) {
                        slideImg.style.transition = smooth ? 'transform 0.18s ease-out' : 'none';
                        slideImg.style.transform = `translate(${posX}px, ${posY}px) scale(${scale})`;
                        lightboxTrack.style.overflowX = scale > 1.05 ? 'hidden' : 'auto';
                    }

                    slide._resetZoom = () => {
                        scale = 1; posX = 0; posY = 0;
                        applyTransform(false);
                    };

                    slide.addEventListener('touchstart', (e) => {
                        if (e.touches.length === 2) {
                            isPanning = false;
                            baseScale = scale;
                            startDist = Math.hypot(
                                e.touches[0].pageX - e.touches[1].pageX,
                                e.touches[0].pageY - e.touches[1].pageY
                            );
                        } else if (e.touches.length === 1) {
                            const now = Date.now();
                            if (now - lastTap < 300) {
                                if (scale > 1.05) {
                                    scale = 1; posX = 0; posY = 0;
                                } else {
                                    scale = 2.5; posX = 0; posY = 0;
                                }
                                applyTransform(true);
                            } else if (scale > 1.05) {
                                isPanning = true;
                                startX = e.touches[0].pageX - posX;
                                startY = e.touches[0].pageY - posY;
                            }
                            lastTap = now;
                        }
                    }, { passive: true });

                    slide.addEventListener('touchmove', (e) => {
                        if (e.touches.length === 2 && startDist > 0) {
                            const newDist = Math.hypot(
                                e.touches[0].pageX - e.touches[1].pageX,
                                e.touches[0].pageY - e.touches[1].pageY
                            );
                            scale = Math.min(Math.max(1, baseScale * (newDist / startDist)), 4);
                            if (scale === 1) { posX = 0; posY = 0; }
                            applyTransform(false);
                        } else if (e.touches.length === 1 && isPanning && scale > 1.05) {
                            posX = e.touches[0].pageX - startX;
                            posY = e.touches[0].pageY - startY;
                            applyTransform(false);
                        }
                    }, { passive: true });

                    slide.addEventListener('touchend', (e) => {
                        if (e.touches.length < 2) {
                            isPanning = false;
                            if (scale <= 1.05) {
                                scale = 1; posX = 0; posY = 0;
                                applyTransform(true);
                            }
                        }
                    });

                    const pageIdx = pageNum - 1;
                    canvas.addEventListener('click', () => {
                        openLightboxAtPage(pageIdx);
                    });

                    pdfPagesContainer.appendChild(canvas);
                }
            } catch (err) {
                pdfPagesContainer.innerHTML = '<div class="pdf-loading">Не удалось открыть документ</div>';
            }
        });
    });

    backFromPdfBtn.addEventListener('click', () => {
        pdfPagesContainer.innerHTML = '';
        lightboxTrack.innerHTML = '';
        showScreen('resources');
    });


      // === РАЗДЕЛ АВТОБУС (МАРШРУТ № 9) ===
    const btnBus = document.getElementById('btn-bus');
    const backFromBusBtn = document.getElementById('back-from-bus');
    const busFromSelect = document.getElementById('bus-from');
    const busToSelect = document.getElementById('bus-to');
    const busDaySelect = document.getElementById('bus-day');
    const swapStopsBtn = document.getElementById('swap-stops-btn');
    const busResults = document.getElementById('bus-results');

    const busTrips = [
        { days: ['mon_thu', 'fri'], stops: [
            { name: 'ВЗиС 3.2', time: '08:15' },
            { name: 'Офис Краколье', time: '08:40' },
            { name: 'ВЗиС 2.2', time: '08:55' }
        ]},
        { days: ['mon_thu', 'fri'], stops: [
            { name: 'ВЗиС 2.2', time: '09:15' },
            { name: 'ТОЗХ', time: '09:23' },
            { name: 'Офис Лимак', time: '09:32' },
            { name: 'ВЗиС 1.2', time: '09:40' },
            { name: 'Офис Краколье', time: '09:43' },
            { name: 'ВЗиС 1.2', time: '09:46' },
            { name: 'Офис Лимак', time: '09:54' },
            { name: 'ТОЗХ', time: '10:03' },
            { name: 'ВЗиС 2.2', time: '10:11' }
        ]},
        { days: ['mon_thu', 'fri'], stops: [
            { name: 'ВЗиС 2.2', time: '10:30' },
            { name: 'ТОЗХ', time: '10:38' },
            { name: 'Офис Лимак', time: '10:47' },
            { name: 'ВЗиС 1.2', time: '10:55' },
            { name: 'Офис Краколье', time: '10:58' },
            { name: 'ВЗиС 1.2', time: '11:01' },
            { name: 'Офис Лимак', time: '11:09' },
            { name: 'ТОЗХ', time: '11:18' },
            { name: 'ВЗиС 2.2', time: '11:26' }
        ]},
        { days: ['mon_thu', 'fri'], stops: [
            { name: 'ВЗиС 2.2', time: '11:40' },
            { name: 'ТОЗХ', time: '11:48' },
            { name: 'Офис Лимак', time: '11:57' },
            { name: 'ВЗиС 1.2', time: '12:05' },
            { name: 'Офис Краколье', time: '12:08' },
            { name: 'ВЗиС 1.2', time: '12:11' },
            { name: 'Офис Лимак', time: '12:19' },
            { name: 'ТОЗХ', time: '12:28' },
            { name: 'ВЗиС 2.2', time: '12:36' }
        ]},
        { days: ['mon_thu', 'fri'], stops: [
            { name: 'ВЗиС 2.2', time: '13:50' },
            { name: 'ТОЗХ', time: '13:58' },
            { name: 'Офис Лимак', time: '14:07' },
            { name: 'ВЗиС 1.2', time: '14:15' },
            { name: 'Офис Краколье', time: '14:18' },
            { name: 'ВЗиС 1.2', time: '14:21' },
            { name: 'Офис Лимак', time: '14:29' },
            { name: 'ТОЗХ', time: '14:38' },
            { name: 'ВЗиС 2.2', time: '14:46' }
        ]},
        { days: ['mon_thu', 'fri'], stops: [
            { name: 'ВЗиС 2.2', time: '15:00' },
            { name: 'ТОЗХ', time: '15:08' },
            { name: 'Офис Лимак', time: '15:17' },
            { name: 'ВЗиС 1.2', time: '15:25' },
            { name: 'Офис Краколье', time: '15:28' },
            { name: 'ВЗиС 1.2', time: '15:31' },
            { name: 'Офис Лимак', time: '15:39' },
            { name: 'ТОЗХ', time: '15:48' },
            { name: 'ВЗиС 2.2', time: '15:56' }
        ]},
        { days: ['mon_thu', 'fri'], stops: [
            { name: 'ВЗиС 2.2', time: '16:10' },
            { name: 'ТОЗХ', time: '16:18' },
            { name: 'Офис Лимак', time: '16:27' },
            { name: 'ВЗиС 1.2', time: '16:35' },
            { name: 'Офис Краколье', time: '16:38' },
            { name: 'ВЗиС 1.2', time: '16:41' },
            { name: 'Офис Лимак', time: '16:49' },
            { name: 'ТОЗХ', time: '16:58' },
            { name: 'ВЗиС 2.2', time: '17:06' }
        ]},
        { days: ['mon_thu'], stops: [
            { name: 'ВЗиС 2.2', time: '18:05' },
            { name: 'Офис Краколье', time: '18:20' },
            { name: 'ВЗиС 3.2', time: '18:45' }
        ]},
        { days: ['fri'], stops: [
            { name: 'ВЗиС 2.2', time: '16:50' },
            { name: 'Офис Краколье', time: '17:05' }
        ]}
    ];

    const uniqueStops = ['ВЗиС 2.2', 'ТОЗХ', 'Офис Лимак', 'ВЗиС 1.2', 'Офис Краколье', 'ВЗиС 3.2'];

    if (busFromSelect && busToSelect) {
        uniqueStops.forEach((stop) => {
            busFromSelect.add(new Option(stop, stop));
            busToSelect.add(new Option(stop, stop));
        });
        busFromSelect.value = 'ВЗиС 2.2';
        busToSelect.value = 'Офис Краколье';

        if (new Date().getDay() === 5 && busDaySelect) {
            busDaySelect.value = 'fri';
        }
    }

    function timeToMinutes(t) {
        const [h, m] = t.split(':').map(Number);
        return h * 60 + m;
    }

    function renderBusSchedule() {
        if (!busFromSelect || !busToSelect || !busResults) return;
        const from = busFromSelect.value;
        const to = busToSelect.value;
        const day = busDaySelect.value;

        if (from === to) {
            busResults.innerHTML = '<div class="bus-empty">Выберите разные точки отправления и прибытия</div>';
            return;
        }

        const now = new Date();
        const nowMinutes = now.getHours() * 60 + now.getMinutes();
        const matches = [];

        busTrips.forEach((trip) => {
            if (!trip.days.includes(day)) return;

            for (let i = 0; i < trip.stops.length; i++) {
                if (trip.stops[i].name !== from) continue;
                for (let j = i + 1; j < trip.stops.length; j++) {
                    if (trip.stops[j].name === to) {
                        const depMin = timeToMinutes(trip.stops[i].time);
                        const arrMin = timeToMinutes(trip.stops[j].time);
                        matches.push({
                            dep: trip.stops[i].time,
                            arr: trip.stops[j].time,
                            depMin,
                            duration: arrMin - depMin
                        });
                        break;
                    }
                }
            }
        });

        matches.sort((a, b) => a.depMin - b.depMin);

        if (matches.length === 0) {
            busResults.innerHTML = '<div class="bus-empty">Прямых рейсов между этими точками в выбранный день нет</div>';
            return;
        }

        let nextFound = false;
        busResults.innerHTML = matches.map((item) => {
            const isNext = !nextFound && item.depMin >= nowMinutes;
            if (isNext) nextFound = true;

            return `
                <div class="trip-card ${isNext ? 'next-trip' : ''}">
                    ${isNext ? '<span class="trip-badge">Ближайший рейс</span>' : ''}
                    <div class="trip-times">
                        <div class="time-block">
                            <span class="time-big">${item.dep}</span>
                            <span class="time-caption">Отправление</span>
                        </div>
                        <span class="trip-duration">${item.duration} мин</span>
                        <div class="time-block" style="text-align: right;">
                            <span class="time-big">${item.arr}</span>
                            <span class="time-caption">Прибытие</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    if (btnBus) {
        btnBus.addEventListener('click', () => {
            showScreen('bus');
            renderBusSchedule();
        });
    }

    if (backFromBusBtn) {
        backFromBusBtn.addEventListener('click', () => {
            showScreen('main');
        });
    }

    if (swapStopsBtn) {
        swapStopsBtn.addEventListener('click', () => {
            const temp = busFromSelect.value;
            busFromSelect.value = busToSelect.value;
            busToSelect.value = temp;
            renderBusSchedule();
        });
    }

    if (busFromSelect) busFromSelect.addEventListener('change', renderBusSchedule);
    if (busToSelect) busToSelect.addEventListener('change', renderBusSchedule);
    if (busDaySelect) busDaySelect.addEventListener('change', renderBusSchedule);

      // === КРАСИВЫЕ КАСТОМНЫЕ ВЫПАДАЮЩИЕ СПИСКИ (iOS STYLE) ===
    function initCustomSelects() {
        const selects = [busFromSelect, busToSelect, busDaySelect].filter(Boolean);

        selects.forEach((select) => {
            select.classList.add('hidden');

            const wrapper = document.createElement('div');
            wrapper.className = 'custom-dropdown';

            const trigger = document.createElement('button');
            trigger.type = 'button';
            trigger.className = 'dropdown-trigger';
            trigger.innerHTML = `
                <span class="dropdown-value"></span>
                <svg class="dropdown-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            `;

            const menu = document.createElement('div');
            menu.className = 'dropdown-menu hidden';

            wrapper.appendChild(trigger);
            wrapper.appendChild(menu);
            select.parentNode.appendChild(wrapper);

            function syncUI() {
                const currentOption = select.options[select.selectedIndex];
                if (currentOption) {
                    trigger.querySelector('.dropdown-value').textContent = currentOption.text;
                }

                menu.innerHTML = '';
                Array.from(select.options).forEach((opt) => {
                    const item = document.createElement('button');
                    item.type = 'button';
                    item.className = 'dropdown-option' + (opt.value === select.value ? ' selected' : '');
                    item.textContent = opt.text;

                    item.addEventListener('click', (e) => {
                        e.stopPropagation();
                        select.value = opt.value;
                        select.dispatchEvent(new Event('change'));
                        wrapper.classList.remove('open');
                        menu.classList.add('hidden');
                    });

                    menu.appendChild(item);
                });
            }

            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = !menu.classList.contains('hidden');

                // Закрываем все открытые списки
                document.querySelectorAll('.custom-dropdown').forEach((d) => {
                    d.classList.remove('open');
                    d.querySelector('.dropdown-menu').classList.add('hidden');
                });

                if (!isOpen) {
                    syncUI();
                    wrapper.classList.add('open');
                    menu.classList.remove('hidden');
                }
            });

            select.addEventListener('change', syncUI);
            select._syncCustomUI = syncUI;
            syncUI();
        });

        // Закрывать выпадающий список при клике в любое пустое место экрана
        document.addEventListener('click', () => {
            document.querySelectorAll('.custom-dropdown').forEach((d) => {
                d.classList.remove('open');
                d.querySelector('.dropdown-menu').classList.add('hidden');
            });
        });
    }

    initCustomSelects();

    // Обновляем красивый текст при нажатии на кнопку "Поменять местами"
    if (swapStopsBtn) {
        swapStopsBtn.addEventListener('click', () => {
            if (busFromSelect._syncCustomUI) busFromSelect._syncCustomUI();
            if (busToSelect._syncCustomUI) busToSelect._syncCustomUI();
        });
    }

    // 13. Восстановление последнего открытого экрана при обновлении страницы
    if (localStorage.getItem('isLoggedIn') === 'true') {
        selectedInstallation = localStorage.getItem('savedInstallation') || '';
        selectedGpa = localStorage.getItem('savedGpa') || '';

        if (selectedInstallation) {
            remarkScreenTitle.textContent = selectedInstallation;
        }
        if (selectedInstallation && selectedGpa) {
            defectScreenTitle.textContent = selectedInstallation + '  ' + selectedGpa;
        }

        const savedScreen = localStorage.getItem('activeScreen') || 'main';
        showScreen(savedScreen);
        if (savedScreen === 'bus') {
            renderBusSchedule();
        }
    }
});
