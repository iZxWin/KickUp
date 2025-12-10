function buildReservationLinks(reservation) {
  const id_reservation = reservation.id_reservation;
  const id_field = reservation.id_field;
  const id_user = reservation.id_user;

  return {
    self: {
      href: `/reservations/${id_reservation}`,
      method: 'GET'
    },
    update: {
      href: `/reservations/${id_reservation}`,
      method: 'PATCH'
    },
    cancel: {
      href: `/reservations/${id_reservation}`,
      method: 'DELETE'
    },
    field: {
      href: `/fields/${id_field}`,
      method: 'GET'
    },
    user: {
      href: `/users/${id_user}`,
      method: 'GET'
    }
  };
}

module.exports = { buildReservationLinks};
