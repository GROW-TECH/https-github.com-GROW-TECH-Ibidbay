import express from "express";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import mysql from "mysql2/promise";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // MySQL Connection Pool
  const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT || "3306"),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  // Database Health Check
  app.get("/api/db-status", async (req, res) => {
    try {
      const connection = await pool.getConnection();
      connection.release();
      res.json({ status: "connected" });
    } catch (error: any) {
      res.status(500).json({ status: "error", message: error.message });
    }
  });

  // Generic API routes for the ERP
  app.get("/api/:table", async (req, res) => {
    const { table } = req.params;
    // Basic protection against SQL injection for table names
    const allowedTables = [
      'products', 'users', 'orders', 'enquiries', 'followups', 'attendance', 'appointments', 'yards', 'deals',
      'seller_leads', 'vehicle_buyer_seller', 'commercial_vehicle_leads', 'heavy_vehicle_leads', 
      'power_truck_leads', 'field_marketing_leads', 'vehicle_finance_leads', 'vehicle_finance_followups',
      'brands', 'models'
    ];
    if (!allowedTables.includes(table)) {
      return res.status(400).json({ error: "Invalid table" });
    }

    try {
      const [rows] = await pool.query(`SELECT * FROM ${table}`);
      res.json(rows);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/:table", async (req, res) => {
    const { table } = req.params;
    const allowedTables = [
      'products', 'users', 'orders', 'enquiries', 'followups', 'attendance', 'appointments', 'yards', 'deals',
      'seller_leads', 'vehicle_buyer_seller', 'commercial_vehicle_leads', 'heavy_vehicle_leads', 
      'power_truck_leads', 'field_marketing_leads', 'vehicle_finance_leads', 'vehicle_finance_followups',
      'brands', 'models'
    ];
    if (!allowedTables.includes(table)) {
      return res.status(400).json({ error: "Invalid table" });
    }

    try {
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "Empty request body" });
      }
      const [result] = await pool.query(`INSERT INTO ${table} SET ?`, [req.body]);
      res.json({ id: (result as any).insertId, ...req.body });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/:table/:id", async (req, res) => {
    const { table, id } = req.params;
    const allowedTables = [
      'products', 'users', 'orders', 'enquiries', 'followups', 'attendance', 'appointments', 'yards', 'deals',
      'seller_leads', 'vehicle_buyer_seller', 'commercial_vehicle_leads', 'heavy_vehicle_leads', 
      'power_truck_leads', 'field_marketing_leads', 'vehicle_finance_leads', 'vehicle_finance_followups',
      'brands', 'models'
    ];
    if (!allowedTables.includes(table)) {
      return res.status(400).json({ error: "Invalid table" });
    }

    try {
      await pool.query(`DELETE FROM ${table} WHERE id = ?`, [id]);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/:table/:id", async (req, res) => {
    const { table, id } = req.params;
    const allowedTables = [
      'products', 'users', 'orders', 'enquiries', 'followups', 'attendance', 'appointments', 'yards', 'deals',
      'seller_leads', 'vehicle_buyer_seller', 'commercial_vehicle_leads', 'heavy_vehicle_leads', 
      'power_truck_leads', 'field_marketing_leads', 'vehicle_finance_leads', 'vehicle_finance_followups',
      'brands', 'models'
    ];
    if (!allowedTables.includes(table)) {
      return res.status(400).json({ error: "Invalid table" });
    }

    try {
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "Empty request body" });
      }
      await pool.query(`UPDATE ${table} SET ? WHERE id = ?`, [req.body, id]);
      res.json({ success: true, ...req.body });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
