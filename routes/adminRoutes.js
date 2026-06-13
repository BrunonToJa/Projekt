const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const serviceController = require('../controllers/serviceController');
const reservationController = require('../controllers/reservationController');

const serviceValidation = [
    body('name').isLength({ min: 3 }).withMessage('Nazwa us³ugi musi mieæ minimum 3 znaki'),
    body('description').isLength({ min: 5 }).withMessage('Opis musi mieæ minimum 5 znaków'),
    body('price').isFloat({ min: 1 }).withMessage('Cena musi byæ wiêksza od 0'),
    body('duration').isInt({ min: 5 }).withMessage('Czas trwania musi mieæ minimum 5 minut')
];

router.get('/', (req, res) => {
    res.render('admin');
});

router.get('/services', serviceController.listAdminServices);
router.get('/services/new', serviceController.showCreateForm);
router.post('/services', serviceValidation, serviceController.createService);
router.get('/services/:id/edit', serviceController.showEditForm);
router.put('/services/:id', serviceValidation, serviceController.updateService);
router.delete('/services/:id', serviceController.deleteService);

router.get('/reservations', reservationController.listReservations);
router.put('/reservations/:id/status', reservationController.updateStatus);
router.delete('/reservations/:id', reservationController.deleteReservation);

module.exports = router;