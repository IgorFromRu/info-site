// JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Мобильное меню
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-nav-links');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Адаптивное скрытие шапки
    let lastScroll = 0;
    const header = document.querySelector('.header');
    const scrollThreshold = 30;

    if (header) {
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

            if (currentScroll <= 0) {
                header.classList.remove('hide');
                lastScroll = currentScroll;
                return;
            }

            if (Math.abs(currentScroll - lastScroll) < scrollThreshold) return;

            // На мобильных скрываем только при скролле вниз
            if (window.innerWidth <= 768) {
                if (currentScroll > lastScroll && currentScroll > 100) {
                    header.classList.add('hide');
                } else if (currentScroll < lastScroll) {
                    header.classList.remove('hide');
                }
            }
            // На десктопах обычное поведение
            else {
                if (currentScroll > lastScroll && currentScroll > header.offsetHeight) {
                    header.classList.add('hide');
                } else if (currentScroll < lastScroll) {
                    header.classList.remove('hide');
                }
            }

            lastScroll = currentScroll;
        });
    }
});

// Функции для работы модального окна
function openContactModal() {
    document.getElementById('contactModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('contactModal').style.display = 'none';
}

function submitCallback() {
    const name = document.getElementById('callback-name').value;
    const phone = document.getElementById('callback-phone').value;

    if(name && phone) {
        // Перенаправляем на страницу успеха с параметрами
        window.location.href = `/success?name=${encodeURIComponent(name)}&phone=${encodeURIComponent(phone)}`;
    } else {
        alert('Пожалуйста, заполните все поля.');
    }
}

// Закрытие модального окна при клике вне его
window.onclick = function(event) {
    const modal = document.getElementById('contactModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Скрипт для работы меню
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-nav');

    // Открытие/закрытие мобильного меню
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }

    // Скрытие шапки при скролле
    let lastScroll = 0;
    const header = document.querySelector('.header');
    const scrollThreshold = 30;

    if (header) {
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

            if (currentScroll <= 0) {
                header.classList.remove('hide');
                lastScroll = currentScroll;
                return;
            }

            if (Math.abs(currentScroll - lastScroll) < scrollThreshold) return;

            // На мобильных скрываем только при скролле вниз
            if (window.innerWidth <= 768) {
                if (currentScroll > lastScroll && currentScroll > 100) {
                    header.classList.add('hide');
                    mobileMenu.classList.remove('active'); // Закрываем меню при скролле
                } else if (currentScroll < lastScroll) {
                    header.classList.remove('hide');
                }
            }
            // На десктопах обычное поведение
            else {
                if (currentScroll > lastScroll && currentScroll > header.offsetHeight) {
                    header.classList.add('hide');
                } else if (currentScroll < lastScroll) {
                    header.classList.remove('hide');
                }
            }

            lastScroll = currentScroll;
        });
    }
});

document.getElementById('callback-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Предотвращаем стандартную отправку

    const formData = {
        name: document.getElementById('callback-name').value,
        phone: document.getElementById('callback-phone').value
    };

    fetch('/submit-request', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
        .then(response => {
            if (response.ok) {
                window.location.href = '/success';
            } else {
                alert('Ошибка при отправке формы');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Произошла ошибка');
        });
});