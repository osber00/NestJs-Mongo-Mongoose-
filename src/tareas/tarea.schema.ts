import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

// Definición del tipo de documento de Mongoose para la entidad Tarea
export type TareaDocument = HydratedDocument<Tarea>;

// Definición del esquema de Mongoose para la entidad Tarea
@Schema()
export class Tarea {
  @Prop({
    required: true,
    trim: true,
    maxlength: 100,
  })
  titulo!: string;

  @Prop({
    required: true,
    trim: true,
    default: '',
    maxlength: 500,
  })
  descripcion!: string;

  @Prop({
    required: true,
    enum: ['pendiente', 'en-progreso', 'completada'],
    default: 'pendiente',
  })
  estado!: string;

  @Prop({
    required: true,
    default: false,
  })
  completado!: boolean;
}

// Crear el esquema de Mongoose a partir de la clase Tarea
export const TareaSchema = SchemaFactory.createForClass(Tarea);
