import servidor from './connection.js';

export function listarTurma(req, res) {
  servidor.query('SELECT * FROM turma', (results) => {
    res.json(results);
  });
}

export function inserirTurma(req, res) {
  const { nm_turma, ds_curso, nr_ano_letivo } = req.body;

  const sql = 'INSERT INTO turma (nm_turma, ds_curso, nr_ano_letivo) VALUES (?, ?, ?)';
  servidor.query(sql, [nm_turma, ds_curso, nr_ano_letivo], ( result) => {
    res.status(201).json({ id: result.insertId, ...req.body });
  });
}
