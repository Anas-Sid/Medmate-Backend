// routes/appointmentRoutes.js
const express = require('express');
const router = express.Router();

const {
  createAppointment,
  getBookedAppointments,
  getAppointmentsByPatient, 
  getPatientsForDoctor,
  deleteAllAppointmentsForPatient,
  deleteAppointmentById,
} = require('../controllers/appointmentController');


router.post('/', createAppointment);


router.get('/booked', getBookedAppointments);

router.get('/patient/:patientId', getAppointmentsByPatient);

router.get('/doctor/:doctorId/patients', getPatientsForDoctor); 

router.delete('/appointments/patient/:patientId', deleteAllAppointmentsForPatient);

router.delete('/:appointmentId', deleteAppointmentById);

module.exports = router;
