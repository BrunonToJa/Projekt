const { validationResult } = require('express-validator');
const Service = require('../models/Service');

exports.listServices = (req, res) => {
    Service.getAll((err, services) => {
        if (err) {
            return res.status(500).render('error', { message: 'B³¹d pobierania us³ug' });
        }

        res.render('services', { services });
    });
};

exports.showCreateForm = (req, res) => {
    res.render('service-form', {
        service: {},
        errors: [],
        action: '/admin/services'
    });
};

exports.createService = (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.render('service-form', {
            service: req.body,
            errors: errors.array(),
            action: '/admin/services'
        });
    }

    Service.create(req.body, (err) => {
        if (err) {
            return res.status(500).render('error', { message: 'B³¹d dodawania us³ugi' });
        }

        res.redirect('/admin/services');
    });
};

exports.showEditForm = (req, res) => {
    Service.getById(req.params.id, (err, service) => {
        if (err || !service) {
            return res.status(404).render('error', { message: 'Nie znaleziono us³ugi' });
        }

        res.render('service-form', {
            service,
            errors: [],
            action: `/admin/services/${service.id}?_method=PUT`
        });
    });
};

exports.updateService = (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.render('service-form', {
            service: { ...req.body, id: req.params.id },
            errors: errors.array(),
            action: `/admin/services/${req.params.id}?_method=PUT`
        });
    }

    Service.update(req.params.id, req.body, (err) => {
        if (err) {
            return res.status(500).render('error', { message: 'B³¹d edycji us³ugi' });
        }

        res.redirect('/admin/services');
    });
};

exports.deleteService = (req, res) => {
    Service.delete(req.params.id, (err) => {
        if (err) {
            return res.status(500).render('error', { message: 'Nie mo¿na usun¹æ us³ugi' });
        }

        res.redirect('/admin/services');
    });
};

exports.listAdminServices = (req, res) => {
    Service.getAll((err, services) => {
        if (err) {
            return res.status(500).render('error', { message: 'Blad pobierania uslug' });
        }

        res.render('admin-services', { services });
    });
};