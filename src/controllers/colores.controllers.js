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

export const editarColor = async (req, res) => {
  try {
    const colorEditado = await Color.findByIdAndUpdate(req.params.id, req.body);
    if (!colorEditado) {
      res.status(404).json({ mensaje: "Color no encontrado" });
    }
    res.status(200).json({ mensaje: "Color editado exitosamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al intentar editar el color" });
  }
};

export const borrarColor = async (req, res) => {
  try {
    const colorBuscado = await Color.findByIdAndDelete(req.params.id);
    if (!colorBuscado) {
      res.status(404).json({ mensaje: "Color no encontrado" });
    }
    res
      .status(200)
      .json({
        mensaje: `Color <${colorBuscado.color}> fue borrado exitosamente`,
      });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al intentar borrar el color" });
  }
};
