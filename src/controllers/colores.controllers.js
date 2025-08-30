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

export const leerColorID = async (req, res) => {
  try {
    const colorBuscado = await Color.findById(req.params.id);
    if (!colorBuscado) {
      return res.status(404).json({ mensaje: "Color no encontrado" });
    }
    res.status(200).json(colorBuscado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al encontrar el color" });
  }
};

export const crearColores = async (req, res) => {
  try {
    const nuevoColor = Color(req.body);
    await nuevoColor.save();
    res.status(201).json({
      mensaje: `El color <${nuevoColor.color}> fue creado exitosamente`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al intentar cear el color" });
  }
};

