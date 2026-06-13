const { validationResult } = require('express-validator');
const Service = require('../models/Service');
const Reservation = require('../models/Reservation');

exports.showReservationForm = (req, res) => {
    Service.getAll((err, services) => {
        if (err) {
            return res.status(500).render('error', { message: 'B³¹d pobierania us³ug' });
        }

        res.render('reservation-form', {
            services,
            errors: [],
            formData: {}
        });
    });
};

exports.createReservation = (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        Service.getAll((err, services) => {
            return res.render('reservation-form', {
                services,
                errors: errors.array(),
                formData: req.body
            });
        });
    } else {
        Reservation.create(req.body, (err) => {
            if (err) {
                return res.status(500).render('error', { message: 'B³¹d zapisu rezerwacji' });
            }

            res.render('reservation-success');
        });
    }
};

exports.listReservations = (req, res) => {
    Reservation.getAll((err, reservations) => {
        if (err) {
            return res.status(500).render('error', { message: 'B³¹d pobierania rezerwacji' });
        }

        res.render('admin-reservations', { reservations });
    });
};

exports.updateStatus = (req, res) => {
    Reservation.updateStatus(req.params.id, req.body.status, (err) => {
        if (err) {
            return res.status(500).render('error', { message: 'B³¹d zmiany statusu' });
        }

        res.redirect('/admin/reservations');
    });
};

exports.deleteReservation = (req, res) => {
    Reservation.delete(req.params.id, (err) => {
        if (err) {
            return res.status(500).render('error', { message: 'B³¹d usuwania rezerwacji' });
        }

        res.redirect('/admin/reservations');
    });
};