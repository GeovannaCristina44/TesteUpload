import servidor from './servidor.js';

export function listarMercado(req, res) {
  servidor.query('SELECT * FROM mercado', ( results) => {
    res.json(results);
  });
}

export function inserirMercado(req, res) {
  const { nm_produto, vl_produto, dt_validade, setor_produto, bt_estoque, bt_boaqualidade } = req.body;

  const sql = `INSERT INTO mercado (nm_produto, vl_produto, dt_validade, setor_produto, bt_estoque, bt_boaqualidade) 
  VALUES (?, ?, ?, ?, ?, ?)`;

  servidor.query(sql, [nm_produto, vl_produto, dt_validade, setor_produto, bt_estoque, bt_boaqualidade], ( result) => {
    res.status(201).json({ id: result.insertId, ...req.body });
  });
}
