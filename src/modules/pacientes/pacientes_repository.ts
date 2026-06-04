import { Op } from 'sequelize'; 
import { Paciente, PacienteAttributes } from './pacientes_model';
import { Eps } from '../eps/eps_model';
import { CreatePacienteDto, UpdatePacienteDto } from './pacientes_schema';

Paciente.belongsTo(Eps, { foreignKey: 'ID_eps', as: 'eps' });

export class PacienteRepository {
  findAll() {
    return Paciente.findAll({ 
      where: { estado_p: true },
      include: [{ model: Eps, as: 'eps', attributes: ['Nom_eps', 'estado_eps'] }]
    });
  }

  findById(id: number) {
    return Paciente.findByPk(id, {
      include: [{ model: Eps, as: 'eps', attributes: ['Nom_eps', 'estado_eps'] }]
    });
  }

  findByUsuario(idUsuario: number) {
    return Paciente.findOne({ 
      where: { ID_usuario: idUsuario, estado_p: true },
      include: [{ model: Eps, as: 'eps', attributes: ['Nom_eps', 'estado_eps'] }]
    });
  }

  findByDocumento(documentoPaciente: string) {
    return Paciente.findAll({ 
      where: { num_doc_p: documentoPaciente, estado_p: true } 
    });
  }

  findByCorreo(correo: string) {
    return Paciente.findAll({
      where: { correo_p: correo, estado_p: true }
    });
  }

  create(data: CreatePacienteDto) {
    return Paciente.create(data as PacienteAttributes);
  }

  async update(id: number, data: UpdatePacienteDto) {
    const [affected] = await Paciente.update(data, { where: { ID_Paciente: id } });
    return affected;
  }

  async softDelete(id: number) {
    const [affected] = await Paciente.update({ estado_p: false }, { where: { ID_Paciente: id } });
    return affected;
  }
}