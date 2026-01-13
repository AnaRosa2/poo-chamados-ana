import { ICallController } from "../funcionalidade/iCallController";
import { ICallUI } from "./iCallUI";

/**
 * Interface de usuário textual (prompt/alert) para interação com o sistema de chamados.
 * Permite abrir chamados, listar e marcar como concluídos via menu simples.
 */
export class TextCallUI implements ICallUI{
    
    callController : ICallController;

    /**
     * Inicializa a UI com um controlador de chamados.
     * @param callController instância responsável pelas regras de negócio
     */
    constructor(callController:ICallController){
        this.callController = callController;
    }

    /**
     * Inicia o loop de interação com o usuário via prompt.
     * Opções: 1) Cadastrar, 2) Listar, 3) Marcar como concluído, 0) Sair.
     * Observação: As opções de listagem e marcação podem ser expandidas pelos alunos.
     */
    start(): void {
        let op = 1;
        while(op!=0){
            op = parseInt(prompt("Escolha uma opção:\n1- Cadastrar\n2- Listar\n3- Marcar como concluído\n0- Sair") || "0");
// alterei o que tem em start()
// \n quebra linha 
// optei por parseInt por ser mais seguro para menu
// || "0" para null não virar NaN
// com essa alteração op trabalha com número de verdade
// A estrutura do menu foi mantida. Apenas corrigi a quebra de linha e a conversão da entrada do usuário para evitar NaN, garantindo que a interação funcionasse corretamente, sem alterar as regras de negócio
            switch(op){
                case 1:
                    let nome : string = prompt('Digite seu nome')!;
                    let descricao : string = prompt('Digite a descrição do problema')!;
                    let deuCerto : boolean = this.callController.abrirChamado(nome,descricao);
                    if(deuCerto){
                        alert('Chamado cadastrado');
                    }else{
                        alert('Não foi possível cadastrar o chamado');
                    }
                    break;
                case 2:
                    const chamados = this.callController.listarChamado();

                    if(chamados.length === 0){
                        alert('Nenhum chamado cadastrado');
                    break;
                    }

                    let lista = 'Lista de chamados:\n';

                       chamados.forEach((chamado, index) => {
                    lista += `${index} - ${chamado.solicitante} | ${chamado.descricao} | ${chamado.status}\n`;
                    });

                    alert(lista);
                        break;
// case 2: Pede os chamados ao controller, se não tiver nenhum avisa
// Monta uma lista com: índice, solicitante, descrição, status e mostra tudo em um alert
                
              case 3:
              const chamadosAtender = this.callController.listarChamado();

              if(chamadosAtender.length === 0){
              alert('Não há chamados para atender');
              break;
              }

              let menu = 'Escolha o número do chamado a ser concluído:\n';

            chamadosAtender.forEach((chamado, index) => {
            menu += `${index} - ${chamado.descricao} (${chamado.status})\n`;
            });

               const indice = Number(prompt(menu));

              if(isNaN(indice) || indice < 0 || indice >= chamadosAtender.length){
                 alert('Opção inválida');
               break;
            }

               const sucesso = this.callController.marcarComoAtendido(chamadosAtender[indice]);

               if(sucesso){
                 alert('Chamado marcado como concluído');
                   }else{
                 alert('Não foi possível atualizar o chamado');
            }

                    break;
// case 3: busca os chamados, verifica se existe algum, mostra uma lista numerada
// usuário escolhe pelo índice, valida a escolha, marca como atendido e mostra mensagem de sucesso ou erro
                case 0:
                    break;
                default:
                    alert('Opcao Inválida');
            }
        }
    }

}
