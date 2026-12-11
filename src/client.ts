import axios from 'axios';

const BASE = 'https://crm.meudominiosecrettsteste.com.br/api';
const TOKEN = 'crm_FXmNKOPzQxFg36tcaebqYnhvTrGcV7SixJJb7TPaweoY';

export const crm = axios.create({ baseURL: BASE, headers: { Authorization: `Token ${TOKEN}` } });
