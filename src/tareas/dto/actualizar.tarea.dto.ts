import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

// DTO (Data Transfer Object) para la actualización de una tarea
export class ActualizarTareaDto {
  @IsString()
  @IsOptional()
  @MaxLength(150, { message: 'El título no puede superar los 150 caracteres' })
  titulo?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500, {
    message: 'La descripción no puede superar los 500 caracteres',
  })
  descripcion?: string;

  @IsEnum(['pendiente', 'en-progreso', 'completada'], {
    message: 'El estado debe ser "pendiente", "en-progreso" o "completada"',
  })
  @IsOptional()
  estado?: string;

  @IsBoolean()
  @IsOptional()
  completado?: boolean;
}
