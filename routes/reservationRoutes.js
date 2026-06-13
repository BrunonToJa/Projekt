const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const reservationController = require('../controllers/reservationController');

router.get('/new', reservationController.showReservationForm);

router.post(
    '/',
    [
        body('service_id').notEmpty().withMessage('Wybierz usluge'),
        body('first_name').isLength({ min: 2 }).withMessage('Imie musi miec minimum 2 znaki'),
        body('last_name').isLength({ min: 2 }).withMessage('Nazwisko musi miec minimum 2 znaki'),
        body('email').isEmail().withMessage('Podaj poprawny adres email'),
        body('phone').isLength({ min: 9 }).withMessage('Telefon musi miec minimum 9 znakow'),
        body('reservation_date').notEmpty().withMessage('Wybierz date wizyty')
    ],
    reservationController.createReservation
);

module.exports = router;