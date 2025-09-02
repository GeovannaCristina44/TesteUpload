import servidor from './servidor.js';

export function listarFilmes(req, res) {
  servidor.query('SELECT * FROM filmes', ( results) => {
    res.json(results);
  });
}

export function inserirFilmes(req, res) {
  const { nm_filme, nm_diretor, hr_duracao, dt_lançamento, bt_partedois } = req.body;

  const sql = `INSERT INTO filmes (nm_filme, nm_diretor, hr_duracao, dt_lançamento, bt_partedois) 
  VALUES (?, ?, ?, ?, ?)`;

  servidor.query(sql, [nm_filme, nm_diretor, hr_duracao, dt_lançamento, bt_partedois], ( result) => {
    res.status(201).json({ id: result.insertId, ...req.body });
  });
}
