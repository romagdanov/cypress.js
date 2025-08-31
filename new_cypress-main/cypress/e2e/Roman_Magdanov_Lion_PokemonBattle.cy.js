describe('Проверка покупки нового аватара для своего тренера ', function () {

    it('Сквозное тестирование покупки аватара для тренера', function () {
        cy.visit('https://pokemonbattle.ru'); // Заходим на сайт pokemonbattle.ru
        cy.get('.MuiButton-root').should('have.css', 'background-color', 'rgb(237, 111, 45)').contains('Войти').should('be.visible'); // Проверяем согласно дизайну в Figma дизайн кнопки "Войти" и она видна пользователю, так же проверяем наличие текста
        cy.get('.style_fix_1').should('have.css', 'color', 'rgb(128, 128, 128)').contains('Зарегистрироваться').should('be.visible'); // Проверяем согласно дизайну в Figma дизайн кнопки "Зарегистрироваться" и она видна пользователю, так же проверяем наличие текста
        cy.get('#k_email').type('USER_LOGIN') // Вводим верный логин
        cy.get('#k_password').type('USER_PASSWORD') // Вводим верный пароль
        cy.get('.MuiButton-root').click(); // Нажимаем кнопку "Войти" и после успешной авторизации переходим на главную страницу
        cy.get('.header_card_trainer').should('be.visible').click(); // Находим иконку тренера, проверяем, что она видна пользователю и нажимаем на неё
        cy.get('[data-qa="shop"]').should('be.visible').click(); // Находим кнопку "Смена аватара", проверяем, что она видна пользователю и нажимаем на неё
        cy.get('.shop__list > :nth-child(1)').should('be.visible'); //Выбираем доступный для покупки аватар, имеющий класс "available"
        cy.get(':nth-child(1) > .shop__button').should('be.visible').click(); // Находим кнопку "Купить", проверяем, что она видна пользователю и нажимаем на неё
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4916592289993918') // Вводим в графу для ввода номера банковской карты тестовый номер карты, согласно алгоритму Луна
        cy.get(':nth-child(1) > .style_1_base_input').type('12/29') // Вводим срок действия карты, исходя из требований, указанных в документации разработчиком
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125') // Вводим CVC, указанный в документации для успешной покупки
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('BOMBARDIRO CROCODILO') // Вводим имя владельца карты
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').should('be.visible').click(); // Находим кнопку "Оплатить", проверяем, что она видна пользователю и нажимаем на неё
        cy.get('.style_1_base_input').type('56456') // Вводим код из смс, указанный в документации разработчиком        
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').should('be.visible').click(); // Нажимаем отправить
        cy.get('.payment_status_back').should('be.visible').click(); // Нажимаем кнопку "Вернуться в магазин"
    })
})

