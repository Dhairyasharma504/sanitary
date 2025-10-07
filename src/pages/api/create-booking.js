import dayjs from 'dayjs';
import { capitalize } from 'lodash';
import sanity from '../../utils/client';
import { sendTelegram } from '../../utils/telegram';
import { makeId } from '../../utils/helpers';

const handleCreateUser = async (customer) => {
  // const userId = await generatedUserId();
  // const hashedPassword = await hashPassword(userId);
  const userObj = {
    _type: 'customer',
    fullName: customer.fullName,
    telephone: customer.telephone,
    email: customer.email.toLowerCase(),
    address: customer.address,
    status: 'active',
  };
  const res = await sanity.create(userObj);
  return res;
};

export default async function handler(req, res) {
  const { method, body } = req;
  // console.log('customer', method, body);

  if (method === 'POST') {
    const {
      customer,
      car,
      occasion,
      pickupLocation,
      dropLocation,
      bookingType,
      pickupDateTime,
      note,
    } = body;
    let totalCost = 0;
    // const shippingCharges = 40;
    const order = {
      _type: 'booking',
    };
    // totalCost += shippingCharges;

    let user = await sanity.fetch(
      '*[_type == "customer" && email == $email][0] {"id": _id, ...}',
      { email: customer.email.toLowerCase() },
    );

    // To create user
    if (!user || !user._id) {
      await handleCreateUser(customer)
        .then((res2) => {
          user = res2;
        })
        .catch((err) => {
          return res.status(400).send(`Error creating user: ${err}`);
        });
    }

    order.orderId = `ORDER${Math.floor(100000 + Math.random() * 9000)}`;
    order.customer = {
      _type: 'reference',
      _key: makeId(10),
      _ref: user?._id || user?.id,
    };

    const carDetails = await sanity.getDocument(car._id);
    const bookedCar = {};
    if (carDetails) {
      bookedCar.car = {
        _key: makeId(10),
        _ref: car._id,
      };
      bookedCar.price = car.basePrice;
      bookedCar.total = car.basePrice;
      totalCost += car.basePrice;
    }

    order.bookedCar = bookedCar;
    order.address = customer.address;
    order.total = totalCost;
    order.status = 'booked';
    order.note = note;
    order.email = customer?.email;
    order.telephone = customer?.telephone;
    order.occasion = occasion;
    order.pickupLocation = pickupLocation;
    order.dropLocation = dropLocation;
    order.bookingType = bookingType;
    order.pickupDateTime = pickupDateTime;

    const result = await sanity
      .create(order)
      .then((response) => {
        return response;
      })
      .catch((err) => {
        return res.status(400).send(`Error creating order: ${err}`);
      });

    try {
      await sendTelegram(`*New Car booking*
- Order id: #${order.orderId}
- Customer: ${customer?.fullName} - ${customer?.telephone}, ${customer?.email}
- Car: ${carDetails.name}
- Base Price: ₹ ${carDetails.basePrice}
- Type: ${order.bookingType === 'single' ? 'Single Day' : 'Multiple Days'}
- Occasion: ${capitalize(order.occasion)}
- Date & Time: ${dayjs(order.pickupDateTime).format('DD MMM YYYY, hh:mm:A')}
- Address: ${order.address}
- [Booking Link](https://luxurylimoland.sanity.studio/booking;${order._id})`);
    } catch (error) {
      console.log(`Telegram failed: ${error}`);
    }

    return res.status(200).send(result);
  }
  return res.status(405).end(`Method ${method} Not Allowed`);
}
