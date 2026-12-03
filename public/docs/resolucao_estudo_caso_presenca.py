import sqlite3
import tkinter as tk
from contextlib import closing
from pathlib import Path
from tkinter import messagebox


DATABASE_PATH = Path(__file__).with_name("presencas.db")


def iniciar_banco(database_path=DATABASE_PATH):
    with closing(sqlite3.connect(database_path)) as conexao:
        with conexao:
            conexao.execute(
                """
                CREATE TABLE IF NOT EXISTS presencas (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    participante TEXT NOT NULL,
                    origem TEXT NOT NULL
                )
                """
            )


def registrar_presenca(participante, origem, database_path=DATABASE_PATH):
    participante = participante.strip()
    origem = origem.strip()
    if not participante or not origem:
        raise ValueError("Preencha o nome e a turma, curso ou e-mail.")

    with closing(sqlite3.connect(database_path)) as conexao:
        with conexao:
            cursor = conexao.execute(
                "INSERT INTO presencas (participante, origem) VALUES (?, ?)",
                (participante, origem),
            )
            return cursor.lastrowid


def listar_presencas(database_path=DATABASE_PATH):
    with closing(sqlite3.connect(database_path)) as conexao:
        return conexao.execute(
            """
            SELECT id, participante, origem
            FROM presencas
            ORDER BY id DESC
            """
        ).fetchall()


class AplicativoPresenca:
    def __init__(self, janela, database_path=DATABASE_PATH):
        self.janela = janela
        self.database_path = database_path

        janela.title("Presenca no Evento - Tkinter + SQLite")
        janela.geometry("410x360")
        janela.configure(bg="#E0F7FA")

        tk.Label(
            janela,
            text="Participante:",
            font=("Arial", 10, "bold"),
            bg="#E0F7FA",
            fg="#006064",
        ).pack(anchor="w", padx=30, pady=(15, 2))
        self.entrada_participante = tk.Entry(janela, width=42, font=("Arial", 10))
        self.entrada_participante.pack(padx=30, pady=2)

        tk.Label(
            janela,
            text="Turma / Curso / E-mail:",
            font=("Arial", 10, "bold"),
            bg="#E0F7FA",
            fg="#006064",
        ).pack(anchor="w", padx=30, pady=(8, 2))
        self.entrada_origem = tk.Entry(janela, width=42, font=("Arial", 10))
        self.entrada_origem.pack(padx=30, pady=2)

        tk.Button(
            janela,
            text="Confirmar Presenca",
            command=self.registrar,
            font=("Arial", 10, "bold"),
            bg="#00838F",
            fg="white",
            width=20,
        ).pack(pady=12)

        self.lista_presencas = tk.Listbox(janela, width=48, height=9, font=("Arial", 9))
        self.lista_presencas.pack(padx=30, pady=(0, 12))

        iniciar_banco(self.database_path)
        self.atualizar_lista()

    def registrar(self):
        try:
            registrar_presenca(
                self.entrada_participante.get(),
                self.entrada_origem.get(),
                self.database_path,
            )
        except ValueError as erro:
            messagebox.showwarning("Atencao", str(erro), parent=self.janela)
            return
        except sqlite3.Error as erro:
            messagebox.showerror(
                "Erro no banco de dados",
                f"Nao foi possivel salvar a presenca: {erro}",
                parent=self.janela,
            )
            return

        self.entrada_participante.delete(0, tk.END)
        self.entrada_origem.delete(0, tk.END)
        self.atualizar_lista()

    def atualizar_lista(self):
        try:
            registros = listar_presencas(self.database_path)
        except sqlite3.Error as erro:
            messagebox.showerror(
                "Erro no banco de dados",
                f"Nao foi possivel carregar as presencas: {erro}",
                parent=self.janela,
            )
            return

        self.lista_presencas.delete(0, tk.END)
        for id_registro, participante, origem in registros:
            self.lista_presencas.insert(
                tk.END,
                f"[{id_registro}] {participante} ({origem})",
            )


def main():
    janela = tk.Tk()
    AplicativoPresenca(janela)
    janela.mainloop()


if __name__ == "__main__":
    main()
