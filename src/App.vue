<template>
    <div>
        <header ref="header" class="site-header" @keydown.esc="escapeMenu">
            <div class="container nav">
                <RouterLink class="brand" to="#top" @click="closeMenu"
                    ><span class="brand-mark"></span>NOVA</RouterLink
                >
                <button
                    ref="toggle"
                    class="menu-toggle"
                    type="button"
                    :aria-expanded="menuOpen"
                    aria-controls="main-menu"
                    aria-label="Меню"
                    @click="toggleMenu"
                >
                    {{ menuOpen ? "×" : "☰" }}
                </button>
                <nav
                    ref="menu"
                    id="main-menu"
                    class="nav-links"
                    :class="{ open: menuOpen }"
                    :inert="!desktop && !menuOpen"
                    aria-label="Основная навигация"
                >
                    <div
                        class="nav-item"
                        @mouseenter="desktop && enter('services')"
                        @mouseleave="desktop && leave('services')"
                        @focusout="blurMenu"
                    >
                        <button
                            type="button"
                            :aria-expanded="openSubmenu === 'services'"
                            @click="toggleSubmenu('services', $event)"
                            aria-controls="links-services"
                        >
                            Услуги ⌄
                        </button>
                        <div
                            class="dropdown"
                            id="links-services"
                            :class="{ expanded: openSubmenu === 'services' }"
                        >
                            <RouterLink to="#skills" @click="closeMenu">Исследования</RouterLink>
                            <RouterLink to="#services" @click="closeMenu">Проектирование</RouterLink>
                            <RouterLink to="#expert" @click="closeMenu">Разработка</RouterLink>
                            <RouterLink to="#plans" @click="closeMenu">Поддержка</RouterLink>
                        </div>
                    </div>
                    <RouterLink to="#plans" @click="closeMenu">Тарифы</RouterLink>
                    <div
                        class="nav-item"
                        @mouseenter="desktop && enter('studio')"
                        @mouseleave="desktop && leave('studio')"
                        @focusout="blurMenu"
                    >
                        <button
                            type="button"
                            :aria-expanded="openSubmenu === 'studio'"
                            @click="toggleSubmenu('studio', $event)"
                            aria-controls="links-studio"
                        >
                            Студия ⌄
                        </button>
                        <div
                            class="dropdown"
                            id="links-studio"
                            :class="{ expanded: openSubmenu === 'studio' }"
                        >
                            <RouterLink to="#team" @click="closeMenu">Команда</RouterLink>
                            <RouterLink to="#reviews" @click="closeMenu">Отзывы</RouterLink>
                            <RouterLink to="#clients" @click="closeMenu">Клиенты</RouterLink>
                        </div>
                    </div>
                    <RouterLink to="#cases" @click="closeMenu">Кейсы</RouterLink>
                    <RouterLink to="#faq" @click="closeMenu">FAQ</RouterLink>
                    <RouterLink to="#contact" @click="closeMenu">Контакты</RouterLink>
                </nav>
                <button class="btn" type="button" @click="openContact">Связь с нами ↗</button>
            </div>
        </header>
        <main>
            <section id="top" class="hero">
                <video
                    @play="paused = false"
                    @pause="paused = true"
                    ref="movie"
                    class="hero-video"
                    aria-hidden="true"
                    autoplay
                    muted
                    loop
                    playsinline
                >
                    <source :src="video" type="video/mp4" />
                </video>
                <button
                    type="button"
                    class="movie-button"
                    :aria-label="paused ? 'Включить видео' : 'Приостановить видео'"
                    @click="toggleVideo"
                >
                    {{ paused ? "▶" : "Ⅱ" }}
                </button>
                <div class="hero-inner container">
                    <div class="hero-grid">
                        <div>
                            <div class="eyebrow">Студия цифровых продуктов</div>
                            <h1>Создаём сайты<br />и <em>приложения</em></h1>
                            <p>
                                Изучаем привычки людей и проектируем сервисы для покупок, учёбы и поездок.
                            </p>
                            <div class="hero-actions">
                                <RouterLink class="btn" to="#plans">Смотреть тарифы ↓</RouterLink>
                                <RouterLink to="#cases">Наши кейсы ↗</RouterLink>
                            </div>
                        </div>
                        <div class="showcase">
                            <svg class="orbit" viewBox="-300 -190 600 380" aria-hidden="true">
                                <defs>
                                    <linearGradient id="wave" x2="1" y2="1">
                                        <stop stop-color="#dcf" />
                                        <stop offset=".4" stop-color="#9073ff" />
                                        <stop offset=".7" stop-color="#4c37f9" />
                                        <stop offset="1" stop-color="#ff897a" />
                                    </linearGradient>
                                </defs>
                                <g
                                    fill="none"
                                    stroke="url(#wave)"
                                    stroke-width="1.6"
                                    transform="rotate(-22)"
                                >
                                    <ellipse
                                        v-for="ring in 58"
                                        :key="ring"
                                        :rx="152"
                                        :ry="76"
                                        :transform="`translate(${(ring - 30) * 5} ${35 * Math.sin((ring - 1) / 9)}) rotate(${(ring - 1) * 2.8})`"
                                    />
                                </g>
                            </svg>
                            <div class="hero-metrics">
                                <div v-for="metric in metrics" :key="metric.value" class="metric">
                                    <strong>{{ metric.value }}</strong
                                    ><span>{{ metric.label }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="skills" class="competencies">
                <div class="container">
                    <div class="section-head">
                        <div><h2 class="section-title">Что мы умеем</h2></div>
                        <p class="section-lead">
                            Дизайнеры и разработчики вместе ведут проект от первого интервью до запуска.
                        </p>
                    </div>
                    <div class="competency-grid">
                        <!-- v-for создаёт по карточке на каждый элемент массива из content.js. -->
                        <article v-for="item in competencies" :key="item.title" class="competency">
                            <div class="icon">{{ item.icon }}</div>
                            <h3>{{ item.title }}</h3>
                            <p>{{ item.text }}</p>
                        </article>
                    </div>
                </div>
            </section>

            <section id="services" class="services">
                <div class="container">
                    <div class="section-head">
                        <div><h2 class="section-title">Как проходит проект</h2></div>
                        <p class="section-lead">Восемь этапов на примере сервиса доставки.</p>
                    </div>
                    <div class="service-grid">
                        <article v-for="(item, index) in stages" :key="item.title" class="service-card">
                            <b>0{{ index + 1 }} / 08</b>
                            <h3>{{ item.title }}</h3>
                            <p>{{ item.text }}</p>
                        </article>
                    </div>
                </div>
            </section>

            <section id="expert" class="expertise">
                <div class="container expertise-grid">
                    <div>
                        <h2 class="section-title">Что изменилось после запуска</h2>
                        <p class="section-lead">
                            Сравнили первые шесть недель с прошлым периодом. Покупатели чаще завершают заказ
                            и реже звонят в поддержку.
                        </p>
                        <div class="results">
                            <span v-for="result in results" :key="result">{{ result }}</span>
                        </div>
                        <RouterLink class="btn btn--coral" to="#contact">Получить консультацию</RouterLink>
                    </div>
                    <div role="img" class="dashboard" aria-label="Декоративный макет аналитической панели">
                        <div class="dashboard-top"><span>NOVA / analytics</span><span>live ●</span></div>
                        <div class="chart"><i v-for="bar in 6" :key="bar" class="bar"></i></div>
                        <div class="dashboard-badge">+38% конверсия</div>
                    </div>
                </div>
            </section>

            <section id="plans" class="pricing">
                <div class="container">
                    <div class="section-head">
                        <div><h2 class="section-title">Тарифы</h2></div>
                        <p class="section-lead">Выберите формат работы под свой этап запуска.</p>
                    </div>
                    <div class="price-grid">
                        <article
                            v-for="plan in plans"
                            :key="plan.name"
                            class="price-card"
                            :class="{ featured: plan.featured }"
                        >
                            <h3>{{ plan.name }}</h3>
                            <p>{{ plan.description }}</p>
                            <div class="price">
                                {{ plan.price }} <small>{{ plan.period }}</small>
                            </div>
                            <ul>
                                <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
                            </ul>
                            <button
                                class="btn"
                                :class="{ 'btn--outline': !plan.featured }"
                                type="button"
                                @click="openContact"
                            >
                                Обсудить {{ plan.name }}
                            </button>
                        </article>
                    </div>
                </div>
            </section>

            <section class="facts">
                <div class="container">
                    <h2 class="section-title">Сколько времени займёт работа?</h2>
                    <div class="facts-grid">
                        <article v-for="fact in facts" :key="fact.title" class="fact">
                            <strong>{{ fact.value }}</strong>
                            <h3>{{ fact.title }}</h3>
                        </article>
                    </div>
                </div>
            </section>

            <section id="team" class="team">
                <div class="container">
                    <div class="section-head">
                        <div><h2 class="section-title">Команда NOVA</h2></div>
                        <p class="section-lead">На созвонах вы общаетесь напрямую с авторами проекта.</p>
                    </div>
                    <div class="team-grid">
                        <article v-for="person in team" :key="person.name" class="person">
                            <div class="person-avatar" aria-hidden="true">{{ person.initials }}</div>
                            <div class="person-info">
                                <b>{{ person.name }}</b
                                ><span>{{ person.role }}</span>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            <section id="cases" class="cases">
                <div class="container">
                    <div class="section-head">
                        <div><h2 class="section-title">Последние кейсы</h2></div>
                        <p class="section-lead">Пять сервисов для повседневных задач.</p>
                    </div>
                    <div class="case-grid">
                        <article v-for="item in cases" :key="item.title" class="case">
                            <b>{{ item.category }}</b>
                            <h3>{{ item.title }}</h3>
                        </article>
                    </div>
                </div>
            </section>

            <section id="reviews" class="reviews">
                <div class="container">
                    <div class="section-head">
                        <div><h2 class="section-title">Отзывы</h2></div>
                    </div>
                    <div class="review-shell" aria-live="polite">
                        <div :key="reviewIndex" class="slide">
                            <blockquote class="review-quote">{{ reviews[reviewIndex].quote }}</blockquote>
                            <div class="review-author">{{ reviews[reviewIndex].author }}</div>
                        </div>
                        <div class="review-controls">
                            <button
                                class="round-btn"
                                type="button"
                                aria-label="Предыдущий отзыв"
                                @click="previousReview"
                            >
                                ←</button
                            ><span>0{{ reviewIndex + 1 }} / 0{{ reviews.length }}</span
                            ><button
                                class="round-btn"
                                type="button"
                                aria-label="Следующий отзыв"
                                @click="nextReview"
                            >
                                →
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <section id="clients" class="clients">
                <div class="container">
                    <div class="section-head">
                        <div><h2 class="section-title">Наши клиенты</h2></div>
                    </div>
                    <div class="client-row">
                        <div v-for="client in clientsA" :key="client">{{ client }}</div>
                    </div>
                    <div class="client-row client-row--second">
                        <div v-for="client in clientsB" :key="client">{{ client }}</div>
                    </div>
                </div>
            </section>

            <section id="faq" class="faq">
                <div class="container">
                    <div class="section-head">
                        <div><h2 class="section-title">Частые вопросы</h2></div>
                    </div>
                    <div class="faq-list">
                        <details
                            v-for="(item, index) in faq"
                            :key="item.question"
                            class="faq-item"
                            :open="index === 0"
                        >
                            <summary>{{ item.question }}</summary>
                            <p>{{ item.answer }}</p>
                        </details>
                    </div>
                </div>
            </section>

            <section id="contact" class="contact">
                <div class="container contact-grid">
                    <div>
                        <h2 class="section-title">Расскажите, что нужно запустить.</h2>
                        <p class="section-lead">Ответим в течение рабочего дня.</p>
                        <h3>+7 000 000-00-00<br />hello@nova-lab.example</h3>
                    </div>
                    <ContactForm />
                </div>
            </section>
        </main>
        <footer class="site-footer">
            <div class="container footer-row">
                <span>© 2026 NOVA/ digital product lab</span><span>hello@nova-lab.example</span
                ><RouterLink to="#top">Наверх ↑</RouterLink>
            </div>
        </footer>
        <ContactModal />
    </div>
</template>

<script>
import {options} from "./page.js";
export default {...options};
</script>
