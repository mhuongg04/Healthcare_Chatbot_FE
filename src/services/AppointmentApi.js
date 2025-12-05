import { api } from "../lib/axiosClient";

async function createAppointment(credentials) {
    return await api.post('/appointment', {
        doctorId: credentials.doctorId,
        departmentId: credentials.departmentId,
        doctorScheduleId: credentials.doctorScheduleId,
        order: credentials.order,
        date: credentials.date,
        status: credentials.status,
    }).then((res) => {
        return res.data
    })
}

async function editAppointment(appointmentId, credentials) {
    return await api.put(`/appointment/${appointmentId}`, {
        doctorId: credentials.doctorId,
        departmentId: credentials.departmentId,
        doctorScheduleId: credentials.doctorScheduleId,
        order: credentials.order,
        date: credentials.date,
        status: credentials.status,
    }).then((res) => {
        return res.data
    })
}

async function deleteAppointment(appointmentId) {
    return await api.delete(`/appointment/${appointmentId}`)
}

export {
    createAppointment,
    editAppointment,
    deleteAppointment
}