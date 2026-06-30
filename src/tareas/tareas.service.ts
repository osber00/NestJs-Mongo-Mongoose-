import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Tarea, TareaDocument } from './tarea.schema';
import { Model } from 'mongoose';
import { CrearTareaDto } from './dto/crear.tarea.dto';
import { ActualizarTareaDto } from './dto/actualizar.tarea.dto';

@Injectable()
export class TareasService {
  // Inyectar el modelo de Mongoose para la entidad Tarea en el servicio
  constructor(
    @InjectModel(Tarea.name) private tareaModel: Model<TareaDocument>,
  ) {}

  // Crear una nueva tarea en la base de datos
  async crear(crearTareaDto: CrearTareaDto): Promise<TareaDocument> {
    const tarea = new this.tareaModel(crearTareaDto);
    return tarea.save();
  }

  // Obtener todas las tareas de la base de datos
  async obtenerTodas(): Promise<TareaDocument[]> {
    const tareas = await this.tareaModel.find().exec();
    return tareas;
  }

  // Obtener una tarea por su ID de la base de datos
  async obtenerPorId(id: string): Promise<TareaDocument | null> {
    const tarea = await this.tareaModel.findById(id).exec();
    if (!tarea) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
    }
    return tarea;
  }

  // Actualizar una tarea existente en la base de datos
  async actualizar(
    id: string,
    actualizarTareaDto: ActualizarTareaDto,
  ): Promise<TareaDocument | null> {
    const tarea = await this.tareaModel
      .findByIdAndUpdate(id, actualizarTareaDto, {
        returnDocument: 'after',
        runValidators: true,
      })
      .exec();
    if (!tarea) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
    }
    return tarea;
  }

  // Eliminar una tarea de la base de datos por su ID
  async eliminar(id: string): Promise<{ message: string }> {
    const tarea = await this.tareaModel.findByIdAndDelete(id).exec();
    if (!tarea) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
    }
    return { message: `Tarea con ID ${id} eliminada correctamente` };
  }
}
