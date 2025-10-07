import sanity from '../../utils/client';
import { sendTelegram } from '../../utils/telegram';

export default async function handler(req, res) {
  const { method, body } = req;
  // console.log('customer', method, body);

  if (method === 'POST') {
    const { fullName, email, telephone, referenceFrom } = body;
    const contact = {
      _type: 'contact',
      fullName,
      email,
      telephone,
      referenceFrom,
    };

    const result = await sanity
      .create(contact)
      .then((response) => {
        return response;
      })
      .catch((err) => {
        return res.status(400).send(`Error creating order: ${err}`);
      });

    try {
      await sendTelegram(`*New contact from website*
- Name: ${fullName}
- Email: ${email}
- Phone No.: ${telephone}
- Reference.: ${referenceFrom.toUpperCase()}
    `);
    } catch (error) {
      // console.log(`Telegram failed: ${error}`);
    }

    return res.status(200).send(result);
  }
  return res.status(405).end(`Method ${method} Not Allowed`);
}
