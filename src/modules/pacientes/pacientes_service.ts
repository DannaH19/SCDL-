import { PacienteRepository } from './pacientes_repository';
import { CreatePacienteDto, UpdatePacienteDto } from './pacientes_schema';

const repo = new PacienteRepository();

export class PacienteService {
  getAll() {
    return repo.findAll();
  }

  async getByCorreo(correo: string) {
    return await repo.findByCorreo(correo);
  }

  async getByUsuario(idUsuario: number) {
    return await repo.findByUsuario(idUsuario);
  }

  async getByDocumento(documento: string) {
    return await repo.findByDocumento(documento);
  }

  async getById(id: number) {
    const paciente = await repo.findById(id);
    if (!paciente) throw new Error(`Paciente con id ${id} no encontrado.`);
    return paciente;
  }

  async create(data: CreatePacienteDto) {
    const existe = await repo.findByDocumento(data.num_doc_p);
    if (existe && existe.length > 0) {
      throw new Error(`Ya existe un paciente con documento ${data.num_doc_p}.`);
    }
    return repo.create(data);
  }

  async update(id: number, data: UpdatePacienteDto) {
    await this.getById(id);
    const affected = await repo.update(id, data);
    if (affected === 0) throw new Error('No se realizaron cambios.');
    return repo.findById(id);
  }

  async delete(id: number) {
    await this.getById(id);
    await repo.softDelete(id);
    return { message: 'Paciente desactivado correctamente.' };
  }
}