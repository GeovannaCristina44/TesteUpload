import servidor from './servidor.js';

export function listarEscola(req, res) {
  servidor.query('SELECT * FROM escola', (results) => {
    res.json(results);
  });
}

export function inserirEscola(req, res) {
  const { nm_materia, vl_nota, qtd_diasdasemana, nm_professor, bt_aprovado, qtd_detarefas } = req.body;

  const sql = `INSERT INTO escola (nm_materia, vl_nota, qtd_diasdasemana, nm_professor, bt_aprovado, qtd_detarefas) 
  VALUES (?, ?, ?, ?, ?, ?)`;

  servidor.query(sql, [nm_materia, vl_nota, qtd_diasdasemana, nm_professor, bt_aprovado, qtd_detarefas], ( result) => {
    res.status(201).json({ id: result.insertId, ...req.body });
  });
}
