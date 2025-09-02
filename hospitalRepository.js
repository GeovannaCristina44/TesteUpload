import servidor from './servidor.js';

export function listarHospital(req, res) {
  servidor.query('SELECT * FROM hospital', ( results) => {
    res.json(results);
  });
}

export function inserirHospital(req, res) {
  const { nm_paciente, nm_medico, dt_atendimento, hr_atendimento, bt_internado, bt_urgente } = req.body;

  const sql = `INSERT INTO hospital 
    (nm_paciente, nm_medico, dt_atendimento, hr_atendimento, bt_internado, bt_urgente) 
    VALUES (?, ?, ?, ?, ?, ?)`;

  servidor.query(
    sql,
    [nm_paciente, nm_medico, dt_atendimento, hr_atendimento, bt_internado, bt_urgente],
    ( result) => {
      res.status(201).json({
        id_hospital: result.insertId,
        ...req.body
      });
    }
  );
}
