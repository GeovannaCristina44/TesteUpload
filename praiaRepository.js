import servidor from './servidor.js';

export function listarPraia(req, res) {
  servidor.query('SELECT * FROM praia', ( results) => {
    res.json(results);
  });
}

export function inserirPraia(req, res) {
  const { nm_praia, vl_passagem, dt_calor, cor_daagua, bt_poluida, bt_muitocheia } = req.body;

  const sql = `INSERT INTO praia (nm_praia, vl_passagem, dt_calor, cor_daagua, bt_poluida, bt_muitocheia) 
  VALUES (?, ?, ?, ?, ?, ?)`;

  servidor.query(sql, [nm_praia, vl_passagem, dt_calor, cor_daagua, bt_poluida, bt_muitocheia], ( result) => {
    res.status(201).json({ id: result.insertId, ...req.body });
  });
}
