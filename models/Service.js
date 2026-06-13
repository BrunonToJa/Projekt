const db = require('../database');

class Service {
    static getAll(callback) {
        db.all('SELECT * FROM services ORDER BY id DESC', callback);
    }

    static getById(id, callback) {
        db.get('SELECT * FROM services WHERE id = ?', [id], callback);
    }

    static create(data, callback) {
        const { name, description, price, duration } = data;
        db.run(
            'INSERT INTO services (name, description, price, duration) VALUES (?, ?, ?, ?)',
            [name, description, price, duration],
            callback
        );
    }

    static update(id, data, callback) {
        const { name, description, price, duration } = data;
        db.run(
            'UPDATE services SET name = ?, description = ?, price = ?, duration = ? WHERE id = ?',
            [name, description, price, duration, id],
            callback
        );
    }

    static delete(id, callback) {
        db.run('DELETE FROM services WHERE id = ?', [id], callback);
    }
}

module.exports = Service;