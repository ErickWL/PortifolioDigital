from abc import ABC, abstractmethod


class Usuario(ABC):
    def __init__(self, nome, identificacao):
        if not nome.strip() or not identificacao.strip():
            raise ValueError("Nome e identificacao sao obrigatorios.")

        self.nome = nome.strip()
        self.__identificacao = identificacao.strip()
        self.__livros_emprestados = 0

    def obter_identificacao(self):
        return self.__identificacao

    def obter_livros_emprestados(self):
        return self.__livros_emprestados

    def emprestar_livro(self):
        self.__livros_emprestados += 1

    def devolver_livro(self):
        if self.__livros_emprestados == 0:
            return False

        self.__livros_emprestados -= 1
        return True

    @abstractmethod
    def calcular_multa(self, dias_atraso):
        raise NotImplementedError


class Aluno(Usuario):
    def __init__(self, nome, identificacao, curso):
        super().__init__(nome, identificacao)
        self.curso = curso.strip()

    def calcular_multa(self, dias_atraso):
        if dias_atraso < 0:
            raise ValueError("Os dias de atraso nao podem ser negativos.")
        return dias_atraso * 2.00


class Professor(Usuario):
    def __init__(self, nome, identificacao, departamento):
        super().__init__(nome, identificacao)
        self.departamento = departamento.strip()

    def calcular_multa(self, dias_atraso):
        if dias_atraso < 0:
            raise ValueError("Os dias de atraso nao podem ser negativos.")
        return dias_atraso * 1.00


class Livro:
    def __init__(self, titulo, autor):
        if not titulo.strip() or not autor.strip():
            raise ValueError("Titulo e autor sao obrigatorios.")

        self.titulo = titulo.strip()
        self.autor = autor.strip()
        self.__disponivel = True

    def esta_disponivel(self):
        return self.__disponivel

    def emprestar(self):
        if not self.__disponivel:
            return False

        self.__disponivel = False
        return True

    def devolver(self):
        if self.__disponivel:
            return False

        self.__disponivel = True
        return True


def demonstrar_emprestimo(usuario, livro, dias_atraso):
    if not livro.emprestar():
        print(f'"{livro.titulo}" ja esta emprestado.')
        return

    usuario.emprestar_livro()
    multa = usuario.calcular_multa(dias_atraso)
    print(
        f'{usuario.nome} retirou "{livro.titulo}". '
        f"Multa para {dias_atraso} dia(s) de atraso: R$ {multa:.2f}"
    )

    livro.devolver()
    usuario.devolver_livro()


def main():
    livros = [
        Livro("Engenharia de Software", "Ian Sommerville"),
        Livro("Python para Analise de Dados", "Wes McKinney"),
    ]
    aluno = Aluno("Joao Silva", "RA123456", "DSM")
    professor = Professor("Waldinelly Costa", "PROF789", "Tecnologia")

    demonstrar_emprestimo(aluno, livros[0], dias_atraso=3)
    demonstrar_emprestimo(professor, livros[1], dias_atraso=3)


if __name__ == "__main__":
    main()
