const express = require('express');
const path = require('path');
const methodOverride = require('method-override');

const indexRouter = require('./routes/index');
const serviceRoutes = require('./routes/serviceRoutes');
const reservationRoutes = require('./routes/reservationRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride('_method'));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/services', serviceRoutes);
app.use('/reservations', reservationRoutes);
app.use('/admin', adminRoutes);

app.use((req, res) => {
    res.status(404).render('error', {
        message: 'Nie znaleziono strony'
    });
});

module.exports = app;