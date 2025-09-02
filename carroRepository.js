import servidor from './servidor.js';

export function listarCarros(req, res) {
  servidor.query('SELECT * FROM tb_carro', (results) => {
    res.json(results);
  });
}

export function inserirCarro(req, res) {
  const { ds_marca, ds_modelo, nr_ano, vl_preço, img_carro, dt_inclusao } = req.body;

  const sql = `INSERT INTO tb_carro 
    (ds_marca, ds_modelo, nr_ano, vl_preço, img_carro, dt_inclusao) 
    VALUES (?, ?, ?, ?, ?, ?)`;

  servidor.query(sql, [ds_marca, ds_modelo, nr_ano, vl_preço, img_carro, dt_inclusao], (result) => {
    res.status(201).json({ id_carro: result.insertId, ...req.body });
  });
}
