import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

// DTO (Data Transfer Object) para la creación de una tarea
export class CrearTareaDto {
  @IsString()
  @IsNotEmpty({ message: 'El título es obligatorio' })
  @MaxLength(100, { message: 'El título no puede superar los 100 caracteres' })
  titulo!: string;

  @IsString()
  @IsOptional()
  @MaxLength(500, {
    message: 'La descripción no puede superar los 500 caracteres',
  })
  descripcion!: string;

  @IsEnum(['pendiente', 'en-progreso', 'completada'], {
    message: 'El estado debe ser "pendiente", "en-progreso" o "completada"',
  })
  @IsOptional()
  estado!: string;
}
