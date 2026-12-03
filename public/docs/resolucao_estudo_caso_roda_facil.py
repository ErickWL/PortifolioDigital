class Carro:
    def __init__(self, modelo, marca, ano, quilometragem):
        if not modelo.strip() or not marca.strip():
            raise ValueError("Modelo e marca sao obrigatorios.")
        if not isinstance(ano, int) or ano <= 0:
            raise ValueError("O ano deve ser um inteiro positivo.")
        if not isinstance(quilometragem, (int, float)) or quilometragem < 0:
            raise ValueError("A quilometragem deve ser um numero nao negativo.")

        self.modelo = modelo.strip()
        self.marca = marca.strip()
        self.ano = ano
        self.quilometragem = quilometragem

    def exibir_informacoes(self):
        print(
            f"{self.marca} {self.modelo} ({self.ano}) - "
            f"{self.quilometragem:g} km"
        )

    def realizar_viagem(self, km):
        if not isinstance(km, (int, float)) or km < 0:
            raise ValueError("A distancia da viagem deve ser nao negativa.")

        self.quilometragem += km


def main():
    carro1 = Carro("Onix", "Chevrolet", 2022, 28500)
    carro2 = Carro("Corolla", "Toyota", 2021, 41200)

    print("Frota inicial:")
    carro1.exibir_informacoes()
    carro2.exibir_informacoes()

    carro1.realizar_viagem(125.5)

    print("\nFrota apos a viagem:")
    carro1.exibir_informacoes()
    carro2.exibir_informacoes()


if __name__ == "__main__":
    main()
