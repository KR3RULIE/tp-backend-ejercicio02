import Color from "../models/color.js";

export const test = (req, res) => {
  res.status(200);
  res.send("Primera pruenba desde el backend");
};

export const leerColores = async (req, res) => {
  try {
    const listaColores = await Color.find();
    res.status(200).json(listaColores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al intentar leer los colores" });
  }
};
