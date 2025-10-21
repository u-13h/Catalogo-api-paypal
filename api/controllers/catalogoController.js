import { response } from 'express';
import db from '../config/db.js'
import pkg from 'request';
const { post } = pkg;



export const obtenerProductos=(req,res)=>{
   const sql='SELECT * FROM productos';
   db.query(sql,(err, results)=>{
        if(err){
             console.error('Error al obtener productos: ', err);
             return res.status(500).json({error:'Error al obtener…'});
       }
       res.json(results);
       });
     };

const clientId = process.env.PAYPAL_CLIENT_ID;
const secret = process.env.PAYPAL_SECRET;
const auth = Buffer.from(`${clientId}:${secret}`).toString('base64');
let eltoken;

export const token=async(req,res)=>{
  try{
  const resp = await fetch('https://api-m.sandbox.paypal.com/v1/oauth2/token', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json'
      },
      body: new URLSearchParams({ grant_type: 'client_credentials' })
    });
    const data = await resp.json(); 
    res.json(data);
    eltoken = data.access_token;
    console.log(eltoken);
  }catch (error) {
    console.error('Error al obtener token:', error);
    res.status(500).json({ error: err.message});
  }
};    

export const compra=(req,res)=>{
  const { cantidadcarrito } = req.body;
  const { id } = req.body;
  const sql = 'UPDATE productos SET cantidad = cantidad - ? WHERE id = ? AND cantidad >= 1';
  db.query(sql, [cantidadcarrito, id], (err, results) => {
    if (err){
     console.log('Error al disminuir la cantidad',err);
     return res.status(500).json({error: "Error"});
    }
    res.json({results});
  });
};

    
    
export const orden = async(req, res) => {
  const { total } = req.body; 
  
      const body = {
       intent: 'CAPTURE',
       purchase_units: [{
        amount: {
          currency_code: 'MXN',
          value: total
        }
       }],
       application_context: {
        brand_name: 'catalogo',
        landing_page: 'NO_PREFERENCE',
        user_action: 'PAY_NOW',
        return_url: 'http://localhost:4200/pago-exitoso',
        cancel_url: 'http://localhost:4200/'
       }
      }

      console.log(eltoken);
      try{
      const resp = await fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', {
        method: 'POST',
        headers: {
        'Authorization': `Bearer ${eltoken}`,
        'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });
      const data = await resp.json();
      res.json(data);
      console.log(data.id);
    }catch(err){
    console.error('Error con Paypal:', err);
    res.status(500).json({ error: err.message });
    }

      
};
  

export const ver = async (req, res) => {
  const { eltoken2, orderId } = req.body;
  try {

    const response = await fetch(`https://api-m.sandbox.paypal.com/v2/checkout/orders/${orderId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${eltoken2}`
      }
    });

    const data = await response.json();
    res.json(data); 
  } catch (err) {
    console.error('Error con PayPal:', err);
    res.status(500).json({ error: err.message });
  }
};