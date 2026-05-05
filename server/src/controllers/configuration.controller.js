import { getConfig } from "../services/configuration.service.js";   // getConfig

export async function handleGetConfig(req, res) {
  try {
    console.log(req.params)
    const value = await getConfig(req.params.key);   // getConfig, key
    console.log(value)
    if (value === null)
      return res.status(404).json({ success: false, error: { message: "Config key not found" } });
    res.json({ success: true, data: { key: req.params.key, value } });   // key
  } catch (err) {
    res.status(500).json({ success: false, error: { message: err.message } });
  }
}