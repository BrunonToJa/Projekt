const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Blad polaczenia z baza danych:', err.message);
    } else {
        console.log('Polaczono z baza SQLite');
    }
});

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS services (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT NOT NULL,
            price REAL NOT NULL,
            duration INTEGER NOT NULL
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS reservations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            service_id INTEGER NOT NULL,
            first_name TEXT NOT NULL,
            last_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            reservation_date TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'oczekujaca',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(service_id) REFERENCES services(id)
        )
    `);

    db.get(`SELECT COUNT(*) AS count FROM services`, (err, row) => {
        if (!err && row.count === 0) {
            db.run(`
                INSERT INTO services (name, description, price, duration)
                VALUES 
                ('Strzyzenie meskie', 'Klasyczne strzyzenie wlosow', 60, 30),
                ('Koloryzacja', 'Farbowanie wlosow', 180, 120),
                ('Konsultacja', 'Krotka konsultacja z pracownikiem', 50, 20),
                ('Modelowanie', 'Modelowanie i stylizacja fryzury', 80, 45),
                ('Pielegnacja', 'Zabieg pielegnacyjny na wlosy', 120, 60)
            `);
        }
    });
});

module.exports = db;