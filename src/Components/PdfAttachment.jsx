import { useState, useEffect, useRef } from "react";
import personaPreview from "../img/IHCPDF.png";
import journeyPreview from "../img/IHCpdf2.png";
import gestaoPreview from "../img/Gestaoavaliacao.png";
import gestaoPreview2 from "../img/Gestaoavaliacao2.png";
import reluxPreview1 from "../img/relux-1.png";
import reluxPreview2 from "../img/relux-2.png";
import rodafacilPreview from "../img/rodafacil-1.png";
import poo20Preview1 from "../img/poo20-1.png";
import poo20Preview2 from "../img/poo20-2.png";
import bibliotecaPreview from "../img/biblioteca-1.png";
import guilibsPreview1 from "../img/guilibs-1.png";
import guilibsPreview2 from "../img/guilibs-2.png";
import tkinterPreview1 from "../img/tkinter-1.png";
import tkinterPreview2 from "../img/tkinter-2.png";

const TYPE_SPEED = 35;

const PREVIEWS = {
  "Ambydata-AvaliacaoGP.pdf": {
    labels: ["Mapa Conceitual", "Casos Analisados"],
    images: [gestaoPreview, gestaoPreview2],
  },
  "RelatorioUX-AnaliseSistemas.pdf": {
    labels: ["Grupos A e B", "Grupos C, D e Conclusão"],
    images: [reluxPreview1, reluxPreview2],
  },
  "EstudoCaso-RodaFacil.pdf": {
    labels: ["Enunciado"],
    images: [rodafacilPreview],
  },
  "Atividades-POO-20.pdf": {
    labels: ["Blocos 1 e 2", "Blocos 3 e 4"],
    images: [poo20Preview1, poo20Preview2],
  },
  "EstudoCaso-Biblioteca.pdf": {
    labels: ["Enunciado"],
    images: [bibliotecaPreview],
  },
  "Estudo_de_Caso_Sistema_Biblioteca_DSM.pdf": {
    labels: ["Enunciado e gabarito"],
    images: [bibliotecaPreview],
  },
  "Atividade-BibliotecasGUI-Python.pdf": {
    labels: ["Diretrizes", "Estrutura do Roteiro"],
    images: [guilibsPreview1, guilibsPreview2],
  },
  "EstudoCaso-Presenca-Tkinter-SQLite.pdf": {
    labels: ["Enunciado", "Passo a Passo"],
    images: [tkinterPreview1, tkinterPreview2],
  },
};

const DEFAULT_PREVIEW = {
  labels: ["Persona", "Mapa de Jornada"],
  images: [personaPreview, journeyPreview],
};

function PdfAttachment({ file, label, pages }) {
  const [typed, setTyped] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [open, setOpen] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const fullCommand = `open ${file}`;

    setRevealed(false);
    setTyped("");
    setOpen(false);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    let charCount = 0;

    intervalRef.current = setInterval(() => {
      charCount += 1;
      setTyped(fullCommand.slice(0, charCount));

      if (charCount >= fullCommand.length) {
        clearInterval(intervalRef.current);
        setRevealed(true);
      }
    }, TYPE_SPEED);

    return () => clearInterval(intervalRef.current);
  }, [file]);

  const preview = PREVIEWS[file] || DEFAULT_PREVIEW;
  const pageLabels = pages || preview.labels;
  const pageImages = preview.images;

  return (
    <div className="ativ-pdf">
      <button
        type="button"
        className="term-line ativ-pdf-trigger"
        onClick={() => revealed && setOpen((value) => !value)}
        disabled={!revealed}
      >
        {typed}
        {!revealed && <span className="term-cursor" />}
      </button>

      <div className={"term-body" + (open ? " term-body-visible" : "")}>
        {open && (
          <div className="ativ-pdf-window">
            <div className="ativ-pdf-head">
              <span>{label || file}</span>
              <a href={`/docs/${file}`} target="_blank" rel="noreferrer">
                baixar PDF completo
              </a>
            </div>

            <div className="ativ-pdf-pages">
              {pageLabels.map((page, index) => (
                <div className="ativ-pdf-page" key={page}>
                  {pageImages[index] && (
                    <img src={pageImages[index]} alt={`Prévia: ${page}`} />
                  )}
                  <span>{page}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PdfAttachment;