import express from 'express';
import { crm } from './client';

const app = express();
app.use(express.json());
app.post('/hooks/deal', async (req, res) => {
  await crm.post('/deals/ack', { id: req.body.id });
  res.sendStatus(204);
});
app.listen(8080);
