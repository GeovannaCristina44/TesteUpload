import servidor from './servidor.js';

export function listarFutebol(req, res) {
  servidor.query('SELECT * FROM futebol', (results) => {
    res.json(results);
  });
}

export function inserirFutebol(req, res) {
  const { nm_time, qtd_titulos, dt_fundacao, bt_mundial, nm_treinador } = req.body;

  const sql = `INSERT INTO futebol (nm_time, qtd_titulos, dt_fundacao, bt_mundial, nm_treinador) 
  VALUES (?, ?, ?, ?, ?)`;

  servidor.query(sql, [nm_time, qtd_titulos, dt_fundacao, bt_mundial, nm_treinador], ( result) => {
    res.status(201).json({ id: result.insertId, ...req.body });
  });
}
