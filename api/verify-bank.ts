export default async function handler(req: any, res: any) {
  const { account_number, bank_code } = req.query;
  const secret = process.env.PAYSTACK_SECRET_KEY;
  
  const response = await fetch(`https://api.paystack.co/bank/resolve?account_number=${account_number}&bank_code=${bank_code}`, {
    headers: { Authorization: `Bearer ${secret}` }
  });
  
  const data = await response.json();
  res.status(200).json(data);
}
