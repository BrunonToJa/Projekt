const db = require('../database');

class Reservation {
    static getAll(callback) {
        db.all(`
            SELECT reservations.*, services.name AS service_name
            FROM reservations
            JOIN services ON reservations.service_id = services.id
            ORDER BY reservations.created_at DESC
        `, callback);
    }

    static create(data, callback) {
        const {
            service_id,
            first_name,
            last_name,
            email,
            phone,
            reservation_date
        } = data;

        db.run(`
            INSERT INTO reservations 
            (service_id, first_name, last_name, email, phone, reservation_date)
            VALUES (?, ?, ?, ?, ?, ?)
        `, [service_id, first_name, last_name, email, phone, reservation_date], callback);
    }

    static updateStatus(id, status, callback) {
        db.run(
            'UPDATE reservations SET status = ? WHERE id = ?',
            [status, id],
            callback
        );
    }

    static delete(id, callback) {
        db.run('DELETE FROM reservations WHERE id = ?', [id], callback);
    }
}

module.exports = Reservation;