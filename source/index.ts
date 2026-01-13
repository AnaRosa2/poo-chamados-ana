import { CallController } from "./funcionalidade/callController";
import { ICallController } from "./funcionalidade/iCallController";
import { ICallRepository } from "./modelo/iCallRepository";
import { MemoryCallRepository } from "./modelo/memoryCallRepository";
import { ICallUI } from "./ui/iCallUI";
import { TextCallUI } from "./ui/TextCallUI";

let callRepository : ICallRepository;
callRepository = new MemoryCallRepository();

let callController : ICallController;
callController = new CallController(callRepository);

let ui : ICallUI;
ui = new TextCallUI(callController);

ui.start(); // alteração minha: adicionai nesse arquivo o ui.start() pois antes o index.ts apenas instanciava os objetos, mas não chamava o método start() da interface, que é responsável por iniciar o loop de interação com o usuário
