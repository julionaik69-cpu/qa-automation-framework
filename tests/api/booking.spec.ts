
import { test, expect } from '@playwright/test';

test('CRUD completo de una reserva', async ({ request }) => {

  // 1. POST: CREAR RESERVA
  const bookingData = {
    firstname: 'Rogelio',
    lastname: 'QA Automation',
    totalprice: 300,
    depositpaid: true,
    bookingdates: {
      checkin: '2027-02-10',
      checkout: '2027-02-15'
    },
    additionalneeds: 'Breakfast'
  };

  const createResponse = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    { data: bookingData }
  );

  expect(createResponse.status()).toBe(200);

  const createdBooking = await createResponse.json();
  const bookingId = createdBooking.bookingid;

  expect(bookingId).toBeTruthy();

  console.log('POST - Reserva creada:', bookingId);

  // 2. GET: CONSULTAR RESERVA
  const getResponse = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  expect(getResponse.status()).toBe(200);

  const booking = await getResponse.json();

  expect(booking.firstname).toBe('Rogelio');
  expect(booking.lastname).toBe('QA Automation');

  console.log('GET - Reserva consultada correctamente');

  // 3. AUTENTICACIÓN
  const authResponse = await request.post(
    'https://restful-booker.herokuapp.com/auth',
    {
      data: {
        username: 'admin',
        password: 'password123'
      }
    }
  );

  expect(authResponse.status()).toBe(200);

  const authData = await authResponse.json();

  expect(authData.token).toBeTruthy();

  const authHeaders = {
    Cookie: `token=${authData.token}`
  };

  console.log('AUTH - Autenticación completada');

  // 4. PUT: ACTUALIZAR RESERVA
  const updatedBooking = {
    firstname: 'Rogelio Actualizado',
    lastname: 'QA Automation',
    totalprice: 450,
    depositpaid: false,
    bookingdates: {
      checkin: '2027-02-10',
      checkout: '2027-02-18'
    },
    additionalneeds: 'Lunch'
  };

  const updateResponse = await request.put(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    {
      headers: authHeaders,
      data: updatedBooking
    }
  );

  expect(updateResponse.status()).toBe(200);

  console.log('PUT - Reserva actualizada correctamente');

  // 5. GET: VERIFICAR ACTUALIZACIÓN
  const verifyResponse = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  expect(verifyResponse.status()).toBe(200);

  const verifiedBooking = await verifyResponse.json();

  expect(verifiedBooking.firstname).toBe('Rogelio Actualizado');
  expect(verifiedBooking.totalprice).toBe(450);
  expect(verifiedBooking.depositpaid).toBe(false);

  console.log('GET - Cambios verificados correctamente');

  // 6. DELETE: ELIMINAR RESERVA
  const deleteResponse = await request.delete(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`,
    { headers: authHeaders }
  );

  expect(deleteResponse.status()).toBe(201);

  console.log('DELETE - Reserva eliminada correctamente');

  // 7. GET: COMPROBAR ELIMINACIÓN
  const finalResponse = await request.get(
    `https://restful-booker.herokuapp.com/booking/${bookingId}`
  );

  expect(finalResponse.status()).toBe(404);

  console.log('GET - Confirmado: la reserva ya no existe');
});
