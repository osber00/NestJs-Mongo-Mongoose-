import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { TareasService } from './tareas.service';
import { CrearTareaDto } from './dto/crear.tarea.dto';
import { ActualizarTareaDto } from './dto/actualizar.tarea.dto';

@Controller('tareas')
export class TareasController {
  // Inyectar el servicio TareasService en el controlador para poder usar sus métodos
  constructor(private readonly tareasService: TareasService) {}

  // Endpoint para crear una nueva tarea
  @Post()
  crearTarea(@Body() crearTareaDto: CrearTareaDto) {
    // Llamar al método crearTarea del servicio para crear una nueva tarea
    return this.tareasService.crear(crearTareaDto);
  }

  // Endpoint para obtener todas las tareas
  @Get()
  obtenerTareas() {
    return this.tareasService.obtenerTodas();
  }

  // Endpoint para obtener una tarea por su ID
  @Get(':id')
  obtenerTareaPorId(@Param('id') id: string) {
    return this.tareasService.obtenerPorId(id);
  }

  @Patch(':id')
  actualizarTarea(
    @Param('id') id: string,
    @Body() actualizarTareaDto: ActualizarTareaDto,
  ) {
    return this.tareasService.actualizar(id, actualizarTareaDto);
  }

  @Delete(':id')
  eliminarTarea(@Param('id') id: string) {
    return this.tareasService.eliminar(id);
  }
}
