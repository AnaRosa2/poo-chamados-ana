import { Chamado } from "./chamado";
import { ICallRepository } from "./iCallRepository";

/**
 * Implementação de repositório em memória para a entidade Chamado.
 * Deve manter uma coleção interna (ex.: Array) para armazenar os registros durante a execução.
 * Observação: Esta classe está propositalmente incompleta para ser finalizada pelos alunos.
 */
export class MemoryCallRepository implements ICallRepository{

    private chamados: Chamado[] = []; // alteração minha: lista fica em memória enquanto o programa roda

    /**
     * Cria e armazena um novo chamado na coleção em memória.
     * @param chamado instância a ser adicionada
     * @returns true se adicionado com sucesso, false caso contrário
     */

    criarNovoChamado(chamado: Chamado): boolean {
    this.chamados.push(chamado);
    return true;
}  // alteração minha: push adiciona no final da lista e retornar true confirma que deu certo

    /**
     * Atualiza um chamado existente na coleção em memória.
     * A identificação do registro pode ser feita por referência de objeto ou por chave definida pelos alunos.
     * @param chamado instância contendo os dados atualizados
     * @returns true se atualizado com sucesso, false caso contrário
     */
    
atualizarChamado(chamado: Chamado): boolean {
    const index = this.chamados.indexOf(chamado); // procura o mesmo objeto na lista

    if (index !== -1) { // se achou atualiza
        this.chamados[index] = chamado;
        return true; // atualização feita
    }

    return false; // chamado não encontrado
} // as minhas alterações funcionam pois o sistema trabalha com a mesma instância do objeto (não cria cópia)


    /**
     * Retorna todos os chamados armazenados atualmente na coleção em memória.
     * @returns lista de chamados
     */
    
    listarChamados(): Array<Chamado> {
    return this.chamados;
} // alteração minha: Retorna a lista inteira a UI vai usar isso para mostrar os chamados

} // ajeitei os métodos dentro da class
