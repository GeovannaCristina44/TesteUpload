import servidor from './servidor.js';

export function listarEstados(req, res) {
  servidor.query('SELECT * FROM estados', (results) => {
    res.json(results);
  });
}

export function inserirEstados(req, res) {
  const { nm_estado, nm_capital, dt_surgiu, tp_distancia, bt_famoso, num_habitantes } = req.body;

  const sql = `INSERT INTO estados (nm_estado, nm_capital, dt_surgiu, tp_distancia, bt_famoso, num_habitantes) 
  VALUES (?, ?, ?, ?, ?, ?)`;

  servidor.query(sql, [nm_estado, nm_capital, dt_surgiu, tp_distancia, bt_famoso, num_habitantes], ( result) => {
    res.status(201).json({ id: result.insertId, ...req.body });
  });
}
