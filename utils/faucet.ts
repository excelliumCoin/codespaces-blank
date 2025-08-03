import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { authKey, amount } = req.body;

  if (!authKey || !amount) {
    return res.status(400).json({ error: 'authKey and amount are required' });
  }

  try {
    const response = await axios.post(
      `https://faucet-api.cedra.dev/mint?amount=${amount}&auth_key=${authKey}`,
      ''
    );
    res.status(200).json({ success: true, faucetResponse: response.data });
  } catch (error: any) {
    console.error('Faucet error:', error);
    res.status(500).json({ error: 'Faucet request failed' });
  }
}
