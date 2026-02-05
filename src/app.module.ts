// Orquestração de modules, controllers, services, providers entre muitos outros

//modules: são os módulos que contém as rotas, controllers, services, providers entre muitos outros
//controllers: são os controladores que lidam com as requisições HTTP
//services: são os serviços que contém a lógica de negócios
//providers: são os providers que contém as dependências
//entities: são as entidades que contém as tabelas do banco de dados
//dto: são os data transfer objects que contém os dados transferidos entre os controllers e services
//pipes: são os pipes que contém a lógica de validação dos dados
//guards: são os guards que contém a lógica de autorização dos dados

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { config } from './ormconfig';
import { UsersModule } from './users/users.module';
import { TaskController } from './task/task.controller';

@Module({
  imports: [UsersModule, TypeOrmModule.forRoot(config)],
  controllers: [AppController, TaskController],
  providers: [AppService],
})

// Exporta o módulo principal para ser utilizado em outros módulos
export class AppModule { }